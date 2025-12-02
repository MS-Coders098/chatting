import { Router } from "express";
const router = Router();
import { register, login, logout } from "../controller/userController.controller.js"
import { body } from 'express-validator'
import { isLoggedIn } from "../middleware/isLoggedIn.middleware.js";
import upload from "../config/multer.js";

router.post(
    "/register",
    upload.single("profilePic"),
    [
        body("email").isEmail().withMessage("Enter a valid email"),
        body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
        body("firstname").isLength({ min: 4 }).withMessage("Firstname must be at least 4 characters long"),
    ],
    register
)
router.post("/login",
     [
    body("email").isEmail().withMessage("Enter a valid email")
],
 login);
router.get("/logout", isLoggedIn ,logout);

export default router