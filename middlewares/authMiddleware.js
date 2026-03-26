const jwt = require('jsonwebtoken');
const user = require('../models/user');

const authMiddleware = async (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).send("Access denied");

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await user.findById(verified.id);
        next();
    } catch (err) {
        res.status(401).send("Invalid token");
    }

}

module.exports = authMiddleware;