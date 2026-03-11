const express = require('express');
const router = express.Router();
const {
    signup,
    verifyOTP,
    signin,
    forgotPassword,
    resetPassword,
    getUserProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/verify-otp', verifyOTP);
router.post('/signin', signin);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

router.get('/profile', protect, getUserProfile);

module.exports = router;
