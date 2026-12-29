const { body, validationResult } = require("express-validator")

const registerValidation = [

    body("email")
        .exists().withMessage("Email is required.").bail()
        .isString().withMessage("Email must be in string format only.").bail()
        .trim()
        .isEmail().withMessage("Please enter correct email format."),

    body("name")
        .exists().withMessage("Name is required").bail()
        .isString().withMessage("Name must be string.").bail()
        .isLength({ min: 2, max: 50 }).withMessage("Name must contain 2 to 50 characters only."),

    body("password")
        .exists().withMessage("Password is mandatory.").bail()
        .isString().withMessage("Password must be string.").bail()
        .trim()
        .isLength({ min: 6 }).withMessage("Password length must be between 6 to 20 characters."),

    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            })
        }

        next()
    }
]

const loginValidation = [

    body("email")
        .exists().withMessage("Email is required.").bail()
        .isString().withMessage("Email must be in string format.").bail()
        .trim()
        .isEmail().withMessage("Please enter correct email format."),

    body("password")
        .exists().withMessage("Password is required.").bail()
        .isString().withMessage("Password must be in string format.").bail()
        .trim()
        .isLength({ min: 6 }).withMessage("Password length must be atleast 6 characters."),

    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            })
        }
        next()
    }
]

module.exports = { registerValidation, loginValidation }
