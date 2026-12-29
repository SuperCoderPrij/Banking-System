const express = require("express")
const {
    userRegisterController,
    userLoginController,
    userGetMeController,
    userRefreshApiController
} = require("../controller/auth.controller.js")
const { registerValidation, loginValidation } = require("../validators/user.validate.js")
const { authMiddleware } = require("../middlewares/user.middleware.js")

const router = express.Router()


router.post("/register", registerValidation, userRegisterController)
router.post("/login", loginValidation, userLoginController)
router.get("/me", authMiddleware, userGetMeController)
router.post("/refresh", userRefreshApiController)

module.exports = router
