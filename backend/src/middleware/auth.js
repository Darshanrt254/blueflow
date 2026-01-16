import { verifyToken } from '../utils/jwt.js';
import { findUserById } from '../models/userModel.js';
import createError from 'http-errors';

/**
 * JWT Authentication Middleware
 * Verifies JWT token from Authorization header and attaches user to request
 */
export const authenticate = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return next(createError(401, 'No token provided. Please log in.'));
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return next(createError(401, 'Invalid token format'));
        }

        // Verify token
        const decoded = verifyToken(token);

        // Get user from database
        const user = await findUserById(decoded.userId || decoded.id);

        if (!user) {
            return next(createError(401, 'User not found. Token may be invalid.'));
        }

        // Attach user to request object
        req.user = user;
        req.userId = user.id;

        next();
    } catch (error) {
        if (error.message === 'Token has expired') {
            return next(createError(401, 'Token has expired. Please log in again.'));
        }
        if (error.message === 'Invalid token') {
            return next(createError(401, 'Invalid token. Please log in again.'));
        }
        return next(createError(401, 'Authentication failed'));
    }
};

/**
 * Optional authentication - doesn't fail if no token provided
 */
export const optionalAuthenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const decoded = verifyToken(token);
            const user = await findUserById(decoded.userId || decoded.id);

            if (user) {
                req.user = user;
                req.userId = user.id;
            }
        }

        next();
    } catch (error) {
        // Silently fail for optional auth
        next();
    }
};

export default { authenticate, optionalAuthenticate };
