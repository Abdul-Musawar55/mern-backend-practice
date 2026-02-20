// const checkApiKey = (req, res, next) => {
//     const {apiKey } = req.query;

//     if(apiKey !== "12345"){
//         return res.status(401).json({isSuccess: false, message: "Forbidden! Invalid API key."})
//     }

//     next();
// }