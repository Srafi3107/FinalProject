import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { favoriteService } from '../services/favoriteService';
import ListingCard from '../components/ListingCard';
import './Favorites.css';

const Favorites = () => {
  const { favoriteIds, clearAllFavorites } = useFavorites();
  const { isAuthenticated, user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterArea, setFilterArea] = useState('all');

  useEffect(() => {
    let isMounted = true;
    const loadSaved = async () => {
      if (!isAuthenticated) {
        if (isMounted) {
          setListings([]);
          setLoading(false);
        }
        return;
      }
      setLoading(true);
      try {
        const { favorites } = await favoriteService.getFavorites();
        if (isMounted) {
          setListings(favorites || []);
        }
      } catch {
        if (isMounted) setListings([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadSaved();
    return () => { isMounted = false; };
  }, [isAuthenticated, user?.id, favoriteIds.length]);

  const savedListings = listings.filter((item) => favoriteIds.includes(Number(item.id)));
  const displayedListings = savedListings.filter((item) => {
    if (filterArea === 'all') return true;
    return item.area === filterArea;
  });
  const savedAreas = Array.from(new Set(savedListings.map((item) => item.area)));

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="favorites-page-top">
          <h1>Saved Houses</h1>
          <p className="text-muted">Properties you saved for comparison.</p>
        </div>

        {!isAuthenticated ? (
          <div className="card text-center" style={{ padding: '2.5rem 1.5rem' }}>
            <h2>Log in to view saved properties</h2>
            <p className="text-muted" style={{ margin: '0.5rem 0 1.25rem' }}>
              Your saved houses are linked to your account.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <Link to="/login" className="btn btn-primary">Login</Link>
              <Link to="/listings" className="btn btn-outline">Browse Houses</Link>
            </div>
          </div>
        ) : loading ? (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
            <p className="text-muted">Loading saved houses...</p>
          </div>
        ) : savedListings.length > 0 ? (
          <>
            <div className="favorites-controls-bar card">
              <div className="controls-left">
                <span>
                  {savedListings.length} saved {savedListings.length === 1 ? 'property' : 'properties'}
                </span>

                {savedAreas.length > 1 && (
                  <div className="area-select-box">
                    <label className="filter-label">Area:</label>
                    <select
                      value={filterArea}
                      onChange={(e) => setFilterArea(e.target.value)}
                      className="area-select"
                    >
                      <option value="all">All ({savedListings.length})</option>
                      {savedAreas.map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={clearAllFavorites}
              >
                Clear All
              </button>
            </div>

            <div className="favorites-grid">
              {displayedListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </>
        ) : (
          <div className="card text-center" style={{ padding: '2.5rem 1.5rem' }}>
            <h2>No saved properties yet</h2>
            <p className="text-muted" style={{ margin: '0.5rem 0 1.25rem' }}>
              Click Save on any listing to keep it in this list.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/listings" className="btn btn-primary">
                Browse Houses
              </Link>
              <Link to="/roommates" className="btn btn-outline">
                Find Roommates
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
