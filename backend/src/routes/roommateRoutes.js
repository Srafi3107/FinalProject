const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const {
  getRoommateMatches,
  getHouseRecommendations,
  connectRoommate,
  getMyRoommateRequests,
  updateRoommateStatus
} = require('../controllers/roommateController');

// All roommate matching & connection routes require auth
router.use(verifyToken);

// GET /api/roommates/matches - Top-K compatible roommates via Cosine Similarity
router.get('/matches', getRoommateMatches);

// GET /api/roommates/recommendations/houses - Content-based recommendations
router.get('/recommendations/houses', getHouseRecommendations);

// POST /api/roommates/connect - Send connection invitation
router.post('/connect', connectRoommate);

// GET /api/roommates/my-requests - User's sent and received invitations
router.get('/my-requests', getMyRoommateRequests);

// PATCH /api/roommates/requests/:id/status - Accept or decline
router.patch('/requests/:id/status', updateRoommateStatus);

module.exports = router;
