const userModel = require("../models/user.model.js")
const bcrypt = require("bcryptjs")
const { createAccessToken, createRefreshToken } = require("../utils/auth.util.js")

async function userRegisterController(req, res) {
    const { email, name, password } = req.body

    const isUserAlreadyExists = await userModel.findOne({ email })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists with this email address.",
            errors: [
                {
                    field: "email",
                    message: "User already exists with this email address."
                }
            ]
        })
    }

    const user = await userModel.create({
        email,
        name,
        passwordHash: await bcrypt.hash(password, 12)
    })

    const accessToken = await createAccessToken({ userId: user._id, role: user.role })
    const refreshToken = await createRefreshToken({ userId: user._id, role: user.role })

    res.cookie("refreshToken", refreshToken, { httpOnly: true }) //saving cookie on the browser
    await userModel.findByIdAndUpdate(user._id, { refreshToken }) //saving cookie on the database

    res.status(200).json({
        message: "User registered successfully!",
        data: {
            _id: user._id,
            email,
            name
        },
        accessToken
    })
}

module.exports = { userRegisterController }