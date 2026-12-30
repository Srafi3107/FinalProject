import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { roommateService } from '../../services/roommateService';

const RecommendedHouses = () => {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const loadRecommendations = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await roommateService.getHouseRecommendations(4);
        if (active) setHouses(res.recommendations || []);
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Could not load recommendations.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadRecommendations();
    return () => { active = false; };
  }, []);

  return (
    <div className="card dashboard-card">
      <div className="card-header-row">
        <div>
          <h2 className="card-title">Recommended Houses</h2>
          <p className="card-desc">
            Ranked using your budget, preferred areas, and required amenities.
          </p>
        </div>
        <span className="badge badge-primary">Content-Based Filtering</span>
      </div>

      {loading ? (
        <p className="text-muted" style={{ padding: '1rem 0' }}>Loading recommendations...</p>
      ) : error ? (
        <p style={{ color: '#b91c1c', padding: '1rem 0' }}>{error}</p>
      ) : houses.length === 0 ? (
        <p className="text-muted" style={{ padding: '1rem 0' }}>No available houses found yet.</p>
      ) : (
        <div className="recommended-listings-grid">
          {houses.map((house) => (
            <div key={house.id} className="recommended-house-card">
              <div className="rec-img-wrapper">
                {house.images?.[0] && (
                  <img src={house.images[0]} alt={house.title} className="rec-img" />
                )}
                <div className="rec-score-pill">
                  {house.aiScore ?? house.recommendationScore}% Match
                </div>
              </div>

              <div className="rec-body">
                <div className="rec-top-meta">
                  <span className="badge-area-sm">{house.area}</span>
                  <span className="rec-price">৳ {Number(house.rent).toLocaleString()} <small>/mo</small></span>
                </div>

                <h4 className="rec-title">
                  <Link to={`/listings/${house.id}`}>{house.title}</Link>
                </h4>

                <div className="rec-specs">
                  <span>{house.bedrooms} Bed</span>
                  <span>&bull;</span>
                  <span>{house.bathrooms} Bath</span>
                  <span>&bull;</span>
                  <span>{house.size} sqft</span>
                </div>

                {Array.isArray(house.aiReasons) && house.aiReasons.length > 0 && (
                  <div className="rec-reasons-box">
                    <span className="reasons-heading">Match Factors:</span>
                    <ul className="reasons-list">
                      {house.aiReasons.map((reason, idx) => (
                        <li key={idx} className="reason-item">{reason}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rec-action-row">
                  <Link to={`/listings/${house.id}`} className="btn btn-outline btn-sm full-width">
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendedHouses;
