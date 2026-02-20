// const express = require("express");

// const app = express();

// const PORT = 5000;

// app.use(express.json());

// app.get("/", (req, res) => {
//     res.status(200).json({ message: "Hello World!"})
// })

// app.get("/about", (req, res) => {
//     res.status(200).json({ message: "This is the about page!"})
// })

// app.get("/contact", (req, res) => {
//     res.status(200).json({fullName: "Abdul Musawar" ,message:"This is the contact page!"})
// })

// app.get("/sum", (req, res) => {
//     const num1 = parseFloat(req.query.num1);
//     const num2 = parseFloat(req.query.num2);

//     if(isNaN(num1) || isNaN(num2)){
//         return res.status(400).json({ error: "Invalid input. Please provide two numbers."})
//     }
//     const sum = num1 + num2;
//     res.status(200).json({"num1": num1, "num2": num2, "sum": sum})
// })
// app.get("/" , (req, res) => {
//     res.status(404).json({ error: "Page not found!"})
// })

// app.listen(PORT, () => {
//     console.log(`Server is running on port: ${PORT}`)
// })

// const express = require("express");

// const app = express();

// const PORT = 5000;

// app.use(express.json());
// app.use(express.urlencoded({extended: true}))
// const userRoutes = require("./routes/userRoutes")
// app.use("/user", userRoutes)

// app.listen(PORT, () => {
//     console.log(`Server is running on port: ${PORT}`)
// })

// app.post("/user", (req, res) => {
//     const {fullName, age} = req.body;
//     res.status(200).json({isSuccess: true, message: "User received", data: req.body})
// })

// app.post("/user", (req, res) => {
//     const {fullName, age} = req.body;

//     if(!fullName || !age){
//         return  res.status(400).json({isSuccess: false, message: "Full name and age are required!"})
//     }

//     if(isNaN(age)){
//         return res.status(400).json({isSuccess: false, message: "Age must be a number!"})
//     }

//     res.status(200).json({isSuccess: true, message: "User added successfully!", user: {fullName, age}})
// })

// const express = require("express");

// const app = express();

// const PORT = 5000;

// app.use(express.json());
// app.use(express.urlencoded({extended: true}));

// // Custom Middleware
// const checkApiKey = (req, res, next) => {
//     const {apiKey} = req.query;

//     if(apiKey !== "12345"){
//         return res.status(401).json({isSuccess: false, message: "Invalid API key!"})
//     }
//     next();
// }
// const checkAge = (req, res, next) => {
//     const {AgeKey} = req.query;
//     if(AgeKey < 18){
//         return res.status(401).json({isSuccess: false, message: "Block the user"})
//     }else{
//         return res.status(200).json({isSuccess: true, message: "Allow the user"})
//     }
//     next();
// }

// // Query Params
// app.get("/sum", (req, res) => {
//     const {num1, num2} = req.query;
//     const sum = Number(num1) + Number(num2);
    
//     res.json({num1, num2, sum})
// })

// app.get("/minus", (req, res) => {
//     const {num1, num2} = req.query;
//     const difference = Number(num1) - Number(num2);
//     res.json({num1, num2, difference});
// })

// app.get("/multiply", (req, res) => {
//     const {num1, num2} = req.query;
//     const product = Number(num1) * Number(num2);
//     res.json({num1, num2, product})
// })

// app.get("/divide", (req, res) => {
//     const {num1, num2} = req.query;
//     const division = Number(num1) / Number(num2);
//     res.json({num1, num2, division})
// })

// // Route Params
// app.get("/user/:id", (req, res) => {
//     const {id} = req.params;
//     res.json({message: `User ID is ${id}`})
// })

// app.get("/product/:id", (req, res) => {
//     const {id} = req.params;
//     res.json({message: `Product ID is ${id}`})
// })

// // Secure Route
// app.get("/secure", checkApiKey, checkAge, (req, res) => {
//     res.json("Secure Data Accessed!")
// })

// // const userRoutes = require("./routes/userRoutes");

// // app.use("/user", userRoutes);

// app.listen(PORT, () => {
//     console.log(`Server is running on port: ${PORT}`)
// })

const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Middlewares
const checkToken = require("./middlewares/checkToken");
const checkAge = require("./middlewares/checkAge");
const notFound = require("./middlewares/notFound");

// Secure route with middleware
app.get("/hello", checkToken, checkAge, (req, res) => {
    res.status(200).json({ message: "Hello World!" });
});

// Import Routes
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

// Use Routes
app.use("/user", userRoutes);
app.use("/product", productRoutes);
// ================= Basic Calculations ===================

app.get("/sum", (req, res) => {
    const { num1, num2 } = req.query;
    const sum = Number(num1) + Number(num2);
    res.json({ num1, num2, sum });
});

app.get("/minus", (req, res) => {
    const { num1, num2 } = req.query;
    const diff = Number(num1) - Number(num2);
    res.json({ num1, num2, diff });
});

app.get("/multiply", (req, res) => {
    const { num1, num2 } = req.query;
    const product = Number(num1) * Number(num2);
    res.json({ num1, num2, product });
});

app.get("/divide", (req, res) => {
    const { num1, num2 } = req.query;
    if (num2 == 0) {
        return res.status(400).json({ message: "Cannot divide by zero!" });
    }
    const division = Number(num1) / Number(num2);
    res.json({ num1, num2, division });
});

// ===================== Discount Route =====================

app.get("/discount", (req, res) => {
    const { price, discount } = req.query;

    if (isNaN(price) || isNaN(discount)) {
        return res.status(400).json({
            isSuccess: false,
            message: "Price and discount must be numbers!"
        });
    }

    const discountAmount = (Number(price) * Number(discount)) / 100;
    const finalPrice = Number(price) - discountAmount;

    res.json({ price, discount, discountAmount, finalPrice });
});

// ===================== Route Params ======================

app.get("/profile/:username", (req, res) => {
    res.json({ message: `Welcome ${req.params.username}!` });
});

// Mongoose connection
const connectDB = require("./config/db");
connectDB();

// ===================== Not Found Middleware ===============

app.use(notFound);

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});



















