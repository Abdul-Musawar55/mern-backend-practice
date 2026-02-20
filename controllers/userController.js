// exports.addUser = (req, res) => {
//     const {fullName, email, age} = req.body;

//     if(!fullName || !email || !age){
//         return res.status(400).json({isSuccess: false, message: "Full name, email and age are required!"})
//     }

//     if(isNaN(age)){
//         return res.status(400).json({isSuccess: false, message: "Age must be a number!"})
//     }

//     res.status(200).json({isSuccess: true, message: "User added successfully!", user: {fullName, email, age}})
// }

// exports.addProduct = (req, res) => {
//     const {productName, price} = req.body;

//     if(!productName || !price){
//         return res.status(400).json({isSuccess: false, message: "Product name and price are required!"})
//     }

//     if(isNaN(price)){
//         return res.status(400).json({isSuccess:false, message: "Price must be a number!"})
//     }

//     res.status(200).json({isSuccess: true, message: "Product added successfully!", product: {productName, price}})
// }

// exports.getAllUsers = (req, res) => {
//     res.json ( [
//         { fullName: "Musawar", email: "musawar@example.com" },
//         { fullName: "Ilyas", email: "ilyas@example.com"}
//     ])
// }

const User = require("../models/User");

exports.addUser = async (req, res) => {
    const { fullName, age } = req.body;

    if (!fullName || !age) {
        return res.status(400).json({
            isSuccess: false,
            message: "fullName and age are required!"
        });
    }

    try {
        const newUser = await User.create({ fullName, age });

        res.status(200).json({
            isSuccess: true,
            message: "User saved to database!",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({ isSuccess: false, message: "Server Error", error });
    }
};

