import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import './ListingCard.css';

const ListingCard = ({ listing }) => {
  const [imageError, setImageError] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!listing) return null;

  const {
    id,
    title,
    area,
    address,
    rent,
    bedrooms,
    bathrooms,
    size,
    furnished,
    hasWifi,
    hasGas,
    hasLift,
    tenantType = [],
    images = []
  } = listing;

  const isFav = isFavorite(id);
  const displayImage = images && images.length > 0 && !imageError ? images[0] : null;
  const isBachelor = tenantType.includes('bachelor') || tenantType.includes('student');

  return (
    <div className="simple-listing-card">
      <div className="card-image-wrapper">
        {displayImage ? (
          <img
            src={displayImage}
            alt={title}
            className="card-photo"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="card-photo-fallback">
            <span>{area}</span>
          </div>
        )}
      </div>

      <div className="card-content">
        <div className="card-rent-row">
          <span className="card-rent-amount">৳ {rent?.toLocaleString()} <small>/mo</small></span>
          <button
            type="button"
            className={`card-save-text-btn ${isFav ? 'is-saved' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(id, title);
            }}
          >
            {isFav ? 'Saved' : 'Save'}
          </button>
        </div>

        <h3 className="card-property-title">
          <Link to={`/listings/${id}`} title={title}>
            {title}
          </Link>
        </h3>

        <p className="card-location-text">
          {address || `${area}, Dhaka`}
        </p>

        <div className="card-specs-row">
          {bedrooms} Bed &middot; {bathrooms} Bath{size ? ` · ${size} sqft` : ''}
        </div>

        <div className="card-tags-row">
          <span className="simple-tag">
            {isBachelor ? 'Bachelor / Student' : 'Family'}
          </span>
          {furnished && furnished !== 'Unfurnished' && (
            <span className="simple-tag">{furnished}</span>
          )}
          {hasWifi && <span className="simple-tag">WiFi</span>}
          {hasLift && <span className="simple-tag">Lift</span>}
          {hasGas && <span className="simple-tag">Gas</span>}
        </div>

        <div className="card-action-bar">
          <Link to={`/listings/${id}`} className="btn btn-outline btn-sm card-view-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
