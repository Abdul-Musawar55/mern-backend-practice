// const express = require("express");

// const router = express.Router();
// const {addUser, addProduct, getAllUsers} = require("../controllers/userController");

// router.post("/add", addUser);
// router.post("/add-product", addProduct);
// router.get("/all-users", getAllUsers );

// module.exports = router;

const express = require("express");
const { addUser } = require("../controllers/userController");
const router = express.Router();

router.post("/add", addUser);

module.exports = router;
