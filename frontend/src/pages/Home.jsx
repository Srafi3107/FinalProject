import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DHAKA_AREAS, mockListings, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import ListingCard from '../components/ListingCard';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  const recentListings = mockListings.slice(0, 4);
  const recentRoommates = mockRoommates.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (selectedArea) queryParams.append('area', selectedArea);
    if (searchQuery.trim()) queryParams.append('q', searchQuery.trim());
    const qs = queryParams.toString();
    navigate(`/listings${qs ? `?${qs}` : ''}`);
  };

  const handleRoommateRequest = (id, isSent) => {
    if (isSent) {
      roommateService.sendRequest(id, 'Hi, I saw your profile on HomeMatch.');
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
            <Link to="/listings">View all ({mockListings.length})</Link>
          </div>
          <div className="simple-list-wrapper">
            {recentListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="home-list-block">
          <div className="home-block-header">
            <h2>Roommates</h2>
            <Link to="/roommates">View all ({mockRoommates.length})</Link>
          </div>
          <div className="simple-list-wrapper">
            {recentRoommates.map((roommate) => (
              <RoommateCard
                key={roommate.id}
                roommate={roommate}
                onSendRequest={handleRoommateRequest}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
