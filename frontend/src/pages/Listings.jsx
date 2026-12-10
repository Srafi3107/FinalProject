import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DHAKA_AREAS, mockListings } from '../data/mockData';
import listingService from '../services/listingService';
import ListingCard from '../components/ListingCard';
import EmptyState from '../components/common/EmptyState';
import './Listings.css';

const Listings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [maxRent, setMaxRent] = useState(60000);
  const [bedrooms, setBedrooms] = useState('any');
  const [tenantType, setTenantType] = useState('any');
  const [sortBy, setSortBy] = useState('recommended');

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  });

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
      <div className="container">
        <div className="listings-page-top">
          <h1>Browse Houses &amp; Rooms</h1>
          <p className="text-muted">Rental flats, sublets, and student seats in Dhaka.</p>
        </div>

        <div className="listings-filter-card">
          <div className="filter-row-primary">
            <div className="filter-input-col">
              <label className="filter-field-label">Search</label>
              <input
                type="text"
                placeholder="Area, road, or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="filter-text-input"
              />
            </div>

            <div className="filter-input-col">
              <label className="filter-field-label">Area</label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="filter-dropdown"
              >
                <option value="">All Areas</option>
                {DHAKA_AREAS.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            <div className="filter-input-col">
              <label className="filter-field-label">Max Budget</label>
              <select
                value={maxRent}
                onChange={(e) => setMaxRent(Number(e.target.value))}
                className="filter-dropdown"
              >
                <option value={60000}>Any</option>
                <option value={10000}>Under ৳ 10,000</option>
                <option value={20000}>Under ৳ 20,000</option>
                <option value={35000}>Under ৳ 35,000</option>
                <option value={50000}>Under ৳ 50,000</option>
              </select>
            </div>

            <div className="filter-input-col">
              <label className="filter-field-label">Bedrooms</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="filter-dropdown"
              >
                <option value="any">Any</option>
                <option value="1">1 Bed</option>
                <option value="2">2 Beds</option>
                <option value="3">3+ Beds</option>
              </select>
            </div>

            <div className="filter-input-col">
              <label className="filter-field-label">Tenant</label>
              <select
                value={tenantType}
                onChange={(e) => setTenantType(e.target.value)}
                className="filter-dropdown"
              >
                <option value="any">Any</option>
                <option value="bachelor">Bachelor / Student</option>
                <option value="family">Family</option>
              </select>
            </div>
          </div>

          <div className="filter-row-secondary">
            <div className="filter-sort-wrapper">
              <label className="sort-label">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-dropdown"
              >
                <option value="recommended">Default</option>
                <option value="price-low">Rent: Low to High</option>
                <option value="price-high">Rent: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {isFiltered && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleResetFilters}
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="listings-counter-row">
          <span>
            {listings.length} {listings.length === 1 ? 'listing' : 'listings'} found
          </span>
        </div>

        {loading ? (
          <div className="listings-loading-box">
            <div className="spinner"></div>
            <p>Loading listings...</p>
          </div>
        ) : listings.length > 0 ? (
          <div className="normal-listings-grid">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon=""
            title="No listings found"
            description="Try changing your filters or clearing the search."
            actionText="Reset Filters"
            onAction={handleResetFilters}
          />
        )}

        {pagination.totalPages > 1 && (
          <div className="listings-pagination">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={pagination.page <= 1}
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
            >
              Previous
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
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
