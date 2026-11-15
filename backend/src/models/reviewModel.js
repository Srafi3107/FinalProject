const { pool } = require('../config/db');

/**
 * Get all reviews for a listing
 */
const getListingReviews = async (listingId) => {
  const [rows] = await pool.query(
    `SELECT r.*,
            u.name AS user_name,
            u.avatar AS user_avatar
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE r.listing_id = ?
     ORDER BY r.created_at DESC`,
    [listingId]
  );

  return rows.map(r => ({
    id: r.id,
    listingId: r.listing_id,
    userId: r.user_id,
    userName: r.user_name,
    userAvatar: r.user_avatar,
    rating: Number(r.rating),
    comment: r.comment,
    pros: r.pros,
    cons: r.cons,
    createdAt: r.created_at
  }));
};

/**
 * Add a review for a property
 */
const addReview = async ({ listingId, userId, rating, comment, pros = '', cons = '' }) => {
  const [result] = await pool.query(
    `INSERT INTO reviews (listing_id, user_id, rating, comment, pros, cons)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [listingId, userId, rating, comment, pros, cons]
  );

  return {
    id: result.insertId,
    listingId,
    userId,
    rating: Number(rating),
    comment,
    pros,
    cons,
    createdAt: new Date().toISOString()
  };
};

module.exports = {
  getListingReviews,
  addReview
};
