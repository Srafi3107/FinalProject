const express = require('express');
const router = express.Router();
const { verifyToken, optionalVerifyToken } = require('../middleware/authMiddleware');
const {
  getRoommateMatches,
  getHouseRecommendations,
  connectRoommate,
  getMyRoommateRequests,
  updateRoommateStatus,
  cancelRoommateRequest
} = require('../controllers/roommateController');

// GET /api/roommates/matches - Public browsing, personalized scores when logged in
router.get('/matches', optionalVerifyToken, getRoommateMatches);

// All remaining roommate endpoints require auth
router.use(verifyToken);

// GET /api/roommates/recommendations/houses - Content-based recommendations
router.get('/recommendations/houses', getHouseRecommendations);

// POST /api/roommates/connect - Send connection invitation
router.post('/connect', connectRoommate);

// GET /api/roommates/my-requests - User's sent and received invitations
router.get('/my-requests', getMyRoommateRequests);

// PATCH /api/roommates/requests/:id/status - Accept or decline
router.patch('/requests/:id/status', updateRoommateStatus);

// DELETE /api/roommates/requests/:id - Cancel / remove
router.delete('/requests/:id', cancelRoommateRequest);

module.exports = router;
