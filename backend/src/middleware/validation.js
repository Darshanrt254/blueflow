import { body, validationResult } from 'express-validator';
import sanitizeHtml from 'sanitize-html';
import { parsePhoneNumber } from 'libphonenumber-js';

/**
 * Handle validation errors
 */
export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg,
            })),
        });
    }

    next();
};

/**
 * Sanitize string input
 */
const sanitizeString = (value) => {
    if (typeof value !== 'string') return value;
    return sanitizeHtml(value, {
        allowedTags: [],
        allowedAttributes: {},
    }).trim();
};

/**
 * Custom sanitizer middleware
 */
export const sanitizeInputs = (req, res, next) => {
    // Sanitize req.body
    if (req.body && typeof req.body === 'object') {
        Object.keys(req.body).forEach((key) => {
            if (typeof req.body[key] === 'string') {
                req.body[key] = sanitizeString(req.body[key]);
            }
        });
    }
    next();
};

/**
 * Validation rules for user registration
 */
export const validateRegistration = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail()
        .toLowerCase(),

    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),

    body('full_name')
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Full name must be between 2 and 255 characters')
        .matches(/^[a-zA-Z\s]+$/)
        .withMessage('Full name can only contain letters and spaces'),

    body('gender')
        .isIn(['m', 'f', 'o'])
        .withMessage('Gender must be m (male), f (female), or o (other)'),

    body('mobile_no')
        .trim()
        .notEmpty()
        .withMessage('Mobile number is required')
        .custom((value) => {
            try {
                const phoneNumber = parsePhoneNumber(value);
                if (!phoneNumber.isValid()) {
                    throw new Error('Invalid mobile number');
                }
                return true;
            } catch (error) {
                throw new Error('Invalid mobile number format. Include country code (e.g., +919876543210)');
            }
        }),

    body('signup_type')
        .optional()
        .isIn(['e', 'g', 'f'])
        .withMessage('Signup type must be e (email), g (google), or f (facebook)'),

    handleValidationErrors,
];

/**
 * Validation rules for login
 */
export const validateLogin = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail()
        .toLowerCase(),

    body('password')
        .notEmpty()
        .withMessage('Password is required'),

    handleValidationErrors,
];

/**
 * Validation rules for mobile verification
 */
export const validateMobileVerification = [
    body('userId')
        .isInt()
        .withMessage('Valid user ID is required'),

    body('otp')
        .isLength({ min: 6, max: 6 })
        .withMessage('OTP must be 6 digits')
        .isNumeric()
        .withMessage('OTP must contain only numbers'),

    handleValidationErrors,
];

/**
 * Validation rules for company registration
 */
export const validateCompanyRegistration = [
    body('company_name')
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Company name must be between 2 and 255 characters'),

    body('address')
        .trim()
        .isLength({ min: 5 })
        .withMessage('Address must be at least 5 characters'),

    body('city')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('City must be between 2 and 50 characters'),

    body('state')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('State must be between 2 and 50 characters'),

    body('country')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Country must be between 2 and 50 characters'),

    body('postal_code')
        .trim()
        .isLength({ min: 3, max: 20 })
        .withMessage('Postal code must be between 3 and 20 characters'),

    body('website')
        .optional()
        .isURL()
        .withMessage('Please provide a valid website URL'),

    body('industry')
        .trim()
        .notEmpty()
        .withMessage('Industry is required'),

    body('founded_date')
        .optional()
        .isISO8601()
        .withMessage('Please provide a valid date in YYYY-MM-DD format'),

    body('description')
        .optional()
        .isLength({ max: 2000 })
        .withMessage('Description must not exceed 2000 characters'),

    handleValidationErrors,
];

/**
 * Validation rules for company update
 */
export const validateCompanyUpdate = [
    body('company_name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 255 })
        .withMessage('Company name must be between 2 and 255 characters'),

    body('address')
        .optional()
        .trim()
        .isLength({ min: 5 })
        .withMessage('Address must be at least 5 characters'),

    body('city')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('City must be between 2 and 50 characters'),

    body('state')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('State must be between 2 and 50 characters'),

    body('country')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Country must be between 2 and 50 characters'),

    body('website')
        .optional()
        .isURL()
        .withMessage('Please provide a valid website URL'),

    handleValidationErrors,
];

export default {
    handleValidationErrors,
    sanitizeInputs,
    validateRegistration,
    validateLogin,
    validateMobileVerification,
    validateCompanyRegistration,
    validateCompanyUpdate,
};
