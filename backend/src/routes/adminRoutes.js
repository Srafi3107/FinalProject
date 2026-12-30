const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getUsers,
  toggleVerifyUser,
  toggleBlockUser,
  getListings,
  toggleApproveListing,
  getReports,
  handleReportStatus
} = require('../controllers/adminController');

// All admin endpoints require verifyToken + requireRole('admin')
router.use(verifyToken, requireRole('admin'));

// Users management
router.get('/users', getUsers);
router.patch('/users/:id/verify', toggleVerifyUser);
router.patch('/users/:id/block', toggleBlockUser);

// Listings moderation
router.get('/listings', getListings);
router.patch('/listings/:id/approve', toggleApproveListing);

// Reports queue
router.get('/reports', getReports);
router.patch('/reports/:id/status', handleReportStatus);

module.exports = router;
