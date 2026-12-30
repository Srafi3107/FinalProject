const { pool } = require('../config/db');

/**
 * Get all reviews for a listing
 */
const getListingReviews = async (listingId) => {
  const [rows] = await pool.query(
    `SELECT r.*,
            u.name AS user_name,
            u.role AS user_account_role,
            u.avatar AS user_avatar,
            tp.occupation AS user_occupation,
            tp.institution AS user_institution
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     LEFT JOIN tenant_profiles tp ON u.id = tp.user_id
     WHERE r.listing_id = ?
     ORDER BY r.created_at DESC`,
    [listingId]
  );

  return rows.map((r) => ({
    id: r.id,
    listingId: r.listing_id,
    userId: r.user_id,
    userName: r.user_name,
    userRole: r.user_occupation || (r.user_account_role === 'owner' ? 'Property Owner' : 'Tenant'),
    userAvatar: r.user_avatar || null,
    rating: Number(r.rating),
    comment: r.comment,
    pros: r.pros || '',
    cons: r.cons || '',
    date: r.created_at
      ? new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : '',
    createdAt: r.created_at
  }));
};

/**
 * Add a review for a property
 */
const addReview = async ({ listingId, userId, rating, comment, pros = '', cons = '' }) => {
  const numRating = Number(rating);
  if (isNaN(numRating) || numRating < 1 || numRating > 5) {
    const err = new Error('Rating must be between 1 and 5.');
    err.statusCode = 400;
    throw err;
  }

  const [listings] = await pool.query(`SELECT id FROM listings WHERE id = ?`, [listingId]);
  if (listings.length === 0) {
    const err = new Error('Listing not found.');
    err.statusCode = 404;
    throw err;
  }

  const [result] = await pool.query(
    `INSERT INTO reviews (listing_id, user_id, rating, comment, pros, cons)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [listingId, userId, Math.round(numRating), comment.trim(), pros.trim(), cons.trim()]
  );

  const [rows] = await pool.query(
    `SELECT r.*,
            u.name AS user_name,
            u.role AS user_account_role,
            u.avatar AS user_avatar,
            tp.occupation AS user_occupation
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     LEFT JOIN tenant_profiles tp ON u.id = tp.user_id
     WHERE r.id = ?`,
    [result.insertId]
  );

  const r = rows[0];
  return {
    id: r.id,
    listingId: r.listing_id,
    userId: r.user_id,
    userName: r.user_name,
    userRole: r.user_occupation || (r.user_account_role === 'owner' ? 'Property Owner' : 'Tenant'),
    userAvatar: r.user_avatar || null,
    rating: Number(r.rating),
    comment: r.comment,
    pros: r.pros || '',
    cons: r.cons || '',
    date: r.created_at
      ? new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : 'Just now',
    createdAt: r.created_at
  };
};

module.exports = {
  getListingReviews,
  addReview
};
