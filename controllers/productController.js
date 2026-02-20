exports.addProduct = (req, res) => {
    const { title, price } = req.body;

    if (!title || !price) {
        return res.status(400).json({
            isSuccess: false,
            message: "Title and price are required!"
        });
    }

    if (isNaN(price)) {
        return res.status(400).json({
            isSuccess: false,
            message: "Price must be a number"
        });
    }

    res.status(200).json({
        isSuccess: true,
        message: "Product added successfully!",
        product: { title, price }
    });
};
