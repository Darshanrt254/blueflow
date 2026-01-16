import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

// In-memory user storage
const users = [];

/**
 * Create new user in database (Mock)
 * @param {Object} userData - User registration data
 * @returns {Object} Created user without password
 */
export const createUser = async (userData) => {
    const { email, password, full_name, gender, mobile_no, signup_type = 'e' } = userData;

    // Check availability
    if (users.find(u => u.email === email)) throw new Error('Email already exists');
    if (users.find(u => u.mobile_no === mobile_no)) throw new Error('Mobile number already exists');

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = {
        id: users.length + 1,
        email,
        password: hashedPassword,
        full_name,
        gender,
        mobile_no,
        signup_type,
        is_mobile_verified: false,
        is_email_verified: false,
        created_at: new Date(),
        updated_at: new Date()
    };

    users.push(newUser);

    // Return without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
};

/**
 * Find user by email (Mock)
 * @param {String} email - User email
 * @returns {Object|null} User object or null
 */
export const findUserByEmail = async (email) => {
    return users.find(u => u.email === email) || null;
};

/**
 * Find user by ID (Mock)
 * @param {Number} id - User ID
 * @returns {Object|null} User object or null
 */
export const findUserById = async (id) => {
    // Ensure id is compared correctly (int vs string)
    return users.find(u => u.id == id) || null;
};

/**
 * Verify user password
 * @param {String} plainPassword - Plain text password
 * @param {String} hashedPassword - Hashed password from database
 * @returns {Boolean} True if password matches
 */
export const verifyPassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Update user verification status (Mock)
 * @param {Number} userId - User ID
 * @param {Object} verificationData - { is_email_verified, is_mobile_verified }
 * @returns {Object} Updated user
 */
export const updateUserVerification = async (userId, verificationData) => {
    const userIndex = users.findIndex(u => u.id == userId);
    if (userIndex === -1) throw new Error('User not found');

    const updatedUser = { ...users[userIndex], ...verificationData, updated_at: new Date() };
    users[userIndex] = updatedUser;

    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
};

/**
 * Update user details (Mock)
 * @param {Number} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated user
 */
export const updateUser = async (userId, updateData) => {
    const userIndex = users.findIndex(u => u.id == userId);
    if (userIndex === -1) throw new Error('User not found');

    const allowedFields = ['full_name', 'gender', 'mobile_no'];
    const filteredUpdate = {};

    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) filteredUpdate[key] = updateData[key];
    });

    const updatedUser = { ...users[userIndex], ...filteredUpdate, updated_at: new Date() };
    users[userIndex] = updatedUser;

    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
};

export default {
    createUser,
    findUserByEmail,
    findUserById,
    verifyPassword,
    updateUserVerification,
    updateUser,
};
