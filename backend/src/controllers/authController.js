import { createUser, findUserByEmail, verifyPassword, updateUserVerification } from '../models/userModel.js';
import { generateToken } from '../utils/jwt.js';
import { asyncHandler } from '../utils/errorHandler.js';
import createError from 'http-errors';
import { auth as firebaseAuth } from '../config/firebase.js';

/**
 * Register new user
 * POST /api/auth/register
 */
export const register = asyncHandler(async (req, res) => {
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body;

    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        throw createError(400, 'User with this email already exists');
    }

    // Create user in database
    const user = await createUser({
        email,
        password,
        full_name,
        gender,
        mobile_no,
        signup_type: signup_type || 'e',
    });

    // Create Firebase user for email verification
    try {
        await firebaseAuth.createUser({
            email,
            password,
            displayName: full_name,
            phoneNumber: mobile_no,
        });

        // Send email verification link (this would be handled by client-side Firebase SDK)
        const actionCodeSettings = {
            url: `${process.env.FRONTEND_URL}/verify-email`,
            handleCodeInApp: true,
        };

        console.log('✓ Firebase user created for:', email);
    } catch (firebaseError) {
        console.warn('Firebase user creation failed:', firebaseError.message);
        // Continue even if Firebase fails - user is created in database
    }

    res.status(201).json({
        success: true,
        message: 'User registered successfully. Please verify your email and mobile number.',
        data: {
            user_id: user.id,
            email: user.email,
            full_name: user.full_name,
            mobile_no: user.mobile_no,
            is_email_verified: user.is_email_verified,
            is_mobile_verified: user.is_mobile_verified,
        },
    });
});

/**
 * User login
 * POST /api/auth/login
 */
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Find user by email
    const user = await findUserByEmail(email);

    if (!user) {
        throw createError(401, 'Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.password);

    if (!isPasswordValid) {
        throw createError(401, 'Invalid email or password');
    }

    // Generate JWT token
    const token = generateToken({
        userId: user.id,
        email: user.email,
    });

    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
        success: true,
        message: 'Login successful',
        data: {
            token,
            user: {
                id: user.id,
                email: user.email,
                full_name: user.full_name,
                gender: user.gender,
                mobile_no: user.mobile_no,
                is_email_verified: user.is_email_verified,
                is_mobile_verified: user.is_mobile_verified,
            },
        },
    });
});

/**
 * Verify email
 * GET /api/auth/verify-email?userId=123
 */
export const verifyEmail = asyncHandler(async (req, res) => {
    const { userId } = req.query;

    if (!userId) {
        throw createError(400, 'User ID is required');
    }

    // Update email verification status
    const updatedUser = await updateUserVerification(parseInt(userId), {
        is_email_verified: true,
    });

    res.json({
        success: true,
        message: 'Email verified successfully',
        data: {
            user_id: updatedUser.id,
            email: updatedUser.email,
            is_email_verified: updatedUser.is_email_verified,
        },
    });
});

/**
 * Verify mobile OTP
 * POST /api/auth/verify-mobile
 */
export const verifyMobile = asyncHandler(async (req, res) => {
    const { userId, otp } = req.body;

    // In a real implementation, you would verify the OTP with Firebase or your OTP service
    // For now, we'll accept any 6-digit OTP (this should be replaced with actual verification)

    if (!otp || otp.length !== 6) {
        throw createError(400, 'Invalid OTP format');
    }

    // TODO: Implement actual OTP verification with Firebase
    // For demo purposes, accepting any 6-digit OTP

    // Update mobile verification status
    const updatedUser = await updateUserVerification(userId, {
        is_mobile_verified: true,
    });

    res.json({
        success: true,
        message: 'Mobile number verified successfully',
        data: {
            user_id: updatedUser.id,
            is_mobile_verified: updatedUser.is_mobile_verified,
        },
    });
});

/**
 * Get current user profile
 * GET /api/auth/me (Protected route)
 */
export const getCurrentUser = asyncHandler(async (req, res) => {
    // User is already attached to req by auth middleware
    const { password, ...userWithoutPassword } = req.user;

    res.json({
        success: true,
        data: { user: userWithoutPassword },
    });
});

export default {
    register,
    login,
    verifyEmail,
    verifyMobile,
    getCurrentUser,
};
