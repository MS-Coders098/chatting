import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            min: [4, "username must be alteast 4 characters long"],
        },
        lastname: {
            type: String,
        },
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        min: [6, "password must be alteast 6 characters long"],
    },
    profilePic: {
        type: Buffer,
        default: null,
    },
    people: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    ],
})

userSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);
}

userSchema.methods.comparePassword = async function (password) {
    const isMatch = await bcrypt.compare(password, this.password);
    return isMatch
}

userSchema.methods.generateJWT = function () {
    const token = jwt.sign({ userId: this?._id }, process.env.JWT_SECRET, { expiresIn: "15d" });
    return token
}

const User = mongoose.model("User", userSchema);
export default User;