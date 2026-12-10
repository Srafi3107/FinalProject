import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DHAKA_AREAS, mockListings, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import ListingCard from '../components/ListingCard';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchTarget, setSearchTarget] = useState('listings');
  const [selectedArea, setSelectedArea] = useState('');
  const [budgetRange, setBudgetRange] = useState('any');

  const featuredListings = mockListings.slice(0, 3);
  const featuredRoommates = mockRoommates.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (selectedArea) queryParams.append('area', selectedArea);
    if (budgetRange !== 'any') queryParams.append('budget', budgetRange);

    const queryString = queryParams.toString();
    if (searchTarget === 'roommates') {
      navigate(`/roommates${queryString ? `?${queryString}` : ''}`);
    } else {
      navigate(`/listings${queryString ? `?${queryString}` : ''}`);
    }
  };

  const handleRoommateRequest = (id, isSent) => {
    if (isSent) {
      roommateService.sendRequest(id, 'Hi, I saw your profile on HomeMatch and would like to connect about sharing a flat.');
    }
  };

  return (
    <div className="home-page">
      <div className="container">
        {/* Top Search Bar */}
        <section className="home-top-box">
          <div className="home-intro">
            <h1>Dhaka Houses &amp; Roommates</h1>
            <p className="text-muted">
              Search flats, bachelor rooms, or find roommates in Mirpur, Dhanmondi, Uttara, and nearby areas.
            </p>
          </div>

          <form onSubmit={handleSearch} className="simple-search-bar">
            <div className="search-col">
              <label htmlFor="home-target">Type</label>
              <select
                id="home-target"
                value={searchTarget}
                onChange={(e) => setSearchTarget(e.target.value)}
              >
                <option value="listings">Houses / Rooms</option>
                <option value="roommates">Roommates</option>
              </select>
            </div>

            <div className="search-col">
              <label htmlFor="home-area">Area</label>
              <select
                id="home-area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
              >
                <option value="">All Dhaka</option>
                {DHAKA_AREAS.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            <div className="search-col">
              <label htmlFor="home-budget">Budget</label>
              <select
                id="home-budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
              >
                <option value="any">Any</option>
                <option value="under10k">Under ৳ 10,000</option>
                <option value="10k-20k">৳ 10,000 - 20,000</option>
                <option value="20k-35k">৳ 20,000 - 35,000</option>
                <option value="above35k">Above ৳ 35,000</option>
              </select>
            </div>

            <div className="search-col-btn">
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </div>
          </form>

          <div className="quick-area-row">
            <span>Areas:</span>
            {['Mirpur', 'Dhanmondi', 'Uttara', 'Banani', 'Bashundhara'].map((area) => (
              <Link key={area} to={`/listings?area=${area}`}>
                {area}
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Houses */}
        <section className="home-list-section">
          <div className="home-section-head">
            <h2>Available Houses &amp; Rooms</h2>
            <Link to="/listings" className="view-all-link">
              See all houses ({mockListings.length})
            </Link>
          </div>
          <div className="grid-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        {/* Roommates */}
        <section className="home-list-section">
          <div className="home-section-head">
            <h2>People Looking for Roommates</h2>
            <Link to="/roommates" className="view-all-link">
              See all roommates ({mockRoommates.length})
            </Link>
          </div>
          <div className="grid-3">
            {featuredRoommates.map((roommate) => (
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
