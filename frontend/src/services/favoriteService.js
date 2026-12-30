import api from './api';

export const favoriteService = {
  async getFavorites() {
    const res = await api.get('/favorites');
    return { favorites: res.data?.favorites || [], fromApi: true };
  },

  async getFavoriteIds() {
    const res = await api.get('/favorites/ids');
    return { favoriteIds: res.data?.favoriteIds || [], fromApi: true };
  },

  async addFavorite(listingId) {
    const res = await api.post('/favorites', { listingId });
    return { success: Boolean(res.data?.success), data: res.data };
  },

  async removeFavorite(listingId) {
    const res = await api.delete(`/favorites/${listingId}`);
    return { success: Boolean(res.data?.success), data: res.data };
  }
};

export default favoriteService;
