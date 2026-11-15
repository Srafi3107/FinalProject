import React, { useState, useEffect, useMemo } from 'react';
import { DHAKA_AREAS, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import EmptyState from '../components/common/EmptyState';
import './Roommates.css';

/**
 * Roommates Component
 * AI Roommate Matching for Dhaka (Weighted Cosine Similarity & KNN)
 */
const Roommates = () => {
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedGender, setSelectedGender] = useState('any');
  const [smokingFilter, setSmokingFilter] = useState('any');
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const fetchMatches = async () => {
      setLoading(true);
      try {
        const res = await roommateService.getRoommateMatches({
          area: selectedArea,
          gender: selectedGender
        });
        if (isMounted) {
          setRoommates(res.matches || mockRoommates);
        }
      } catch (e) {
        if (isMounted) setRoommates(mockRoommates);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMatches();
    return () => { isMounted = false; };
  }, [selectedArea, selectedGender]);

  const handleRequestChange = (id, isSent) => {
    setRequestCount((prev) => (isSent ? prev + 1 : Math.max(0, prev - 1)));
    if (isSent) {
      roommateService.sendRequest(id, 'Hello, I saw your HomeMatch profile and would love to connect about flat sharing!');
    }
  };

  const filteredRoommates = useMemo(() => {
    return roommates.filter((candidate) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = candidate.name?.toLowerCase().includes(query);
        const matchesOcc = (candidate.occupation || '').toLowerCase().includes(query);
        const matchesInst = (candidate.university || candidate.institution || '').toLowerCase().includes(query);
        if (!matchesName && !matchesOcc && !matchesInst) return false;
      }

      if (selectedArea && !(candidate.preferredAreas || []).includes(selectedArea)) {
        return false;
      }

      if (selectedGender !== 'any' && candidate.gender !== selectedGender) {
        return false;
      }

      if (smokingFilter === 'non_smoker' && (candidate.habits?.smoking !== 'non_smoker' && candidate.smoking !== 'non_smoker')) {
        return false;
      }

      return true;
    });
  }, [roommates, searchQuery, selectedArea, selectedGender, smokingFilter]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedArea('');
    setSelectedGender('any');
    setSmokingFilter('any');
  };

  return (
    <div className="roommates-page">
      {/* Top Hero Banner */}
      <section className="roommates-hero">
        <div className="container roommates-hero-container">
          <div className="roommates-hero-content">
            <span className="roommates-badge">Dhaka Flatmate Matcher</span>
            <h1 className="roommates-hero-title">
              Find Compatible Roommates Across Dhaka
            </h1>
            <p className="roommates-hero-desc">
              Match lifestyle habits, study routines, and budgets with university students and bachelors in Dhaka.
            </p>
          </div>

          {/* AI Match Weights Overview */}
          <div className="weights-info-card card">
            <h3 className="weights-title">Weighted Match Factors</h3>
            <div className="weights-grid-list">
              <div className="weight-item">
                <span className="weight-dot dot-smoking"></span>
                <span>Smoking: <strong>30%</strong></span>
              </div>
              <div className="weight-item">
                <span className="weight-dot dot-cleanliness"></span>
                <span>Cleanliness: <strong>25%</strong></span>
              </div>
              <div className="weight-item">
                <span className="weight-dot dot-sleep"></span>
                <span>Sleep Hours: <strong>20%</strong></span>
              </div>
              <div className="weight-item">
                <span className="weight-dot dot-budget"></span>
                <span>Budget &amp; Area: <strong>15%</strong></span>
              </div>
              <div className="weight-item">
                <span className="weight-dot dot-cooking"></span>
                <span>Cooking &amp; Guests: <strong>10%</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & Grid Container */}
      <div className="container roommates-content-layout">
        {/* Horizontal Filters Bar */}
        <div className="roommates-filters-bar card">
          <div className="filter-item-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, university, or profession..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="roommate-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="filter-dropdowns-group">
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="filter-select-input"
            >
              <option value="">All Dhaka Areas</option>
              {DHAKA_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>

            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="filter-select-input"
            >
              <option value="any">Any Gender</option>
              <option value="male">Male Flatmates</option>
              <option value="female">Female Flatmates</option>
            </select>

            <select
              value={smokingFilter}
              onChange={(e) => setSmokingFilter(e.target.value)}
              className="filter-select-input"
            >
              <option value="any">Smoking: Any</option>
              <option value="non_smoker">Non-Smoker Only</option>
            </select>

            <button
              type="button"
              className="btn btn-outline btn-sm reset-all-btn"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Counter and Results Header */}
        <div className="roommates-meta-row">
          <h2 className="results-count-heading">
            {loading ? 'Finding Compatible Roommates...' : `${filteredRoommates.length} Compatible Roommates Found`}
          </h2>
          {requestCount > 0 && (
            <span className="badge badge-success">
              ✓ {requestCount} Connection {requestCount === 1 ? 'Request' : 'Requests'} Sent
            </span>
          )}
        </div>

        {/* Roommates Grid */}
        {loading ? (
          <div className="loading-state-wrapper">
            <div className="spinner"></div>
            <p className="text-muted">Loading compatibility matches...</p>
          </div>
        ) : filteredRoommates.length > 0 ? (
          <div className="roommates-grid">
            {filteredRoommates.map((candidate) => (
              <RoommateCard
                key={candidate.id}
                roommate={candidate}
                candidate={candidate}
                onSendRequest={handleRequestChange}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Matching Roommates Found"
            message="No flatmates currently match your exact filters. Try broadening your area or gender selection."
            actionText="Clear All Filters"
            onAction={handleResetFilters}
          />
        )}
      </div>
    </div>
  );
};

export default Roommates;
