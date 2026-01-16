import axios from './axios';

/**
 * Register company profile
 * @param {Object} companyData - Company profile data
 * @returns {Promise} API response
 */
export const registerCompany = async (companyData) => {
    const response = await axios.post('/company/register', companyData);
    return response.data;
};

/**
 * Get company profile
 * @returns {Promise} API response with company data
 */
export const getCompanyProfile = async () => {
    const response = await axios.get('/company/profile');
    return response.data;
};

/**
 * Update company profile
 * @param {Object} updateData - Data to update
 * @returns {Promise} API response
 */
export const updateCompanyProfile = async (updateData) => {
    const response = await axios.put('/company/profile', updateData);
    return response.data;
};

/**
 * Upload company logo
 * @param {File} file - Image file
 * @returns {Promise} API response with image URL
 */
export const uploadCompanyLogo = async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post('/company/upload-logo', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

/**
 * Upload company banner
 * @param {File} file - Image file
 * @returns {Promise} API response with image URL
 */
export const uploadCompanyBanner = async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post('/company/upload-banner', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export default {
    registerCompany,
    getCompanyProfile,
    updateCompanyProfile,
    uploadCompanyLogo,
    uploadCompanyBanner,
};
