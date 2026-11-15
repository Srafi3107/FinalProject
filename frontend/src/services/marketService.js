import api from './api';
import { mockMarketData } from '../data/mockData';

export const marketService = {
  /**
   * Fetch market listings and portal averages
   */
  async getMarketData(filters = {}) {
    try {
      const res = await api.get('/market', { params: filters });
      if (res.data?.success && res.data.data) {
        return { data: res.data.data, fromApi: true };
      }
      throw new Error('Invalid market response');
    } catch (error) {
      console.warn('[marketService] GET /market offline, using mockMarketData:', error.message);
      return { data: mockMarketData, fromApi: false };
    }
  },

  /**
   * ML rent price estimation for flat features
   */
  async predictRent(features) {
    try {
      const res = await api.post('/market/predict', features);
      if (res.data?.success && res.data.prediction) {
        return { prediction: res.data.prediction, fromApi: true };
      }
      throw new Error('Prediction failed');
    } catch (error) {
      console.warn('[marketService] POST /market/predict offline, using heuristic fallback:', error.message);
      const rate = 18;
      const size = Number(features.sizeSqft) || 1000;
      const base = size * rate;
      return {
        prediction: {
          area: features.area || 'Mirpur',
          sizeSqft: size,
          predictedRent: base,
          range: { min: Math.round(base * 0.9), max: Math.round(base * 1.15) },
          ratePerSqft: rate
        },
        fromApi: false
      };
    }
  },

  /**
   * Evaluate if an asking rent is overpriced
   */
  async checkOverpriced(askingRent, features) {
    try {
      const res = await api.post('/market/check-overpriced', { askingRent, ...features });
      return { evaluation: res.data?.evaluation, fromApi: true };
    } catch (error) {
      const expected = (Number(features.sizeSqft) || 1000) * 18;
      const diff = Math.round(((askingRent - expected) / expected) * 100);
      return {
        evaluation: {
          askingRent,
          predictedRent: expected,
          diffPercent: diff,
          isOverpriced: diff >= 25,
          fairRange: { min: Math.round(expected * 0.9), max: Math.round(expected * 1.15) }
        },
        fromApi: false
      };
    }
  }
};

export default marketService;
