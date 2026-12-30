const { findMatchingRoommates } = require('../models/aiMatchingModel');
const { getRecommendedListings } = require('../models/recommendationModel');
const {
  sendRoommateRequest: sendRequestModel,
  getUserRoommateRequests,
  updateRoommateRequestStatus: updateStatusModel,
  deleteRoommateRequest: deleteRequestModel
} = require('../models/roommateModel');

/**
 * @route   GET /api/roommates/matches
 * @desc    Find top compatible roommates (personalized when logged in; public list when logged out)
 * @access  Public (optional auth)
 */
const getRoommateMatches = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const { area, gender, limit } = req.query;

    const matches = await findMatchingRoommates(userId, {
      area,
      gender,
      limit: limit || 20
    });

    res.json({
      success: true,
      count: matches.length,
      personalized: Boolean(userId),
      matches
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/roommates/recommendations/houses
 * @desc    Content-based property recommendations for tenant preferences
 * @access  Private (Tenant)
 */
const getHouseRecommendations = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const limit = req.query.limit || 4;

    const recommendations = await getRecommendedListings(userId, limit);

    res.json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/roommates/connect
 * @desc    Send roommate connection request
 * @access  Private
 */
const connectRoommate = async (req, res, next) => {
  try {
    const senderId = req.user.id;
    const { receiverId, message } = req.body;

    if (!receiverId) {
      return res.status(400).json({ success: false, message: 'receiverId is required' });
    }

    const request = await sendRequestModel(senderId, Number(receiverId), message);

    res.status(201).json({
      success: true,
      message: 'Roommate request sent successfully!',
      request
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/roommates/my-requests
 * @desc    Get user's roommate requests
 * @access  Private
 */
const getMyRoommateRequests = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requests = await getUserRoommateRequests(userId);

    res.json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/roommates/requests/:id/status
 * @desc    Accept or reject roommate request
 * @access  Private
 */
const updateRoommateStatus = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);
    const { status } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const updated = await updateStatusModel(requestId, userId, status);

    res.json({
      success: true,
      message: `Request marked as ${status}`,
      request: updated
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/roommates/requests/:id
 * @desc    Cancel / remove a roommate request
 * @access  Private
 */
const cancelRoommateRequest = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);
    const result = await deleteRequestModel(requestId, userId);

    res.json({
      success: true,
      message: 'Roommate request removed',
      result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRoommateMatches,
  getHouseRecommendations,
  connectRoommate,
  getMyRoommateRequests,
  updateRoommateStatus,
  cancelRoommateRequest
};
