import api from './api';

export const marketService = {
  async getMarketData(filters = {}) {
    const res = await api.get('/market', { params: filters });
    return { data: res.data?.data || null, fromApi: true };
  },

  async predictRent(features) {
    const res = await api.post('/market/predict', features);
    return { prediction: res.data?.prediction, fromApi: true };
  },

  async checkOverpriced(askingRent, features) {
    const res = await api.post('/market/check-overpriced', { askingRent, ...features });
    return { evaluation: res.data?.evaluation, fromApi: true };
  }
};

export default marketService;
