const { verifyAccessToken } = require("../utils/auth.util.js")


async function authMiddleware(req, res, next) {
    const accessToken = req.headers.authorization?.split(" ")[1]

    if (!accessToken) {
        return res.status(404).json({
            message: "Access token not found in the headers."
        })
    }

    try {
        const decoded = await verifyAccessToken(accessToken)
        req.user = decoded
        console.log(decoded)
        next()
    } catch (error) {
        return res.status(401).json({
            error: "Access token expired or invalid."
        })
    }
}

module.exports = { authMiddleware }