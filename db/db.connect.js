const mongoose = require("mongoose")
const dotenv = require("dotenv").config()

const mongoUri = process.env.MONGODB

const connectDB = async() => {
    try{
        await mongoose
        .connect(mongoUri)
        console.log("Connected to database")

    }catch(error){
        console.error(error)
        console.log("Error while connecting to database")
    }
}

module.exports = connectDB