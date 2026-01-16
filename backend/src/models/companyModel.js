import { query } from '../config/database.js';

/**
 * Create company profile
 * @param {Number} ownerId - User ID who owns the company
 * @param {Object} companyData - Company profile data
 * @returns {Object} Created company profile
 */
export const createCompanyProfile = async (ownerId, companyData) => {
    const {
        company_name,
        address,
        city,
        state,
        country,
        postal_code,
        website,
        logo_url,
        banner_url,
        industry,
        founded_date,
        description,
        social_links,
    } = companyData;

    const queryText = `
    INSERT INTO company_profile (
      owner_id, company_name, address, city, state, country, postal_code,
      website, logo_url, banner_url, industry, founded_date, description, social_links
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *
  `;

    const values = [
        ownerId,
        company_name,
        address,
        city,
        state,
        country,
        postal_code,
        website || null,
        logo_url || null,
        banner_url || null,
        industry,
        founded_date || null,
        description || null,
        social_links ? JSON.stringify(social_links) : null,
    ];

    try {
        const result = await query(queryText, values);
        return result.rows[0];
    } catch (error) {
        if (error.code === '23505') {
            // Unique violation
            throw new Error('Company profile already exists for this user');
        }
        if (error.code === '23503') {
            // Foreign key violation
            throw new Error('Invalid owner ID');
        }
        throw error;
    }
};

/**
 * Get company profile by owner ID
 * @param {Number} ownerId - User ID
 * @returns {Object|null} Company profile or null
 */
export const getCompanyProfileByOwnerId = async (ownerId) => {
    const queryText = 'SELECT * FROM company_profile WHERE owner_id = $1';
    const result = await query(queryText, [ownerId]);
    return result.rows[0] || null;
};

/**
 * Get company profile by company ID
 * @param {Number} companyId - Company ID
 * @returns {Object|null} Company profile or null
 */
export const getCompanyProfileById = async (companyId) => {
    const queryText = 'SELECT * FROM company_profile WHERE id = $1';
    const result = await query(queryText, [companyId]);
    return result.rows[0] || null;
};

/**
 * Check if user has a company profile
 * @param {Number} ownerId - User ID
 * @returns {Boolean} True if company exists
 */
export const checkCompanyExists = async (ownerId) => {
    const queryText = 'SELECT COUNT(*) as count FROM company_profile WHERE owner_id = $1';
    const result = await query(queryText, [ownerId]);
    return parseInt(result.rows[0].count) > 0;
};

/**
 * Update company profile
 * @param {Number} ownerId - User ID who owns the company
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated company profile
 */
export const updateCompanyProfile = async (ownerId, updateData) => {
    const allowedFields = [
        'company_name',
        'address',
        'city',
        'state',
        'country',
        'postal_code',
        'website',
        'logo_url',
        'banner_url',
        'industry',
        'founded_date',
        'description',
        'social_links',
    ];

    const updates = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updateData).forEach((key) => {
        if (allowedFields.includes(key) && updateData[key] !== undefined) {
            if (key === 'social_links' && typeof updateData[key] === 'object') {
                updates.push(`${key} = $${paramCount}`);
                values.push(JSON.stringify(updateData[key]));
            } else {
                updates.push(`${key} = $${paramCount}`);
                values.push(updateData[key]);
            }
            paramCount++;
        }
    });

    if (updates.length === 0) {
        throw new Error('No valid fields to update');
    }

    values.push(ownerId);

    const queryText = `
    UPDATE company_profile 
    SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE owner_id = $${paramCount}
    RETURNING *
  `;

    const result = await query(queryText, values);

    if (result.rows.length === 0) {
        throw new Error('Company profile not found');
    }

    return result.rows[0];
};

/**
 * Delete company profile
 * @param {Number} ownerId - User ID
 * @returns {Boolean} True if deleted
 */
export const deleteCompanyProfile = async (ownerId) => {
    const queryText = 'DELETE FROM company_profile WHERE owner_id = $1 RETURNING id';
    const result = await query(queryText, [ownerId]);
    return result.rows.length > 0;
};

export default {
    createCompanyProfile,
    getCompanyProfileByOwnerId,
    getCompanyProfileById,
    checkCompanyExists,
    updateCompanyProfile,
    deleteCompanyProfile,
};
