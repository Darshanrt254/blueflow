// In-memory company storage
const companies = [];

/**
 * Create company profile (Mock)
 * @param {Number} ownerId - User ID who owns the company
 * @param {Object} companyData - Company profile data
 * @returns {Object} Created company profile
 */
export const createCompanyProfile = async (ownerId, companyData) => {
    // Check if company already exists for this owner
    if (companies.find(c => c.owner_id == ownerId)) {
        throw new Error('Company profile already exists for this user');
    }

    const {
        company_name, address, city, state, country, postal_code, website,
        logo_url, banner_url, industry, founded_date, description, social_links
    } = companyData;

    const newCompany = {
        id: companies.length + 1,
        owner_id: ownerId,
        company_name, address, city, state, country, postal_code,
        website: website || null,
        logo_url: logo_url || null,
        banner_url: banner_url || null,
        industry,
        founded_date: founded_date || null,
        description: description || null,
        social_links: social_links ? (typeof social_links === 'string' ? social_links : JSON.stringify(social_links)) : null,
        created_at: new Date(),
        updated_at: new Date()
    };

    companies.push(newCompany);
    return newCompany;
};

/**
 * Get company profile by owner ID (Mock)
 * @param {Number} ownerId - User ID
 * @returns {Object|null} Company profile or null
 */
export const getCompanyProfileByOwnerId = async (ownerId) => {
    return companies.find(c => c.owner_id == ownerId) || null;
};

/**
 * Get company profile by company ID (Mock)
 * @param {Number} companyId - Company ID
 * @returns {Object|null} Company profile or null
 */
export const getCompanyProfileById = async (companyId) => {
    return companies.find(c => c.id == companyId) || null;
};

/**
 * Check if user has a company profile (Mock)
 * @param {Number} ownerId - User ID
 * @returns {Boolean} True if company exists
 */
export const checkCompanyExists = async (ownerId) => {
    return companies.some(c => c.owner_id == ownerId);
};

/**
 * Update company profile (Mock)
 * @param {Number} ownerId - User ID who owns the company
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated company profile
 */
export const updateCompanyProfile = async (ownerId, updateData) => {
    const companyIndex = companies.findIndex(c => c.owner_id == ownerId);
    if (companyIndex === -1) {
        throw new Error('Company profile not found');
    }

    const allowedFields = [
        'company_name', 'address', 'city', 'state', 'country', 'postal_code',
        'website', 'logo_url', 'banner_url', 'industry', 'founded_date',
        'description', 'social_links',
    ];

    const filteredUpdate = {};
    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
            if (key === 'social_links' && typeof updateData[key] === 'object') {
                filteredUpdate[key] = JSON.stringify(updateData[key]);
            } else {
                filteredUpdate[key] = updateData[key];
            }
        }
    });

    const updatedCompany = { ...companies[companyIndex], ...filteredUpdate, updated_at: new Date() };
    companies[companyIndex] = updatedCompany;
    return updatedCompany;
};

/**
 * Delete company profile (Mock)
 * @param {Number} ownerId - User ID
 * @returns {Boolean} True if deleted
 */
export const deleteCompanyProfile = async (ownerId) => {
    const initialLength = companies.length;
    const newCompanies = companies.filter(c => c.owner_id != ownerId);
    const deleted = newCompanies.length < initialLength;

    // Update the array in place (or just rely on re-assignment if we weren't const)
    // Since 'companies' is const array, we modify it
    if (deleted) {
        const index = companies.findIndex(c => c.owner_id == ownerId);
        if (index > -1) companies.splice(index, 1);
    }

    return deleted;
};

export default {
    createCompanyProfile,
    getCompanyProfileByOwnerId,
    getCompanyProfileById,
    checkCompanyExists,
    updateCompanyProfile,
    deleteCompanyProfile,
};
