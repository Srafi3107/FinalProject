const { pool } = require('../config/db');

/**
 * Get all users for admin review
 */
const getAllUsers = async () => {
  const [rows] = await pool.query(
    `SELECT id, name, email, phone, role, is_verified, is_blocked,
            verification_doc_type, created_at
     FROM users
     ORDER BY created_at DESC`
  );
  return rows;
};

/**
 * Suspend or activate a user account
 */
const setUserBlockStatus = async (userId, isBlocked) => {
  await pool.query(
    `UPDATE users SET is_blocked = ? WHERE id = ?`,
    [Boolean(isBlocked), userId]
  );
  return { userId, isBlocked: Boolean(isBlocked) };
};

/**
 * Get unapproved or all listings for admin moderation
 */
const getAdminListings = async () => {
  const [rows] = await pool.query(
    `SELECT l.*, u.name AS owner_name, u.phone AS owner_phone
     FROM listings l
     LEFT JOIN users u ON l.owner_id = u.id
     ORDER BY l.created_at DESC`
  );
  return rows;
};

/**
 * Approve or decline a listing
 */
const setListingApproval = async (listingId, isApproved) => {
  await pool.query(
    `UPDATE listings SET is_approved = ? WHERE id = ?`,
    [Boolean(isApproved), listingId]
  );
  return { listingId, isApproved: Boolean(isApproved) };
};

/**
 * Get moderation reports
 */
const getAdminReports = async () => {
  const [rows] = await pool.query(
    `SELECT r.*, u.name AS reporter_name
     FROM reports r
     JOIN users u ON r.reporter_id = u.id
     ORDER BY r.created_at DESC`
  );
  return rows;
};

/**
 * Update report status
 */
const updateReportStatus = async (reportId, status) => {
  await pool.query(
    `UPDATE reports SET status = ? WHERE id = ?`,
    [status, reportId]
  );
  return { reportId, status };
};

module.exports = {
  getAllUsers,
  setUserBlockStatus,
  getAdminListings,
  setListingApproval,
  getAdminReports,
  updateReportStatus
};
