import api from './api';

export const roommateService = {
  async getRoommateMatches(filters = {}) {
    const params = {};
    if (filters.area && filters.area !== 'all') params.area = filters.area;
    if (filters.gender && filters.gender !== 'any') params.gender = filters.gender;
    if (filters.limit) params.limit = filters.limit;

    const res = await api.get('/roommates/matches', { params });
    return {
      matches: res.data?.matches || [],
      personalized: Boolean(res.data?.personalized),
      fromApi: true
    };
  },

  async getHouseRecommendations(limit = 4) {
    const res = await api.get('/roommates/recommendations/houses', { params: { limit } });
    return { recommendations: res.data?.recommendations || [], fromApi: true };
  },

  async sendRequest(receiverId, message = '') {
    const res = await api.post('/roommates/connect', { receiverId, message });
    return { success: Boolean(res.data?.success), request: res.data?.request };
  },

  async getMyRequests() {
    const res = await api.get('/roommates/my-requests');
    return { requests: res.data?.requests || [], fromApi: true };
  },

  async updateRequestStatus(requestId, status) {
    const res = await api.patch(`/roommates/requests/${requestId}/status`, { status });
    return { success: Boolean(res.data?.success), request: res.data?.request };
  },

  async cancelRequest(requestId) {
    const res = await api.delete(`/roommates/requests/${requestId}`);
    return { success: Boolean(res.data?.success), result: res.data?.result };
  }
};

export default roommateService;
