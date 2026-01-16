import express from 'express';
import {
    register,
    login,
    verifyEmail,
    verifyMobile,
    getCurrentUser,
} from '../controllers/authController.js';
import {
    validateRegistration,
    validateLogin,
    validateMobileVerification,
    sanitizeInputs,
} from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.js';
import { authRateLimiter, strictAuthRateLimiter } from '../middleware/security.js';

const router = express.Router();

// Apply sanitization to all routes
router.use(sanitizeInputs);

/**
 * @route   POST /api/auth/register
 * @desc    Register new user
 * @access  Public
 */
router.post('/register', authRateLimiter, validateRegistration, register);

/**
 * @route   POST /api/auth/login
 * @desc    User login
 * @access  Public
 */
router.post('/login', strictAuthRateLimiter, validateLogin, login);

/**
 * @route   GET /api/auth/verify-email
 * @desc    Verify user email
 * @access  Public
 * @query   userId - User ID to verify
 */
router.get('/verify-email', verifyEmail);

/**
 * @route   POST /api/auth/verify-mobile
 * @desc    Verify mobile number with OTP
 * @access  Public
 */
router.post('/verify-mobile', validateMobileVerification, verifyMobile);

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/me', authenticate, getCurrentUser);

export default router;
