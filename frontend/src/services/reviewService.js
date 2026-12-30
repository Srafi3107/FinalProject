import api from './api';

export const reviewService = {
  async getReviews(listingId) {
    const res = await api.get(`/reviews/${listingId}`);
    return {
      reviews: res.data?.reviews || [],
      averageRating: res.data?.averageRating ?? 0,
      count: res.data?.count ?? 0,
      fromApi: true
    };
  },

  async addReview(reviewData) {
    const res = await api.post('/reviews', reviewData);
    return {
      success: Boolean(res.data?.success),
      review: res.data?.review,
      message: res.data?.message
    };
  }
};

export default reviewService;
