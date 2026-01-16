import {
    createCompanyProfile,
    getCompanyProfileByOwnerId,
    updateCompanyProfile,
    checkCompanyExists,
} from '../models/companyModel.js';
import { uploadLogo, uploadBanner } from '../services/cloudinaryService.js';
import { asyncHandler } from '../utils/errorHandler.js';
import createError from 'http-errors';
import multer from 'multer';

// Configure multer for file upload (memory storage for Cloudinary)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'));
        }
    },
});

export const uploadMiddleware = upload.single('image');

/**
 * Register company profile
 * POST /api/company/register
 */
export const registerCompany = asyncHandler(async (req, res) => {
    const userId = req.userId;

    // Check if user already has a company
    const hasCompany = await checkCompanyExists(userId);
    if (hasCompany) {
        throw createError(400, 'Company profile already exists for this user');
    }

    const companyData = {
        ...req.body,
        owner_id: userId,
    };

    // Parse social_links if provided as string
    if (req.body.social_links && typeof req.body.social_links === 'string') {
        try {
            companyData.social_links = JSON.parse(req.body.social_links);
        } catch (error) {
            throw createError(400, 'Invalid social_links format');
        }
    }

    // Create company profile
    const company = await createCompanyProfile(userId, companyData);

    res.status(201).json({
        success: true,
        message: 'Company profile created successfully',
        data: { company },
    });
});

/**
 * Get company profile
 * GET /api/company/profile
 */
export const getCompanyProfile = asyncHandler(async (req, res) => {
    const userId = req.userId;

    const company = await getCompanyProfileByOwnerId(userId);

    if (!company) {
        throw createError(404, 'Company profile not found');
    }

    res.json({
        success: true,
        data: { company },
    });
});

/**
 * Update company profile
 * PUT /api/company/profile
 */
export const updateCompany = asyncHandler(async (req, res) => {
    const userId = req.userId;

    // Check if company exists
    const exists = await checkCompanyExists(userId);
    if (!exists) {
        throw createError(404, 'Company profile not found. Please create one first.');
    }

    const updateData = { ...req.body };

    // Parse social_links if provided as string
    if (req.body.social_links && typeof req.body.social_links === 'string') {
        try {
            updateData.social_links = JSON.parse(req.body.social_links);
        } catch (error) {
            throw createError(400, 'Invalid social_links format');
        }
    }

    // Update company profile
    const company = await updateCompanyProfile(userId, updateData);

    res.json({
        success: true,
        message: 'Company profile updated successfully',
        data: { company },
    });
});

/**
 * Upload company logo
 * POST /api/company/upload-logo
 */
export const uploadCompanyLogo = asyncHandler(async (req, res) => {
    const userId = req.userId;

    if (!req.file) {
        throw createError(400, 'No image file provided');
    }

    // Convert buffer to base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    // Upload to Cloudinary
    const logoUrl = await uploadLogo(base64Image, userId);

    // Update company profile with logo URL
    const company = await updateCompanyProfile(userId, { logo_url: logoUrl });

    res.json({
        success: true,
        message: 'Logo uploaded successfully',
        data: {
            logo_url: logoUrl,
            company,
        },
    });
});

/**
 * Upload company banner
 * POST /api/company/upload-banner
 */
export const uploadCompanyBanner = asyncHandler(async (req, res) => {
    const userId = req.userId;

    if (!req.file) {
        throw createError(400, 'No image file provided');
    }

    // Convert buffer to base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    // Upload to Cloudinary
    const bannerUrl = await uploadBanner(base64Image, userId);

    // Update company profile with banner URL
    const company = await updateCompanyProfile(userId, { banner_url: bannerUrl });

    res.json({
        success: true,
        message: 'Banner uploaded successfully',
        data: {
            banner_url: bannerUrl,
            company,
        },
    });
});

export default {
    registerCompany,
    getCompanyProfile,
    updateCompany,
    uploadCompanyLogo,
    uploadCompanyBanner,
    uploadMiddleware,
};
