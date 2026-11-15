import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DHAKA_AREAS, mockListings } from '../data/mockData';
import listingService from '../services/listingService';
import ListingCard from '../components/ListingCard';
import EmptyState from '../components/common/EmptyState';
import './Listings.css';

/**
 * Listings Page Component
 * Normal, clean, student-built property browsing page
 */
const Listings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [maxRent, setMaxRent] = useState(60000);
  const [bedrooms, setBedrooms] = useState('any');
  const [tenantType, setTenantType] = useState('any');
  const [sortBy, setSortBy] = useState('recommended');

  // Listings data & state
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  });

  // Sync initial filters from URL query parameters (e.g. from Home search)
  useEffect(() => {
    const urlArea = searchParams.get('area') || '';
    const urlType = searchParams.get('type') || 'any';
    const urlBudget = searchParams.get('budget') || 'any';

    if (urlArea) setSelectedArea(urlArea);
    if (urlType !== 'any') setTenantType(urlType);

    if (urlBudget === 'under10k') setMaxRent(10000);
    else if (urlBudget === '10k-20k') setMaxRent(20000);
    else if (urlBudget === '20k-35k') setMaxRent(35000);
  }, [searchParams]);

  // Fetch or filter listings
  const fetchListings = useCallback(async () => {
    setLoading(true);
    const queryParams = {
      search: searchQuery || undefined,
      area: selectedArea || undefined,
      maxRent: maxRent < 60000 ? maxRent : undefined,
      bedrooms: bedrooms !== 'any' ? bedrooms : undefined,
      tenantType: tenantType !== 'any' ? tenantType : undefined,
      sortBy,
      page: pagination.page,
      limit: pagination.limit
    };

    const res = await listingService.getListings(queryParams);

    if (res.fromApi) {
      setListings(res.listings);
      if (res.pagination) {
        setPagination(res.pagination);
      }
    } else {
      // Client-side fallback with mockListings
      let filtered = [...mockListings];

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(
          l => l.title.toLowerCase().includes(q) ||
               l.area.toLowerCase().includes(q) ||
               (l.address && l.address.toLowerCase().includes(q))
        );
      }

      if (selectedArea) {
        filtered = filtered.filter(l => l.area === selectedArea);
      }

      if (maxRent < 60000) {
        filtered = filtered.filter(l => l.rent <= maxRent);
      }

      if (bedrooms !== 'any') {
        const beds = parseInt(bedrooms, 10);
        filtered = filtered.filter(l => beds >= 3 ? l.bedrooms >= 3 : l.bedrooms === beds);
      }

      if (tenantType !== 'any') {
        filtered = filtered.filter(l => l.tenantType.includes(tenantType));
      }

      // Sorting
      if (sortBy === 'price-low') {
        filtered.sort((a, b) => a.rent - b.rent);
      } else if (sortBy === 'price-high') {
        filtered.sort((a, b) => b.rent - a.rent);
      } else if (sortBy === 'rating') {
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }

      setListings(filtered);
      setPagination({
        page: 1,
        limit: 12,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / 12) || 1
      });
    }

    setLoading(false);
  }, [searchQuery, selectedArea, maxRent, bedrooms, tenantType, sortBy, pagination.page, pagination.limit]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedArea('');
    setMaxRent(60000);
    setBedrooms('any');
    setTenantType('any');
    setSortBy('recommended');
    setSearchParams({});
  };

  const isFiltered = searchQuery || selectedArea || maxRent < 60000 || bedrooms !== 'any' || tenantType !== 'any';

  return (
    <div className="normal-listings-page">
      {/* Page Header */}
      <div className="listings-header-section">
        <div className="container">
          <span className="listings-tag">Dhaka Housing Directory</span>
          <h1 className="listings-page-title">Browse Homes, Sublets &amp; Rooms</h1>
          <p className="listings-page-desc">
            Find verified rental flats, bachelor sublets, and student rooms across Dhaka.
          </p>
        </div>
      </div>

      <div className="container listings-main-container">
        {/* Simple Horizontal Filter Bar */}
        <div className="listings-filter-card">
          <div className="filter-row-primary">
            {/* Search Input */}
            <div className="filter-input-col search-col">
              <label className="filter-field-label">Search Keywords</label>
              <div className="search-box-inner">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Area, road, or apartment title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="filter-text-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Area Dropdown */}
            <div className="filter-input-col">
              <label className="filter-field-label">Dhaka Area</label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="filter-dropdown"
              >
                <option value="">All Neighborhoods</option>
                {DHAKA_AREAS.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            {/* Max Budget */}
            <div className="filter-input-col">
              <label className="filter-field-label">Max Budget</label>
              <select
                value={maxRent}
                onChange={(e) => setMaxRent(Number(e.target.value))}
                className="filter-dropdown"
              >
                <option value={60000}>Any Budget</option>
                <option value={10000}>Under ৳ 10,000</option>
                <option value={20000}>Under ৳ 20,000</option>
                <option value={35000}>Under ৳ 35,000</option>
                <option value={50000}>Under ৳ 50,000</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div className="filter-input-col">
              <label className="filter-field-label">Bedrooms</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="filter-dropdown"
              >
                <option value="any">Any Bedrooms</option>
                <option value="1">1 Bed (Sublet / Seat)</option>
                <option value="2">2 Beds</option>
                <option value="3">3+ Beds (Full Flat)</option>
              </select>
            </div>

            {/* Tenant Type */}
            <div className="filter-input-col">
              <label className="filter-field-label">Tenant Type</label>
              <select
                value={tenantType}
                onChange={(e) => setTenantType(e.target.value)}
                className="filter-dropdown"
              >
                <option value="any">Any Accommodation</option>
                <option value="bachelor">Bachelor / Student</option>
                <option value="family">Family</option>
              </select>
            </div>
          </div>

          {/* Secondary Controls: Sort & Reset */}
          <div className="filter-row-secondary">
            <div className="filter-sort-wrapper">
              <label className="sort-label">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-dropdown"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Rent: Low to High</option>
                <option value="price-high">Rent: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {isFiltered && (
              <button
                type="button"
                className="btn btn-outline btn-sm reset-filter-btn"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="listings-counter-row">
          <span className="listings-count-text">
            Showing <strong>{listings.length}</strong> available {listings.length === 1 ? 'home' : 'homes'} in Dhaka
          </span>
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div className="listings-loading-box">
            <div className="spinner"></div>
            <p>Loading available flats...</p>
          </div>
        ) : listings.length > 0 ? (
          <div className="normal-listings-grid">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Matching Listings Found"
            message="No apartments match your selected filters. Try changing your budget or clearing area filters."
            actionText="Reset All Filters"
            onAction={handleResetFilters}
          />
        )}

        {/* Simple Pagination */}
        {pagination.totalPages > 1 && (
          <div className="listings-pagination">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={pagination.page <= 1}
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
            >
              &larr; Previous
            </button>
            <span className="pagination-info">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
            >
              Next &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
