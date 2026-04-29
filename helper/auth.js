const jwt = require("jsonwebtoken");

function verifyToken  (req,res, next) {

    const token = req.headers["token"] || req.headers["authorization"]?.replace(/^Bearer\s+/i, "");
    if (!token) {
        return res.status(403).send("A token is required for authentication");
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('verification decord', decoded );
        req.user = decoded;
    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
    return next();
}

module.exports =  { verifyToken } 