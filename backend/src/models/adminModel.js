const { pool } = require('../config/db');

/**
 * Get all users for admin review
 */
const getAllUsers = async () => {
  const [rows] = await pool.query(
    `SELECT u.id, u.name, u.email, u.phone, u.role, u.is_verified, u.is_blocked,
            u.verification_doc_type, u.verification_doc_number, u.created_at,
            tp.institution
     FROM users u
     LEFT JOIN tenant_profiles tp ON tp.user_id = u.id
     ORDER BY u.created_at DESC`
  );

  return rows.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    is_verified: Boolean(u.is_verified),
    isVerified: Boolean(u.is_verified),
    is_blocked: Boolean(u.is_blocked),
    isBlocked: Boolean(u.is_blocked),
    status: u.is_blocked ? 'blocked' : 'active',
    idType: u.verification_doc_type === 'student_id'
      ? 'Student ID'
      : u.verification_doc_type === 'nid'
      ? 'National ID (NID)'
      : 'Not Submitted',
    idNumber: u.verification_doc_number || '—',
    university: u.institution || null,
    joinedAt: u.created_at ? new Date(u.created_at).toISOString().split('T')[0] : ''
  }));
};

/**
 * Verify or revoke verification for a user account
 */
const setUserVerificationStatus = async (userId, isVerified) => {
  const [result] = await pool.query(
    `UPDATE users SET is_verified = ? WHERE id = ?`,
    [Boolean(isVerified), userId]
  );
  if (result.affectedRows === 0) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return { userId, isVerified: Boolean(isVerified) };
};

/**
 * Suspend or activate a user account
 */
const setUserBlockStatus = async (userId, isBlocked) => {
  const [result] = await pool.query(
    `UPDATE users SET is_blocked = ? WHERE id = ?`,
    [Boolean(isBlocked), userId]
  );
  if (result.affectedRows === 0) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return { userId, isBlocked: Boolean(isBlocked) };
};

/**
 * Get all listings for admin moderation
 */
const getAdminListings = async () => {
  const [rows] = await pool.query(
    `SELECT l.*,
            u.name AS owner_name,
            u.phone AS owner_phone,
            (SELECT image_url FROM listing_images WHERE listing_id = l.id ORDER BY is_cover DESC, id ASC LIMIT 1) AS cover_image
     FROM listings l
     LEFT JOIN users u ON l.owner_id = u.id
     ORDER BY l.created_at DESC`
  );

  return rows.map((l) => ({
    id: l.id,
    title: l.title,
    area: l.area,
    rent: Number(l.rent),
    bedrooms: Number(l.bedrooms),
    bathrooms: Number(l.bathrooms),
    size: Number(l.size_sqft),
    status: l.status,
    is_approved: Boolean(l.is_approved),
    isApproved: Boolean(l.is_approved),
    images: l.cover_image ? [l.cover_image] : [],
    owner: {
      id: l.owner_id,
      name: l.owner_name || 'Owner',
      phone: l.owner_phone || ''
    },
    createdAt: l.created_at ? new Date(l.created_at).toISOString().split('T')[0] : ''
  }));
};

/**
 * Approve or decline a listing
 */
const setListingApproval = async (listingId, isApproved) => {
  const [result] = await pool.query(
    `UPDATE listings SET is_approved = ? WHERE id = ?`,
    [Boolean(isApproved), listingId]
  );
  if (result.affectedRows === 0) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  return { listingId, isApproved: Boolean(isApproved) };
};

/**
 * Get moderation reports
 */
const getAdminReports = async () => {
  const [rows] = await pool.query(
    `SELECT r.*,
            u.name AS reporter_name,
            u.email AS reporter_email,
            CASE
              WHEN r.reported_type = 'listing' THEN (SELECT title FROM listings WHERE id = r.target_id LIMIT 1)
              ELSE (SELECT name FROM users WHERE id = r.target_id LIMIT 1)
            END AS target_title
     FROM reports r
     JOIN users u ON r.reporter_id = u.id
     ORDER BY r.created_at DESC`
  );

  return rows.map((r) => ({
    id: r.id,
    reportedType: r.reported_type,
    targetId: r.target_id,
    targetTitle: r.target_title || `${r.reported_type} #${r.target_id}`,
    reporterName: r.reporter_name,
    reporterEmail: r.reporter_email,
    reason: r.reason,
    details: r.details || '',
    status: r.status,
    createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : ''
  }));
};

/**
 * Update report status
 */
const updateReportStatus = async (reportId, status) => {
  const allowed = ['pending', 'resolved', 'dismissed'];
  if (!allowed.includes(status)) {
    const err = new Error(`Invalid status. Must be one of: ${allowed.join(', ')}`);
    err.statusCode = 400;
    throw err;
  }

  const [result] = await pool.query(
    `UPDATE reports SET status = ? WHERE id = ?`,
    [status, reportId]
  );
  if (result.affectedRows === 0) {
    const err = new Error('Report not found');
    err.statusCode = 404;
    throw err;
  }
  return { reportId, status };
};

module.exports = {
  getAllUsers,
  setUserVerificationStatus,
  setUserBlockStatus,
  getAdminListings,
  setListingApproval,
  getAdminReports,
  updateReportStatus
};
