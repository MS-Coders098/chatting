import jwt from "jsonwebtoken";
import Aichat from "../models/aichat.model.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const findUser = async (key) => {
    const decoded = jwt.decode(key, process.env.JWT_SECRET);
    return await Aichat.findUser(decoded?.userId);
};

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});

export default (io) => {

    // finding the user
    io.use(async (socket, next) => {
        const loggedInUser = await findUser(socket.request.session.token);
        if (!loggedInUser) {
            return next(new Error("unauthorized"));
        }
        socket.loggedInUser = loggedInUser;
        next();
    });

    io.on("connection", (socket) => {

        socket.on("send-message", async (message) => {
            if (!message) {
                return socket.emit("error", "Message is required");
            }

            const result = await model.generateContent(message);

            const aichat = await Aichat.create({ user: socket.loggedInUser._id, message, response: result.response.text() });

            if (!aichat) {
                return socket.emit("error", "Aichat not created");
            }

            const chats = await Aichat.findOne({ user: socket.loggedInUser._id })
                .populate({
                    path: "user",
                    select: "-password -__v -_id",
                })
                .select("-createdAt -__v -updatedAt -_id")
                .sort({ createdAt: -1 });

            io.emit("receive-message", { chats });
        });


        socket.on("reload-page", async () => {
            const chats = await Aichat.find({ user: socket.loggedInUser._id })
                .populate({
                    path: "user",
                    select: "-password -__v -_id",
                })
                .select("-createdAt -__v -updatedAt -_id");

            io.emit("reloaded-page", chats);
        });

        socket.on("disconnect", () => {
        });

    });
}