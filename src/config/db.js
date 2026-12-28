const mongoose = require("mongoose")
const config = require("./config.js")

async function connectDB() {
    await mongoose.connect(config.MONGO_URI)
        .then(() => {
            console.log(`MongoDB is connected successfully!`)
        })
        .catch((err) => {
            console.log(`Error connecting to Database`)
            process.exit(1)
        })
}

module.exports = connectDB
