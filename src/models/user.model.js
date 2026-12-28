const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required for creating a user"],
        trim: true,
        lowercase: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        minlength: [2, "Minimum length of name must be 2 characters"],
        maxlength: [50, "Maximum length of name must be 50 characters."]
    },
    passwordHash: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Minimum length is 6 characters."],
        select: false
        // const user = await User.findOne({ email }).select("+password")
    },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },
    refreshToken: {
        type: String
    }
}, {
    timeStamps: true
})

const userModel = mongoose.model("users", userSchema)

module.exports = userModel
