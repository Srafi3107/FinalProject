import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DHAKA_AREAS } from '../constants/areas';
import listingService from '../services/listingService';
import { roommateService } from '../services/roommateService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import RoommateCard from '../components/RoommateCard';
import ListingCard from '../components/ListingCard';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [listings, setListings] = useState([]);
  const [totalListings, setTotalListings] = useState(0);
  const [roommates, setRoommates] = useState([]);
  const [requestMap, setRequestMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const [listingsRes, roommatesRes] = await Promise.all([
          listingService.getListings({ limit: 4 }),
          roommateService.getRoommateMatches({ limit: 3 })
        ]);
        if (active) {
          setListings(listingsRes.listings || []);
          setTotalListings(listingsRes.pagination?.total ?? (listingsRes.listings?.length || 0));
          setRoommates(roommatesRes.matches || []);
        }
      } catch (err) {
        console.error('Failed to load home data:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => {
    if (!isAuthenticated) {
      setRequestMap({});
      return;
    }
    let active = true;
    roommateService.getMyRequests()
      .then((res) => {
        if (!active) return;
        const map = {};
        (res.requests || []).forEach((r) => {
          if (r.otherUser?.id) map[r.otherUser.id] = r;
        });
        setRequestMap(map);
      })
      .catch(() => {});
    return () => { active = false; };
  }, [isAuthenticated, user?.id]);

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (selectedArea) queryParams.append('area', selectedArea);
    if (searchQuery.trim()) queryParams.append('q', searchQuery.trim());
    const qs = queryParams.toString();
    navigate(`/listings${qs ? `?${qs}` : ''}`);
  };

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
        setRequestMap((prev) => {
          const next = { ...prev };
          delete next[receiverId];
          return next;
        });
        showSuccess('Roommate request cancelled.');
      } else {
        const res = await roommateService.sendRequest(receiverId, 'Hi, I saw your profile on HomeMatch.');
        setRequestMap((prev) => ({
          ...prev,
          [receiverId]: {
            id: res.request?.id,
            status: 'pending',
            isIncoming: false,
            otherUser: { id: receiverId }
          }
        }));
        showSuccess('Roommate request sent!');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update roommate request.');
    }
  };

  return (
    <div className="home-page">
      <div className="home-simple-top">
        <div className="container">
          <h1>House Rent &amp; Roommates in Bangladesh</h1>
          <form onSubmit={handleSearch} className="home-inline-search">
            <input
              type="text"
              placeholder="Search area or flat (e.g. Mirpur, bachelor, 2 bed)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
            >
              <option value="">All Locations</option>
              {DHAKA_AREAS.map((area) => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </div>

      <div className="container">
        <section className="home-list-block">
          <div className="home-block-header">
            <h2>Recent Houses &amp; Flats</h2>
            <Link to="/listings">View all ({totalListings})</Link>
          </div>
          {loading ? (
            <div className="text-muted" style={{ padding: '1rem 0' }}>Loading houses...</div>
          ) : listings.length > 0 ? (
            <div className="simple-list-wrapper">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="text-muted" style={{ padding: '1rem 0' }}>No houses listed yet.</div>
          )}
        </section>

        <section className="home-list-block">
          <div className="home-block-header">
            <h2>Roommates</h2>
            <Link to="/roommates">View all</Link>
          </div>
          {loading ? (
            <div className="text-muted" style={{ padding: '1rem 0' }}>Loading roommates...</div>
          ) : roommates.length > 0 ? (
            <div className="simple-list-wrapper">
              {roommates.map((roommate) => (
                <RoommateCard
                  key={roommate.id}
                  roommate={roommate}
                  requestState={requestMap[roommate.id] || null}
                  onSendRequest={handleRoommateRequest}
                />
              ))}
            </div>
          ) : (
            <div className="text-muted" style={{ padding: '1rem 0' }}>No roommate profiles found yet.</div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
