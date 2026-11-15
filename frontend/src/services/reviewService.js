import api from './api';
import { mockReviews } from '../data/mockData';

const STORAGE_KEY = 'homematch_user_reviews';

export const reviewService = {
  /**
   * Get all reviews for a listing
   */
  async getReviews(listingId) {
    try {
      const res = await api.get(`/reviews/${listingId}`);
      if (res.data?.success && Array.isArray(res.data.reviews)) {
        return {
          reviews: res.data.reviews,
          averageRating: res.data.averageRating,
          fromApi: true
        };
      }
      throw new Error('Invalid reviews payload');
    } catch (error) {
      console.warn(`[reviewService] GET /reviews/${listingId} offline, using fallback:`, error.message);
      const stored = localStorage.getItem(STORAGE_KEY);
      const localReviews = stored ? JSON.parse(stored) : [];
      const combined = [...localReviews, ...mockReviews].filter(r => r.listingId === Number(listingId));
      const avg = combined.length > 0
        ? (combined.reduce((acc, r) => acc + (r.rating || 5), 0) / combined.length).toFixed(1)
        : 5.0;

      return {
        reviews: combined,
        averageRating: Number(avg),
        fromApi: false
      };
    }
  },

  /**
   * Post a new review
   */
  async addReview(reviewData) {
    try {
      const res = await api.post('/reviews', reviewData);
      return { success: true, review: res.data?.review, fromApi: true };
    } catch (error) {
      console.warn('[reviewService] POST /reviews offline, saving locally:', error.message);
      const newReview = {
        id: Date.now(),
        ...reviewData,
        userName: 'Tanvir Ahmed',
        createdAt: new Date().toISOString()
      };
      const stored = localStorage.getItem(STORAGE_KEY);
      const all = stored ? JSON.parse(stored) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newReview, ...all]));
      return { success: true, review: newReview, fromApi: false };
    }
  }
};

export default reviewService;
