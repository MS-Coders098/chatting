import jwt from "jsonwebtoken";
import User from "../models/users.model.js";
import Message from "../models/messages.model.js";

const findUser = async (key) => {
    const decoded = jwt.decode(key, process.env.JWT_SECRET);
    return await User.findOne({ _id: decoded.userId }).select("-password -__v").exec();
};

export default (io) => {

    io.use(async (socket, next) => {
        const loggedInUser = await findUser(socket.request.session.token);
        if (!loggedInUser) {
            return next(new Error("Invalid key"));
        }
        socket.user = loggedInUser;
        next();
    });

    io.on("connection", (socket) => {

        socket.on("receive-collaborator", async (email) => {
            if (!email) {
                socket.emit("error", { error: "Email is required" });
                return;
            }

            const collaborator = await User.findOne({ email }).select("-password -__v");
            if (!collaborator) {
                socket.emit("error", { error: "User not found" });
                return;
            }
            if (collaborator._id.equals(socket.user._id)) {
                socket.emit("error", { error: "You can't add yourself as a collaborator" });
                return;
            }

            const freshUser = await User.findById(socket.user._id).select("-password -__v");

            if (freshUser.people.includes(collaborator._id)) {
                socket.emit("error", { error: "User is already a collaborator" });
                return;
            }

            freshUser.people.push(collaborator._id);
            await freshUser.save();

            socket.user = freshUser;

            socket.emit("received-collaborator", collaborator);
        });

        socket.on("reload-loggedInUser", async () => {
            socket.user = await socket.user.populate({
                path: "people",
                select: "-password -__v"
            })
            socket.emit("user-reloaded", socket.user);
        })

        socket.on("join-room", ({ roomId }) => {
            socket.join(roomId);
        });

        socket.on("send-message", async (message) => {
            if (!message.message) {
                socket.emit("error", { error: "Message is required" });
                return;
            }

            const { sender, receiver } = message;
            const chatRoom = [sender, receiver].sort().join("_");

            const newMessage = await Message.create({
                sender,
                receiver,
                message: message.message,
            });

            io.to(chatRoom).emit("new-message", newMessage);
        });

        socket.on("reload-message", async ({ receiver, sender }) => {
            // const chatRoom = [sender, receiver].sort().join("_");
            const messages = await Message.find({
                $or: [
                    { sender, receiver },
                    { sender: receiver, receiver: sender },
                ],
            }).sort({ createdAt: 1 });

            socket.emit("message-reloaded", messages);
        });

        socket.on("disconnect", () => {
        })

    })
}