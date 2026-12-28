const express = require("express")
const { userRegisterController } = require("../controller/auth.controller.js")
const { registerValidation } = require("../validators/user.validate.js")

const router = express.Router()


router.post("/register", registerValidation, userRegisterController)
// router.post("/login")

module.exports = router
