const jwt = require("jsonwebtoken")
const config = require("../config/config.js")


const createAccessToken = async function ({ userId, role }) {
    const accessToken = await jwt.sign({ userId, role }, config.ACCESS_TOKEN_SECRET, { expiresIn: "15m" })
    return accessToken
}

const createRefreshToken = async function ({ userId, role }) {
    const refreshToken = await jwt.sign({ userId, role }, config.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })
    return refreshToken
}

const verifyAccessToken = async function (accessToken) {
    return jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET)
}

module.exports = { createAccessToken, createRefreshToken, verifyAccessToken }
