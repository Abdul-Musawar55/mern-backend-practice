// const mongoose = require("mongoose");

// const connectDB = async() => {
//     try {
//         await mongoose.connect("mongodb+srv://abdulmusawar160_db_user:Musawar123@mern-app.pbgjjzy.mongodb.net/Mern-App?appName=Mern-App");
//         console.log("MongoDB connected successfully!")
//     } catch (error) {
//         console.log("MongoDB Error:", error)
//     }
// }

// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async() => {
    try {
        await mongoose.connect("mongodb+srv://abdulmusawar160_db_user:Musawar123@mern-app.pbgjjzy.mongodb.net/Mern-App?appName=Mern-App")
        console.log("MongoDB connected successfully!")
    } catch (error) {
        console.log("MongoDB Error:", error)
    }
}
module.exports = connectDB;