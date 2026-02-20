const checkAge = (req, res, next) => {
    const { ageKey } = req.query;

    if (Number(ageKey) < 18) {
        return res.status(401).json({
            isSuccess: false,
            message: "Access denied, you are underage!"
        });
    }

    next();
};

module.exports = checkAge;
