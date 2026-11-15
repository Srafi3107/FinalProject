import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import './ListingCard.css';

/**
 * ListingCard Component
 * Simple, standard property card for Dhaka housing
 */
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
      {/* Property Photo */}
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
            <span>🏠 {area}</span>
          </div>
        )}

        {/* Simple Favorite Button */}
        <button
          type="button"
          className={`card-fav-btn ${isFav ? 'is-active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(id, title);
          }}
          title={isFav ? 'Remove from saved' : 'Save listing'}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Card Details */}
      <div className="card-content">
        {/* Rent Price */}
        <div className="card-rent-row">
          <span className="card-rent-amount">৳ {rent?.toLocaleString()}</span>
          <span className="card-rent-period">/ month</span>
        </div>

        {/* Title */}
        <h3 className="card-property-title">
          <Link to={`/listings/${id}`} title={title}>
            {title}
          </Link>
        </h3>

        {/* Location */}
        <p className="card-location-text">
          📍 {address || `${area}, Dhaka`}
        </p>

        {/* Key Specs */}
        <div className="card-specs-row">
          <span>🛏️ {bedrooms} {bedrooms === 1 ? 'Bed' : 'Beds'}</span>
          <span>&bull;</span>
          <span>🚿 {bathrooms} {bathrooms === 1 ? 'Bath' : 'Baths'}</span>
          {size && (
            <>
              <span>&bull;</span>
              <span>📐 {size} sqft</span>
            </>
          )}
        </div>

        {/* Simple Tags */}
        <div className="card-tags-row">
          <span className="simple-tag tag-type">
            {isBachelor ? 'Bachelor Friendly' : 'Family Flat'}
          </span>
          {furnished && furnished !== 'Unfurnished' && (
            <span className="simple-tag">{furnished}</span>
          )}
          {hasWifi && <span className="simple-tag">WiFi</span>}
          {hasLift && <span className="simple-tag">Lift</span>}
          {hasGas && <span className="simple-tag">Gas</span>}
        </div>

        {/* Action Link */}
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
