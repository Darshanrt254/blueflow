import axios from './axios';

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @returns {Promise} API response
 */
export const registerUser = async (userData) => {
    const response = await axios.post('/auth/register', userData);
    return response.data;
};

/**
 * Login user
 * @param {Object} credentials - Email and password
 * @returns {Promise} API response with token and user data
 */
export const loginUser = async (credentials) => {
    const response = await axios.post('/auth/login', credentials);
    return response.data;
};

/**
 * Verify email
 * @param {Number} userId - User ID
 * @returns {Promise} API response
 */
export const verifyEmail = async (userId) => {
    const response = await axios.get(`/auth/verify-email?userId=${userId}`);
    return response.data;
};

/**
 * Verify mobile OTP
 * @param {Object} data - { userId, otp }
 * @returns {Promise} API response
 */
export const verifyMobile = async (data) => {
    const response = await axios.post('/auth/verify-mobile', data);
    return response.data;
};

/**
 * Get current user profile
 * @returns {Promise} API response with user data
 */
export const getCurrentUser = async () => {
    const response = await axios.get('/auth/me');
    return response.data;
};

export default {
    registerUser,
    loginUser,
    verifyEmail,
    verifyMobile,
    getCurrentUser,
};
