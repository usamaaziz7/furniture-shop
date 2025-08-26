const { signupValidation, loginValidation, verifyUser } = require('../Middlewares/AuthMiddleware');
const { 
    signup, 
    login, 
    getUsers, 
    updateUser, 
    requestPasswordReset, 
    resetPassword, 
    logout, 
    checkUser, 
    deleteUser,
    verifyEmail,
    resendVerificationEmail
} = require('../Controllers/AuthController');

const router = require('express').Router();

// Authentication routes
router.post('/login', loginValidation, login);
router.post('/signup', signupValidation, signup);

// Email verification routes - NEW
router.get('/verify-email/:token', verifyEmail);
router.post('/resend-verification', resendVerificationEmail);

// User management routes
router.get('/users', getUsers);
router.put('/users/:id', verifyUser, updateUser); 
router.delete('/users/:id', deleteUser);

// Password reset routes
router.post('/forgot-password', requestPasswordReset);
router.post('/reset-password', resetPassword);

// Auth check and logout
router.get('/logout', logout);
router.get('/check-user', verifyUser, checkUser);

module.exports = router;


