import api from './api';

export const listingService = {
  async getListings(params = {}) {
    const res = await api.get('/listings', { params });
    return {
      listings: res.data?.listings || [],
      pagination: res.data?.pagination || { total: 0, page: 1, limit: 12, totalPages: 1 },
      fromApi: true
    };
  },

  async getListingById(id) {
    const res = await api.get(`/listings/${id}`);
    return { listing: res.data?.listing || null, fromApi: true };
  },

  async getMyListings() {
    const res = await api.get('/listings/my-listings');
    return { listings: res.data?.listings || [], fromApi: true };
  },

  async createListing(formDataOrJson) {
    const isFormData = typeof FormData !== 'undefined' && formDataOrJson instanceof FormData;
    const config = isFormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {};
    return api.post('/listings', formDataOrJson, config);
  },

  async updateListing(id, formDataOrJson) {
    const isFormData = typeof FormData !== 'undefined' && formDataOrJson instanceof FormData;
    const config = isFormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {};
    return api.put(`/listings/${id}`, formDataOrJson, config);
  },

  async deleteListing(id) {
    return api.delete(`/listings/${id}`);
  },

  async toggleStatus(id, status) {
    return api.patch(`/listings/${id}/status`, { status });
  }
};

export default listingService;
