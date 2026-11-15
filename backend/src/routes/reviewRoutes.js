const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { getReviews, postReview } = require('../controllers/reviewController');

// GET /api/reviews/:listingId - Public view
router.get('/:listingId', getReviews);

// POST /api/reviews - Private (authenticated tenants)
router.post('/', verifyToken, postReview);

module.exports = router;
