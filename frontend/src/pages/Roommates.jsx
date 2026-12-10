import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DHAKA_AREAS, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import EmptyState from '../components/common/EmptyState';
import './Roommates.css';

const Roommates = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || '');
  const [selectedGender, setSelectedGender] = useState('any');
  const [smokingFilter, setSmokingFilter] = useState('any');
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    const areaParam = searchParams.get('area');
    if (areaParam !== null) {
      setSelectedArea(areaParam);
    }
  }, [searchParams]);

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
      roommateService.sendRequest(id, 'Hi, I saw your HomeMatch profile and would like to connect about flat sharing.');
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
    setSearchParams({});
  };

  return (
    <div className="roommates-page">
      <div className="container">
        <div className="roommates-page-top">
          <h1>Find Roommates</h1>
          <p className="text-muted">
            Students and job holders looking to share flats in Dhaka. Match score uses smoking (30%), cleanliness (25%), sleep schedule (20%), budget/area (15%), and cooking (10%).
          </p>
        </div>

        <div className="roommates-filters-bar">
          <input
            type="text"
            placeholder="Search by name, university, or job..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="roommate-search-input"
          />

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="filter-select-input"
          >
            <option value="">All Areas</option>
            {DHAKA_AREAS.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>

          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="filter-select-input"
          >
            <option value="any">Any Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            value={smokingFilter}
            onChange={(e) => setSmokingFilter(e.target.value)}
            className="filter-select-input"
          >
            <option value="any">Smoking: Any</option>
            <option value="non_smoker">Non-smoker only</option>
          </select>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleResetFilters}
          >
            Reset
          </button>
        </div>

        <div className="roommates-meta-row">
          <span className="text-muted">
            {loading ? 'Loading...' : `${filteredRoommates.length} roommates found`}
          </span>
          {requestCount > 0 && (
            <span className="badge badge-success">
              {requestCount} {requestCount === 1 ? 'request' : 'requests'} sent
            </span>
          )}
        </div>

        {loading ? (
          <div className="loading-state-wrapper">
            <div className="spinner"></div>
            <p className="text-muted">Loading roommates...</p>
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
            icon=""
            title="No roommates found"
            description="No profiles match the selected filters."
            actionText="Clear Filters"
            onAction={handleResetFilters}
          />
        )}
      </div>
    </div>
  );
};

export default Roommates;
