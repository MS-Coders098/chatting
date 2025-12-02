import User from "../models/users.model.js";
import { validationResult } from "express-validator";

export const register = async (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {

        const { email, password, firstname, lastname } = req.body;

        const isExist = await User.findOne({ email })
        if (isExist) {
            return res.status(400).json({ message: "user already exist with the provided email" })
        }

        const hashPassword = await User.hashPassword(password);
        const user = await User.create({
            email,
            password: hashPassword,
            fullname: {
                firstname: firstname,
                lastname: lastname
            },
            profilePic: req.file ? req.file.buffer : null
        });

        if (!user) {
            return res.status(401).json({ message: "User not created" });
        }

        const token = user.generateJWT();
        req.session.token = token;
        return res.status(200).json({ message: "User created successfully", token });

    } catch (error) {
        next(error);
    }
}

export const login = async (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = user.generateJWT();
        req.session.token = token;
        return res.status(200).json({ message: "User logged in successfully", token });
    } catch (error) {
        next(error);
    }
}

export const logout = async (req, res, next) => {
    try {
        req.session.destroy();
        return res.status(200).json({ message: "Logged out" });
    } catch (error) {
        next(error);
    }
}