import api from './api';

export const adminService = {
  async getUsers() {
    const res = await api.get('/admin/users');
    return { users: res.data?.users || [], fromApi: true };
  },

  async setUserVerificationStatus(userId, isVerified) {
    const res = await api.patch(`/admin/users/${userId}/verify`, { isVerified });
    return { success: Boolean(res.data?.success), result: res.data?.result };
  },

  async setUserBlockStatus(userId, isBlocked) {
    const res = await api.patch(`/admin/users/${userId}/block`, { isBlocked });
    return { success: Boolean(res.data?.success), result: res.data?.result };
  },

  async getListings() {
    const res = await api.get('/admin/listings');
    return { listings: res.data?.listings || [], fromApi: true };
  },

  async setListingApproval(listingId, isApproved) {
    const res = await api.patch(`/admin/listings/${listingId}/approve`, { isApproved });
    return { success: Boolean(res.data?.success), result: res.data?.result };
  },

  async deleteListing(listingId) {
    const res = await api.delete(`/listings/${listingId}`);
    return { success: Boolean(res.data?.success) };
  },

  async getReports() {
    const res = await api.get('/admin/reports');
    return { reports: res.data?.reports || [], fromApi: true };
  },

  async updateReportStatus(reportId, status) {
    const res = await api.patch(`/admin/reports/${reportId}/status`, { status });
    return { success: Boolean(res.data?.success), result: res.data?.result };
  }
};

export default adminService;
