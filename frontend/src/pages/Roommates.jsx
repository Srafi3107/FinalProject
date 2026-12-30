import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { DHAKA_AREAS } from '../constants/areas';
import { roommateService } from '../services/roommateService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import RoommateCard from '../components/RoommateCard';
import './Roommates.css';

const Roommates = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  const [roommates, setRoommates] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || '');
  const [selectedGender, setSelectedGender] = useState('any');

  useEffect(() => {
    const areaParam = searchParams.get('area');
    if (areaParam !== null) {
      setSelectedArea(areaParam);
    }
  }, [searchParams]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const matchRes = await roommateService.getRoommateMatches({
        area: selectedArea || undefined,
        gender: selectedGender !== 'any' ? selectedGender : undefined
      });
      setRoommates(matchRes.matches || []);

      if (isAuthenticated) {
        const reqRes = await roommateService.getMyRequests();
        setRequests(reqRes.requests || []);
      } else {
        setRequests([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load roommate profiles.');
      setRoommates([]);
    } finally {
      setLoading(false);
    }
  }, [selectedArea, selectedGender, isAuthenticated, user?.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const requestMap = {};
  requests.forEach((r) => {
    if (r.otherUser?.id) {
      requestMap[r.otherUser.id] = r;
    }
  });

  const handleRoommateRequest = async (receiverId) => {
    if (!isAuthenticated) {
      showWarning('Please log in to send a roommate request.');
      navigate('/login');
      return;
    }
    try {
      const existing = requestMap[receiverId];
      if (existing && existing.status === 'pending' && !existing.isIncoming) {
        await roommateService.cancelRequest(existing.id);
        setRequests((prev) => prev.filter((r) => r.id !== existing.id));
        showSuccess('Roommate request cancelled.');
      } else {
        await roommateService.sendRequest(receiverId, 'Hi, I saw your profile on HomeMatch.');
        const reqRes = await roommateService.getMyRequests();
        setRequests(reqRes.requests || []);
        showSuccess('Roommate request sent!');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update roommate request.');
    }
  };

  const handleRespondRequest = async (requestId, status) => {
    try {
      await roommateService.updateRequestStatus(requestId, status);
      setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status } : r)));
      showSuccess(status === 'accepted' ? 'Roommate request accepted!' : 'Roommate request declined.');
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update request status.');
    }
  };

  const handleReset = () => {
    setSelectedArea('');
    setSelectedGender('any');
    setSearchParams({});
  };

  const incomingPending = requests.filter((r) => r.isIncoming && r.status === 'pending');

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
            {loading ? 'Loading...' : `${roommates.length} people`}
          </span>
        </div>

        {incomingPending.length > 0 && (
          <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '1.25rem', borderLeft: '4px solid #0f766e' }}>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>
              Incoming Roommate Requests ({incomingPending.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {incomingPending.map((req) => (
                <div
                  key={req.id}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  <div>
                    <strong>{req.otherUser?.name}</strong>{' '}
                    <span className="text-muted">({req.otherUser?.email})</span>
                    {req.message && <div style={{ fontSize: '0.85rem', color: '#475569' }}>"{req.message}"</div>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => handleRespondRequest(req.id, 'accepted')}>
                      Accept
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleRespondRequest(req.id, 'rejected')}>
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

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
        ) : error ? (
          <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
            <p>{error}</p>
            <button type="button" className="btn btn-outline btn-sm" onClick={loadData}>Retry</button>
          </div>
        ) : roommates.length > 0 ? (
          <div className="roommates-list-rows">
            {roommates.map((candidate) => (
              <RoommateCard
                key={candidate.id}
                roommate={candidate}
                requestState={requestMap[candidate.id] || null}
                onSendRequest={handleRoommateRequest}
                onRespondRequest={handleRespondRequest}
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
