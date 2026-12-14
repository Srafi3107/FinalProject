import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DHAKA_AREAS, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import './Roommates.css';

const Roommates = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || '');
  const [selectedGender, setSelectedGender] = useState('any');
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
      roommateService.sendRequest(id, 'Hi, I saw your profile on HomeMatch.');
    }
  };

  const filteredRoommates = useMemo(() => {
    return roommates.filter((candidate) => {
      if (selectedArea && !(candidate.preferredAreas || []).includes(selectedArea)) {
        return false;
      }
      if (selectedGender !== 'any' && candidate.gender !== selectedGender) {
        return false;
      }
      return true;
    });
  }, [roommates, selectedArea, selectedGender]);

  const handleReset = () => {
    setSelectedArea('');
    setSelectedGender('any');
    setSearchParams({});
  };

  return (
    <div className="roommates-page">
      <div className="container">
        <div className="roommates-top-bar">
          <div>
            <h1>Find Roommates</h1>
            <p className="text-muted">
              Matched by smoking, cleanliness, sleep schedule, and budget.
            </p>
          </div>
          <span className="text-muted">
            {loading ? 'Loading...' : `${filteredRoommates.length} people`}
            {requestCount > 0 ? ` · ${requestCount} sent` : ''}
          </span>
        </div>

        <div className="roommates-simple-filters">
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option value="">All Locations</option>
            {DHAKA_AREAS.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>

          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
          >
            <option value="any">Any Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {(selectedArea || selectedGender !== 'any') && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleReset}
            >
              Reset
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
            Loading roommates...
          </div>
        ) : filteredRoommates.length > 0 ? (
          <div className="roommates-list-rows">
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
          <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
            <p>No roommates found for this filter.</p>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Roommates;
