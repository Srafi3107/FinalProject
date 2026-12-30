import api from './api';

export const requestService = {
  async createRequest(requestData) {
    const res = await api.post('/requests', requestData);
    return {
      success: Boolean(res.data?.success),
      request: res.data?.request,
      message: res.data?.message
    };
  },

  async getMyRequests() {
    const res = await api.get('/requests/my-requests');
    return { requests: res.data?.requests || [], fromApi: true };
  },

  async getOwnerRequests() {
    const res = await api.get('/requests/owner-requests');
    return { requests: res.data?.requests || [], fromApi: true };
  },

  async updateStatus(requestId, status) {
    const res = await api.patch(`/requests/${requestId}/status`, { status });
    return {
      success: Boolean(res.data?.success),
      request: res.data?.request,
      message: res.data?.message
    };
  }
};

export default requestService;
