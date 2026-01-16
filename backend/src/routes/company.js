import express from 'express';
import {
    registerCompany,
    getCompanyProfile,
    updateCompany,
    uploadCompanyLogo,
    uploadCompanyBanner,
    uploadMiddleware,
} from '../controllers/companyController.js';
import {
    validateCompanyRegistration,
    validateCompanyUpdate,
    sanitizeInputs,
} from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All company routes require authentication
router.use(authenticate);

// Apply sanitization to all routes
router.use(sanitizeInputs);

/**
 * @route   POST /api/company/register
 * @desc    Create company profile
 * @access  Private
 */
router.post('/register', validateCompanyRegistration, registerCompany);

/**
 * @route   GET /api/company/profile
 * @desc    Get company profile for authenticated user
 * @access  Private
 */
router.get('/profile', getCompanyProfile);

/**
 * @route   PUT /api/company/profile
 * @desc    Update company profile
 * @access  Private
 */
router.put('/profile', validateCompanyUpdate, updateCompany);

/**
 * @route   POST /api/company/upload-logo
 * @desc    Upload company logo
 * @access  Private
 */
router.post('/upload-logo', uploadMiddleware, uploadCompanyLogo);

/**
 * @route   POST /api/company/upload-banner
 * @desc    Upload company banner
 * @access  Private
 */
router.post('/upload-banner', uploadMiddleware, uploadCompanyBanner);

export default router;
