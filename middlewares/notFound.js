const notFound = (req, res) => {
    res.status(404).json({
        isSuccess: false,
        message: "Page not found!"
    });
};

module.exports = notFound;
