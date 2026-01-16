import { query } from '../config/database.js';
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 * Create new user in database
 * @param {Object} userData - User registration data
 * @returns {Object} Created user without password
 */
export const createUser = async (userData) => {
    const { email, password, full_name, gender, mobile_no, signup_type = 'e' } = userData;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const queryText = `
    INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id, email, full_name, gender, mobile_no, signup_type, 
              is_mobile_verified, is_email_verified, created_at, updated_at
  `;

    const values = [email, hashedPassword, full_name, gender, mobile_no, signup_type];

    try {
        const result = await query(queryText, values);
        return result.rows[0];
    } catch (error) {
        if (error.code === '23505') {
            // Unique violation
            if (error.constraint === 'users_email_key') {
                throw new Error('Email already exists');
            }
            if (error.constraint === 'users_mobile_no_key') {
                throw new Error('Mobile number already exists');
            }
        }
        throw error;
    }
};

/**
 * Find user by email
 * @param {String} email - User email
 * @returns {Object|null} User object or null
 */
export const findUserByEmail = async (email) => {
    const queryText = 'SELECT * FROM users WHERE email = $1';
    const result = await query(queryText, [email]);
    return result.rows[0] || null;
};

/**
 * Find user by ID
 * @param {Number} id - User ID
 * @returns {Object|null} User object or null
 */
export const findUserById = async (id) => {
    const queryText = `
    SELECT id, email, full_name, gender, mobile_no, signup_type, 
           is_mobile_verified, is_email_verified, created_at, updated_at
    FROM users WHERE id = $1
  `;
    const result = await query(queryText, [id]);
    return result.rows[0] || null;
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
 * Update user verification status
 * @param {Number} userId - User ID
 * @param {Object} verificationData - { is_email_verified, is_mobile_verified }
 * @returns {Object} Updated user
 */
export const updateUserVerification = async (userId, verificationData) => {
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (verificationData.is_email_verified !== undefined) {
        updates.push(`is_email_verified = $${paramCount}`);
        values.push(verificationData.is_email_verified);
        paramCount++;
    }

    if (verificationData.is_mobile_verified !== undefined) {
        updates.push(`is_mobile_verified = $${paramCount}`);
        values.push(verificationData.is_mobile_verified);
        paramCount++;
    }

    if (updates.length === 0) {
        throw new Error('No verification data provided');
    }

    values.push(userId);

    const queryText = `
    UPDATE users 
    SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE id = $${paramCount}
    RETURNING id, email, full_name, is_email_verified, is_mobile_verified
  `;

    const result = await query(queryText, values);
    return result.rows[0];
};

/**
 * Update user details
 * @param {Number} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated user
 */
export const updateUser = async (userId, updateData) => {
    const allowedFields = ['full_name', 'gender', 'mobile_no'];
    const updates = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updateData).forEach((key) => {
        if (allowedFields.includes(key) && updateData[key] !== undefined) {
            updates.push(`${key} = $${paramCount}`);
            values.push(updateData[key]);
            paramCount++;
        }
    });

    if (updates.length === 0) {
        throw new Error('No valid fields to update');
    }

    values.push(userId);

    const queryText = `
    UPDATE users 
    SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE id = $${paramCount}
    RETURNING id, email, full_name, gender, mobile_no, updated_at
  `;

    const result = await query(queryText, values);
    return result.rows[0];
};

export default {
    createUser,
    findUserByEmail,
    findUserById,
    verifyPassword,
    updateUserVerification,
    updateUser,
};
