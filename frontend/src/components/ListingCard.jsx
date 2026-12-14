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
    tenantType = [],
    images = []
  } = listing;

  const isFav = isFavorite(id);
  const displayImage = images && images.length > 0 && !imageError ? images[0] : null;
  const isBachelor = tenantType.includes('bachelor') || tenantType.includes('student');

  return (
    <div className="listing-row-item">
      <Link to={`/listings/${id}`} className="listing-row-thumb">
        {displayImage ? (
          <img
            src={displayImage}
            alt={title}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <span className="thumb-placeholder">{area}</span>
        )}
      </Link>

      <div className="listing-row-main">
        <h3 className="listing-row-title">
          <Link to={`/listings/${id}`}>{title}</Link>
        </h3>
        <div className="listing-row-loc">{address || area}</div>
        <div className="listing-row-specs">
          {bedrooms} Bed &middot; {bathrooms} Bath{size ? ` · ${size} sqft` : ''} &middot; {isBachelor ? 'Bachelor / Student' : 'Family'}
        </div>
      </div>

      <div className="listing-row-right">
        <div className="listing-row-price">৳ {rent?.toLocaleString()}/mo</div>
        <div className="listing-row-actions">
          <button
            type="button"
            className={`row-save-link ${isFav ? 'saved' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(id, title);
            }}
          >
            {isFav ? 'Saved' : 'Save'}
          </button>
          <Link to={`/listings/${id}`} className="row-details-link">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
