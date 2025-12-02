import mongoose from "mongoose";
import User from "./users.model.js";


const aichatSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    message: {
        type: String,
        required: true
    },
    response: {
        type: String
    }
}, { timestamps: true });

aichatSchema.statics.findUser = async function (token) {
    return await User.findOne({ _id: token }).select('-password -__v').exec();
}

const Aichat = mongoose.model("Aichat", aichatSchema);
export default Aichat;