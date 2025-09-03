const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authCtrl = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');


// Register
router.post(
'/register',
[
body('name').notEmpty().withMessage('Name is required'),
body('email').isEmail().withMessage('Valid email required'),
body('course').notEmpty().withMessage('Course is required'),
body('year').isInt({ min: 1 }).withMessage('Valid year required'),
body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
],
authCtrl.register
);


// Login
router.post(
'/login',
[
body('email').isEmail().withMessage('Valid email required'),
body('password').notEmpty().withMessage('Password required')
],
authCtrl.login
);


// Get current user profile
router.get('/me', authMiddleware, authCtrl.getProfile);


module.exports = router;