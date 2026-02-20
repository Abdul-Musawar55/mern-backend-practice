const checkToken = (req, res, next) => {
    const { token } = req.query;

    if (token !== "abc123") {
        return res.status(401).json({
            isSuccess: false,
            message: "Invalid token!"
        });
    }

    next(); // Only call next if token is valid
};

module.exports = checkToken;
