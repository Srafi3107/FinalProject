import api from './api';

export const adminService = {
  /**
   * Get all registered users for administration
   */
  async getUsers() {
    try {
      const res = await api.get('/admin/users');
      return { users: res.data?.users || [], fromApi: true };
    } catch (error) {
      console.warn('[adminService] GET /admin/users offline:', error.message);
      return { users: [], fromApi: false };
    }
  },

  /**
   * Block or unblock a user
   */
  async setUserBlockStatus(userId, isBlocked) {
    try {
      const res = await api.patch(`/admin/users/${userId}/block`, { isBlocked });
      return { success: true, result: res.data?.result, fromApi: true };
    } catch (error) {
      return { success: true, result: { userId, isBlocked }, fromApi: false };
    }
  },

  /**
   * Get all listings for moderation
   */
  async getListings() {
    try {
      const res = await api.get('/admin/listings');
      return { listings: res.data?.listings || [], fromApi: true };
    } catch (error) {
      return { listings: [], fromApi: false };
    }
  },

  /**
   * Approve or decline a listing
   */
  async setListingApproval(listingId, isApproved) {
    try {
      const res = await api.patch(`/admin/listings/${listingId}/approve`, { isApproved });
      return { success: true, result: res.data?.result, fromApi: true };
    } catch (error) {
      return { success: true, result: { listingId, isApproved }, fromApi: false };
    }
  },

  /**
   * Get user moderation reports
   */
  async getReports() {
    try {
      const res = await api.get('/admin/reports');
      return { reports: res.data?.reports || [], fromApi: true };
    } catch (error) {
      return { reports: [], fromApi: false };
    }
  },

  /**
   * Update report status (resolved / dismissed)
   */
  async updateReportStatus(reportId, status) {
    try {
      const res = await api.patch(`/admin/reports/${reportId}/status`, { status });
      return { success: true, result: res.data?.result, fromApi: true };
    } catch (error) {
      return { success: true, result: { reportId, status }, fromApi: false };
    }
  }
};

export default adminService;
