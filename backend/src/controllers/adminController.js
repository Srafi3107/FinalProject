const {
  getAllUsers,
  setUserVerificationStatus,
  setUserBlockStatus,
  getAdminListings,
  setListingApproval,
  getAdminReports,
  updateReportStatus
} = require('../models/adminModel');

/**
 * @route   GET /api/admin/users
 */
const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/users/:id/verify
 */
const toggleVerifyUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const { isVerified } = req.body;
    const result = await setUserVerificationStatus(userId, isVerified);
    res.json({ success: true, message: 'User verification updated', result });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/users/:id/block
 */
const toggleBlockUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const { isBlocked } = req.body;
    if (userId === req.user.id && isBlocked) {
      return res.status(400).json({ success: false, message: 'You cannot block your own admin account.' });
    }
    const result = await setUserBlockStatus(userId, isBlocked);
    res.json({ success: true, message: 'User status updated', result });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/listings
 */
const getListings = async (req, res, next) => {
  try {
    const listings = await getAdminListings();
    res.json({ success: true, count: listings.length, listings });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/listings/:id/approve
 */
const toggleApproveListing = async (req, res, next) => {
  try {
    const listingId = Number(req.params.id);
    const { isApproved } = req.body;
    const result = await setListingApproval(listingId, isApproved);
    res.json({ success: true, message: 'Listing approval updated', result });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/reports
 */
const getReports = async (req, res, next) => {
  try {
    const reports = await getAdminReports();
    res.json({ success: true, count: reports.length, reports });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/reports/:id/status
 */
const handleReportStatus = async (req, res, next) => {
  try {
    const reportId = Number(req.params.id);
    const { status } = req.body;
    const result = await updateReportStatus(reportId, status);
    res.json({ success: true, message: `Report marked as ${status}`, result });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  toggleVerifyUser,
  toggleBlockUser,
  getListings,
  toggleApproveListing,
  getReports,
  handleReportStatus
};
