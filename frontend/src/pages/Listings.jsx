import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DHAKA_AREAS, mockListings } from '../data/mockData';
import listingService from '../services/listingService';
import ListingCard from '../components/ListingCard';
import './Listings.css';

const Listings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || '');
  const [maxRent, setMaxRent] = useState(60000);
  const [tenantType, setTenantType] = useState(searchParams.get('type') || 'any');

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlArea = searchParams.get('area');
    const urlQ = searchParams.get('q');
    const urlType = searchParams.get('type');
    if (urlArea !== null) setSelectedArea(urlArea);
    if (urlQ !== null) setSearchQuery(urlQ);
    if (urlType !== null) setTenantType(urlType);
  }, [searchParams]);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    const queryParams = {
      search: searchQuery || undefined,
      area: selectedArea || undefined,
      maxRent: maxRent < 60000 ? maxRent : undefined,
      tenantType: tenantType !== 'any' ? tenantType : undefined
    };

    const res = await listingService.getListings(queryParams);

    if (res.fromApi) {
      setListings(res.listings);
    } else {
      let filtered = [...mockListings];

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.area.toLowerCase().includes(q) ||
            (l.address && l.address.toLowerCase().includes(q))
        );
      }

      if (selectedArea) {
        filtered = filtered.filter((l) => l.area === selectedArea);
      }

      if (maxRent < 60000) {
        filtered = filtered.filter((l) => l.rent <= maxRent);
      }

      if (tenantType !== 'any') {
        filtered = filtered.filter((l) => l.tenantType.includes(tenantType));
      }

      setListings(filtered);
    }

    setLoading(false);
  }, [searchQuery, selectedArea, maxRent, tenantType]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedArea('');
    setMaxRent(60000);
    setTenantType('any');
    setSearchParams({});
  };

  const isFiltered = searchQuery || selectedArea || maxRent < 60000 || tenantType !== 'any';

  return (
    <div className="simple-listings-page">
      <div className="container">
        <div className="listings-top-bar">
          <h1>Houses &amp; Flats for Rent</h1>
          <span className="text-muted">
            {loading ? 'Loading...' : `${listings.length} ${listings.length === 1 ? 'listing' : 'listings'}`}
          </span>
        </div>

        <div className="listings-two-col">
          {/* Simple Left Filter Sidebar */}
          <aside className="simple-filter-col">
            <div className="filter-block">
              <label htmlFor="list-search">Search</label>
              <input
                id="list-search"
                type="text"
                placeholder="Area or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filter-block">
              <label htmlFor="list-area">Location</label>
              <select
                id="list-area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
              >
                <option value="">All Locations</option>
                {DHAKA_AREAS.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            <div className="filter-block">
              <label htmlFor="list-type">For</label>
              <select
                id="list-type"
                value={tenantType}
                onChange={(e) => setTenantType(e.target.value)}
              >
                <option value="any">Anyone</option>
                <option value="bachelor">Bachelor / Student</option>
                <option value="family">Family</option>
              </select>
            </div>

            <div className="filter-block">
              <label htmlFor="list-budget">Max Rent</label>
              <select
                id="list-budget"
                value={maxRent}
                onChange={(e) => setMaxRent(Number(e.target.value))}
              >
                <option value={60000}>Any</option>
                <option value={10000}>Under ৳ 10,000</option>
                <option value={25000}>Under ৳ 25,000</option>
                <option value={40000}>Under ৳ 40,000</option>
              </select>
            </div>

            {isFiltered && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
                onClick={handleReset}
              >
                Reset
              </button>
            )}
          </aside>

          {/* Simple Vertical List */}
          <main className="simple-list-col">
            {loading ? (
              <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
                Loading houses...
              </div>
            ) : listings.length > 0 ? (
              <div className="simple-list-rows">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="empty-list-msg">
                <p>No houses match your filters.</p>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Listings;
