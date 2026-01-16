import cloudinary from '../config/cloudinary.js';

/**
 * Upload image to Cloudinary
 * @param {String} imageData - Base64 image data or file path
 * @param {String} folder - Cloudinary folder name
 * @param {String} publicId - Optional public ID for the image
 * @returns {Object} Upload result with URL and public_id
 */
export const uploadImage = async (imageData, folder = 'company_assets', publicId = null) => {
    try {
        const uploadOptions = {
            folder,
            resource_type: 'image',
            allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
            transformation: [
                { width: 1920, height: 1080, crop: 'limit' }, // Limit max dimensions
                { quality: 'auto' }, // Auto quality optimization
                { fetch_format: 'auto' }, // Auto format selection
            ],
        };

        if (publicId) {
            uploadOptions.public_id = publicId;
        }

        const result = await cloudinary.uploader.upload(imageData, uploadOptions);

        return {
            url: result.secure_url,
            public_id: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
            resource_type: result.resource_type,
        };
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw new Error('Failed to upload image to Cloudinary');
    }
};

/**
 * Upload logo image
 * @param {String} imageData - Base64 image data
 * @param {Number} userId - User ID for unique naming
 * @returns {String} Secure URL of uploaded logo
 */
export const uploadLogo = async (imageData, userId) => {
    const publicId = `logo_user_${userId}_${Date.now()}`;
    const result = await uploadImage(imageData, 'company_logos', publicId);
    return result.url;
};

/**
 * Upload banner image
 * @param {String} imageData - Base64 image data
 * @param {Number} userId - User ID for unique naming
 * @returns {String} Secure URL of uploaded banner
 */
export const uploadBanner = async (imageData, userId) => {
    const publicId = `banner_user_${userId}_${Date.now()}`;
    const result = await uploadImage(imageData, 'company_banners', publicId);
    return result.url;
};

/**
 * Delete image from Cloudinary
 * @param {String} publicId - Public ID of image to delete
 * @returns {Boolean} True if deleted successfully
 */
export const deleteImage = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result.result === 'ok';
    } catch (error) {
        console.error('Cloudinary delete error:', error);
        return false;
    }
};

/**
 * Extract public_id from Cloudinary URL
 * @param {String} url - Cloudinary URL
 * @returns {String|null} Public ID or null
 */
export const getPublicIdFromUrl = (url) => {
    try {
        const matches = url.match(/\/([^\/]+)\.(jpg|jpeg|png|gif|webp)$/);
        return matches ? matches[1] : null;
    } catch (error) {
        return null;
    }
};

export default {
    uploadImage,
    uploadLogo,
    uploadBanner,
    deleteImage,
    getPublicIdFromUrl,
};
