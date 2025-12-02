import jwt from "jsonwebtoken";
import User from "../models/users.model.js";

export const isLoggedIn = async (req, res, next) => {
    try {
        const token = req.session.token;
        if (!token) {
            return res.status(401).json({ message: "No token found" });
        }
        const decoded = await jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
}
