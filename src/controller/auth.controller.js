const userModel = require("../models/user.model.js")
const bcrypt = require("bcryptjs")
const { sendRegistrationEmail } = require("../services/email.services.js")
const { createAccessToken, createRefreshToken, verifyRefreshToken } = require("../utils/auth.util.js")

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

    await sendRegistrationEmail(user.email, user.name)
}

async function userLoginController(req, res) {
    const { email, password } = req.body
    const user = await userModel.findOne({ email }).select("+passwordHash")

    if (!user) {
        return res.status(404).json({
            message: "Invalid credentials!"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid credentials!"
        })
    }

    const accessToken = await createAccessToken({ userId: user._id, role: user.role })
    const refreshToken = await createRefreshToken({ userId: user._id, role: user.role })

    res.cookie("refreshToken", refreshToken, { httpOnly: true })
    await userModel.findByIdAndUpdate(user._id, { refreshToken })

    res.status(200).json({
        message: "Logged in successfully!",
        data: {
            _id: user._id,
            email: user.email,
            name: user.name,
            role: user.role
        },
        accessToken
    })
}

async function userGetMeController(req, res) {
    const { userId, role } = req.user

    const user = await userModel.findById(userId)

    res.status(200).json({
        message: "Current user fetched successfully!",
        data: {
            _id: user._id,
            email: user.email,
            name: user.name
        }
    })
}

async function userRefreshApiController(req, res) {
    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) {
        return res.status(400).json({
            error: "Refresh token required."
        })
    }

    try {
        const { userId, role } = verifyRefreshToken(refreshToken)

        const user = await userModel.findById(userId)

        if (refreshToken !== user.refreshToken) {
            await userModel.findByIdAndUpdate(userId, { refreshToken: null })
            return res.status(400).json({
                error: "Refresh token mismatched."
            })
        }

        const accessToken = await createAccessToken({ userId, role })
        const newRefreshToken = await createRefreshToken({ userId, role })

        await userModel.findByIdAndUpdate(user._id, { refreshToken: newRefreshToken })
        res.cookie("refreshToken", newRefreshToken, { httpOnly: true })

        return res.status(200).json({
            message: "Token rotated successfully.",
            accessToken
        })

    } catch (error) {
        return res.status(400).json({
            error: "Refresh token invalid or expired"
        })
    }
}

module.exports = {
    userRegisterController,
    userLoginController,
    userGetMeController,
    userRefreshApiController
}
