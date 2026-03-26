const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', (req, res, next) => {
    console.log('🔥 Register API hit');
    next();
}, authController.register);
router.post('/login', authController.login);

module.exports = router;