import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import { reviewService } from '../services/reviewService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './ReviewsList.css';

const ReviewsList = ({ listingId }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showWarning, showError } = useToast();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newPros, setNewPros] = useState('');
  const [newCons, setNewCons] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      setLoading(true);
      try {
        const res = await reviewService.getReviews(listingId);
        if (active) setReviews(res.reviews || []);
      } catch {
        if (active) setReviews([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadReviews();
    return () => { active = false; };
  }, [listingId]);

  const handleToggleForm = () => {
    if (!isAuthenticated) {
      showWarning('Please log in to write a review.');
      navigate('/login');
      return;
    }
    setShowAddForm((prev) => !prev);
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      showWarning('Please enter your review feedback.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await reviewService.addReview({
        listingId,
        rating: newRating,
        comment: newComment.trim(),
        pros: newPros.trim(),
        cons: newCons.trim()
      });
      if (res.success && res.review) {
        setReviews((prev) => [res.review, ...prev]);
        setShowAddForm(false);
        setNewComment('');
        setNewPros('');
        setNewCons('');
        setNewRating(5);
        showSuccess('Review submitted!');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '0.0';

  return (
    <div className="reviews-section card">
      <div className="reviews-header-row">
        <div>
          <h2 className="section-heading">Tenant Ratings &amp; Reviews</h2>
          <div className="reviews-meta-tag">
            <StarRating rating={Number(avgRating)} size="md" />
            <span className="avg-num">{avgRating} out of 5</span>
            <span className="total-reviews">
              ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
            </span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm write-review-toggle-btn"
          onClick={handleToggleForm}
        >
          {showAddForm ? 'Cancel' : 'Write a Review'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddReview} className="add-review-form">
          <h3 className="form-subheading">Share Your Experience</h3>

          <div className="form-rating-selector">
            <label className="input-label">Your Rating:</label>
            <StarRating
              rating={newRating}
              interactive={true}
              size="lg"
              onChange={(val) => setNewRating(val)}
              showValue={true}
            />
          </div>

          <div className="review-inputs-grid">
            <div className="form-group full-width">
              <label className="input-label">Review:</label>
              <textarea
                rows="3"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Describe water availability, gas supply, landlord cooperation, and neighborhood safety..."
                required
                className="review-input review-textarea"
              />
            </div>

            <div className="form-group">
              <label className="input-label">Pros (Optional):</label>
              <input
                type="text"
                value={newPros}
                onChange={(e) => setNewPros(e.target.value)}
                placeholder="e.g. Near metro, good gas pressure"
                className="review-input"
              />
            </div>

            <div className="form-group">
              <label className="input-label">Cons (Optional):</label>
              <input
                type="text"
                value={newCons}
                onChange={(e) => setNewCons(e.target.value)}
                placeholder="e.g. Gate closes early"
                className="review-input"
              />
            </div>
          </div>

          <div className="form-actions-right">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Posting...' : 'Post Review'}
            </button>
          </div>
        </form>
      )}

      <div className="reviews-feed">
        {loading ? (
          <p className="text-muted">Loading reviews...</p>
        ) : reviews.length > 0 ? (
          reviews.map((r) => (
            <div key={r.id} className="review-card-item">
              <div className="review-top-row">
                <div className="reviewer-info">
                  <span className="reviewer-avatar">
                    {r.userName ? r.userName.charAt(0).toUpperCase() : 'U'}
                  </span>
                  <div>
                    <h4 className="reviewer-name">{r.userName}</h4>
                    <span className="reviewer-role">{r.userRole} &bull; {r.date}</span>
                  </div>
                </div>
                <StarRating rating={r.rating} size="sm" />
              </div>

              <p className="review-comment-text">{r.comment}</p>

              {(r.pros || r.cons) && (
                <div className="review-pros-cons">
                  {r.pros && (
                    <div className="pro-pill">
                      <span className="pro-icon">Pros:</span> {r.pros}
                    </div>
                  )}
                  {r.cons && (
                    <div className="con-pill">
                      <span className="con-icon">Cons:</span> {r.cons}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-reviews-box">
            <p>No tenant reviews yet for this listing.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsList;
