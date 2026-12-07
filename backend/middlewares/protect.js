require('dotenv').config();
const jwt = require('jsonwebtoken');
const { getJwtSecret } = require('../config/env');

exports.protect = (req, res, next) => {
    try {
        const token =
            req.cookies.token ||
            req.headers.authorization?.split(" ")[1];


        if (!token) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        const decoded = jwt.verify(token, getJwtSecret());
        req.user = decoded; // { userId, email }
        

        next();
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};
