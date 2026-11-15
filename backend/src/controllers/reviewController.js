const { getListingReviews, addReview: addReviewModel } = require('../models/reviewModel');

/**
 * @route   GET /api/reviews/:listingId
 * @desc    Get all reviews for a listing
 * @access  Public
 */
const getReviews = async (req, res, next) => {
  try {
    const listingId = Number(req.params.listingId);
    const reviews = await getListingReviews(listingId);

    const avgRating = reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

    res.json({
      success: true,
      count: reviews.length,
      averageRating: Number(avgRating),
      reviews
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/reviews
 * @desc    Submit a review for a property
 * @access  Private (Tenant)
 */
const postReview = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { listingId, rating, comment, pros, cons } = req.body;

    if (!listingId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'listingId, rating, and comment are required'
      });
    }

    const review = await addReviewModel({
      listingId: Number(listingId),
      userId,
      rating: Number(rating),
      comment,
      pros: pros || '',
      cons: cons || ''
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully!',
      review
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReviews,
  postReview
};
