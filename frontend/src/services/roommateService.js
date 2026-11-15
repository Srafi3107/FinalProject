import api from './api';
import { mockRoommates } from '../data/mockData';

const STORAGE_KEY = 'homematch_roommate_requests';

export const roommateService = {
  /**
   * Get top compatible roommates using Weighted Cosine Similarity & KNN
   */
  async getRoommateMatches(filters = {}) {
    try {
      const res = await api.get('/roommates/matches', { params: filters });
      if (res.data?.success && Array.isArray(res.data.matches)) {
        return { matches: res.data.matches, fromApi: true };
      }
      throw new Error('Invalid matches response');
    } catch (error) {
      console.warn('[roommateService] GET /roommates/matches offline, using mockRoommates:', error.message);
      let list = mockRoommates;
      if (filters.area && filters.area !== 'all') {
        list = list.filter(r => r.preferredAreas?.includes(filters.area) || r.location?.includes(filters.area));
      }
      if (filters.gender && filters.gender !== 'any') {
        list = list.filter(r => r.gender === filters.gender);
      }
      return { matches: list, fromApi: false };
    }
  },

  /**
   * Send connection request to a prospective roommate
   */
  async sendRequest(receiverId, message = '') {
    try {
      const res = await api.post('/roommates/connect', { receiverId, message });
      return { success: true, request: res.data?.request, fromApi: true };
    } catch (error) {
      console.warn('[roommateService] POST /roommates/connect offline, saving locally:', error.message);
      const newReq = {
        id: Date.now(),
        receiverId,
        message,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      const stored = localStorage.getItem(STORAGE_KEY);
      const all = stored ? JSON.parse(stored) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newReq, ...all]));
      return { success: true, request: newReq, fromApi: false };
    }
  },

  /**
   * Get current user's roommate requests
   */
  async getMyRequests() {
    try {
      const res = await api.get('/roommates/my-requests');
      if (res.data?.success && Array.isArray(res.data.requests)) {
        return { requests: res.data.requests, fromApi: true };
      }
      throw new Error('Invalid response');
    } catch (error) {
      console.warn('[roommateService] GET /roommates/my-requests offline, using localStorage:', error.message);
      const stored = localStorage.getItem(STORAGE_KEY);
      return { requests: stored ? JSON.parse(stored) : [], fromApi: false };
    }
  },

  /**
   * Accept or decline a roommate request
   */
  async updateRequestStatus(requestId, status) {
    try {
      const res = await api.patch(`/roommates/requests/${requestId}/status`, { status });
      return { success: true, request: res.data?.request, fromApi: true };
    } catch (error) {
      console.warn('[roommateService] PATCH /roommates/requests offline:', error.message);
      return { success: true, request: { id: requestId, status }, fromApi: false };
    }
  }
};

export default roommateService;
