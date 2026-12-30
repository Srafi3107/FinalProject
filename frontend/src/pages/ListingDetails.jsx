import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import listingService from '../services/listingService';
import ListingCard from '../components/ListingCard';
import VisitModal from '../components/VisitModal';
import RentSplitCalculator from '../components/RentSplitCalculator';
import ReviewsList from '../components/ReviewsList';
import StarRating from '../components/StarRating';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './ListingDetails.css';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [modalRequestType, setModalRequestType] = useState('visit');
  const [showCalculator, setShowCalculator] = useState(false);

  const [listing, setListing] = useState(null);
  const [similarListings, setSimilarListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showWarning } = useToast();

  useEffect(() => {
    let isMounted = true;
    const fetchListing = async () => {
      setLoading(true);
      setActiveImageIndex(0);
      try {
        const res = await listingService.getListingById(id);
        if (!isMounted) return;
        const found = res.listing;
        setListing(found);

        if (found) {
          try {
            const simRes = await listingService.getListings({ area: found.area, limit: 4 });
            if (isMounted) {
              setSimilarListings(
                (simRes.listings || []).filter((item) => item.id !== Number(id)).slice(0, 2)
              );
            }
          } catch {
            if (isMounted) setSimilarListings([]);
          }
        }
      } catch {
        if (isMounted) setListing(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchListing();
    return () => { isMounted = false; };
  }, [id]);

  const handleOpenRequestModal = (type) => {
    if (!isAuthenticated) {
      showWarning('Please log in to send a visit or rent request.');
      navigate('/login');
      return;
    }
    setModalRequestType(type);
    setIsVisitModalOpen(true);
  };

  const isSaved = listing ? isFavorite(listing.id) : false;

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
        <p className="text-muted">Loading property details...</p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <div className="card text-center" style={{ maxWidth: '540px', margin: '0 auto', padding: '2rem' }}>
          <h2>Listing Not Found</h2>
          <p className="text-muted" style={{ margin: '0.75rem 0 1.25rem' }}>
            Could not find listing #{id}. It may have been removed or rented.
          </p>
          <Link to="/listings" className="btn btn-primary">
            Back to Houses
          </Link>
        </div>
      </div>
    );
  }

  const {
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
    hasGenerator,
    tenantType = [],
    genderAllowed,
    description,
    owner,
    rating,
    reviewsCount,
    depositMonths,
    serviceCharge,
    images = []
  } = listing;

  return (
    <div className="listing-details-page">
      <div className="container">
        <nav className="breadcrumbs-nav" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/listings">Houses</Link>
          <span>/</span>
          <Link to={`/listings?area=${encodeURIComponent(area)}`}>{area}</Link>
          <span>/</span>
          <span className="current-crumb">{title}</span>
        </nav>

        <div className="details-container">
          <main className="details-main-column">
            <div className="details-header">
              <div className="details-meta-tags">
                <span className="badge badge-primary">{area}</span>
                <span className="badge">{furnished}</span>
                {owner?.isVerified && (
                  <span className="badge badge-success">Verified Owner</span>
                )}
              </div>
              <h1 className="details-title">{title}</h1>
              <p className="details-address">{address}</p>
            </div>

            {images.length > 0 && (
              <div className="details-gallery">
                <div className="main-photo-wrapper">
                  <img
                    src={images[activeImageIndex] || images[0]}
                    alt={title}
                    className="main-photo"
                  />
                </div>

                {images.length > 1 && (
                  <div className="thumbnail-row">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`thumb-btn ${idx === activeImageIndex ? 'active' : ''}`}
                        onClick={() => setActiveImageIndex(idx)}
                      >
                        <img src={img} alt={`Photo ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="details-specs-card card">
              <div className="spec-cell">
                <span className="spec-lbl">Bedrooms</span>
                <strong className="spec-val">{bedrooms}</strong>
              </div>
              <div className="spec-cell">
                <span className="spec-lbl">Bathrooms</span>
                <strong className="spec-val">{bathrooms}</strong>
              </div>
              <div className="spec-cell">
                <span className="spec-lbl">Size</span>
                <strong className="spec-val">{size} sqft</strong>
              </div>
              <div className="spec-cell">
                <span className="spec-lbl">Lift</span>
                <strong className="spec-val">{hasLift ? 'Yes' : 'No'}</strong>
              </div>
            </div>

            <section className="details-section card">
              <h2 className="section-heading">Description</h2>
              <p className="details-desc-text">{description || 'No additional description provided.'}</p>
            </section>

            <section className="details-section card">
              <h2 className="section-heading">Facilities</h2>
              <div className="amenities-grid">
                <div className={`amenity-feature ${hasWifi ? 'enabled' : 'disabled'}`}>
                  <span>{hasWifi ? 'Yes' : 'No'} — WiFi Internet</span>
                </div>
                <div className={`amenity-feature ${hasGas ? 'enabled' : 'disabled'}`}>
                  <span>{hasGas ? 'Yes' : 'No'} — Gas Supply</span>
                </div>
                <div className={`amenity-feature ${hasLift ? 'enabled' : 'disabled'}`}>
                  <span>{hasLift ? 'Yes' : 'No'} — Elevator / Lift</span>
                </div>
                <div className={`amenity-feature ${hasGenerator ? 'enabled' : 'disabled'}`}>
                  <span>{hasGenerator ? 'Yes' : 'No'} — Generator Backup</span>
                </div>
                <div className="amenity-feature enabled">
                  <span>Yes — 24/7 Water Supply</span>
                </div>
                <div className="amenity-feature enabled">
                  <span>Yes — Guard / CCTV Security</span>
                </div>
              </div>
            </section>

            <section className="details-section card">
              <h2 className="section-heading">Rules &amp; Terms</h2>
              <div className="rules-grid">
                <div className="rule-item">
                  <span className="rule-label">Allowed Tenants</span>
                  <span className="rule-value">
                    {tenantType.map((t) => t.replace('_', ' ')).join(', ')}
                  </span>
                </div>
                <div className="rule-item">
                  <span className="rule-label">Gender</span>
                  <span className="rule-value">
                    {genderAllowed === 'any' ? 'Any (Male / Female / Family)' : `${genderAllowed} only`}
                  </span>
                </div>
                <div className="rule-item">
                  <span className="rule-label">Security Deposit</span>
                  <span className="rule-value">{depositMonths} month(s) advance</span>
                </div>
                <div className="rule-item">
                  <span className="rule-label">Service Charge</span>
                  <span className="rule-value">৳ {Number(serviceCharge || 0).toLocaleString()} / month</span>
                </div>
              </div>
            </section>

            <div className="calculator-toggle-banner card">
              <div>
                <h3 className="banner-title">Rent Split Calculator</h3>
                <p className="banner-text">
                  Divide monthly rent, gas, electricity, WiFi, and maid costs between roommates.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setShowCalculator(!showCalculator)}
              >
                {showCalculator ? 'Hide Calculator' : 'Open Calculator'}
              </button>
            </div>

            {showCalculator && (
              <RentSplitCalculator
                defaultRent={rent}
                defaultService={serviceCharge}
              />
            )}

            <ReviewsList listingId={listing.id} />
          </main>

          <aside className="details-sidebar-column">
            <div className="pricing-action-card card">
              <div className="sidebar-rent-row">
                <div className="sidebar-rent">
                  ৳ {Number(rent).toLocaleString()} <span className="period">/ month</span>
                </div>
                {rating !== null && reviewsCount > 0 && (
                  <div className="sidebar-rating">
                    <StarRating rating={rating} size="sm" />
                    <span className="reviews-sub">({reviewsCount} reviews)</span>
                  </div>
                )}
              </div>

              <div className="sidebar-meta-list">
                <div className="meta-line">
                  <span>Monthly Rent</span>
                  <strong>৳ {Number(rent).toLocaleString()}</strong>
                </div>
                <div className="meta-line">
                  <span>Service Charge</span>
                  <strong>৳ {Number(serviceCharge || 0).toLocaleString()}</strong>
                </div>
                <div className="meta-line">
                  <span>Advance Deposit</span>
                  <strong>৳ {(Number(rent) * Number(depositMonths || 1)).toLocaleString()}</strong>
                </div>
              </div>

              <div className="sidebar-buttons">
                <button
                  type="button"
                  className="btn btn-primary full-width"
                  onClick={() => handleOpenRequestModal('visit')}
                >
                  Schedule Visit
                </button>

                <button
                  type="button"
                  className="btn btn-secondary full-width"
                  onClick={() => handleOpenRequestModal('rent')}
                >
                  Send Rent Request
                </button>

                <button
                  type="button"
                  className={`btn btn-outline full-width save-btn ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleFavorite(listing.id, title)}
                >
                  {isSaved ? 'Saved' : 'Save Property'}
                </button>
              </div>

              <div className="owner-profile-box">
                <div className="owner-info">
                  <span className="owner-name">{owner?.name || 'Owner'}</span>
                  <span className="owner-role">
                    Property Owner {owner?.isVerified ? '· Verified' : ''}
                  </span>
                </div>
              </div>
              {owner?.phone && (
                <div className="owner-contact-row">
                  <span>Phone:</span>
                  <a href={`tel:${owner.phone}`} className="owner-phone-link">
                    {owner.phone}
                  </a>
                </div>
              )}
            </div>
          </aside>
        </div>

        {similarListings.length > 0 && (
          <section className="similar-listings-section">
            <div className="similar-header">
              <h2>More Houses in {area}</h2>
              <Link to={`/listings?area=${encodeURIComponent(area)}`}>
                View all in {area}
              </Link>
            </div>
            <div className="similar-grid">
              {similarListings.map((sim) => (
                <ListingCard key={sim.id} listing={sim} />
              ))}
            </div>
          </section>
        )}
      </div>

      <VisitModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
        listing={listing}
        initialType={modalRequestType}
        onScheduled={(details) => {
          if (details.type === 'rent') {
            showSuccess(`Rent request sent for ৳ ${Number(details.offerRent || listing.rent).toLocaleString()}/mo.`);
          } else {
            showSuccess(`Visit booked for ${details.targetDate} (${details.preferredSlot}).`);
          }
        }}
      />
    </div>
  );
};

export default ListingDetails;
