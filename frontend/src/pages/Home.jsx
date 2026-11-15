import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DHAKA_AREAS, mockListings, mockRoommates } from '../data/mockData';
import { roommateService } from '../services/roommateService';
import RoommateCard from '../components/RoommateCard';
import ListingCard from '../components/ListingCard';
import './Home.css';

/**
 * HomeMatch - Clean, Direct Homepage
 * Final Year Project: CSE Department
 */
const Home = () => {
  const navigate = useNavigate();
  const [searchTarget, setSearchTarget] = useState('listings'); // 'listings' | 'roommates'
  const [selectedArea, setSelectedArea] = useState('');
  const [budgetRange, setBudgetRange] = useState('any');

  // Top 3 sample roommates for direct homepage preview
  const featuredRoommates = mockRoommates.slice(0, 3);

  // Top 3 sample listings for direct homepage preview
  const featuredListings = mockListings.slice(0, 3);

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
      roommateService.sendRequest(id, 'Hello, I saw your HomeMatch profile and would like to connect about flat sharing!');
    }
  };

  return (
    <div className="home-page">
      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="container hero-container text-center">
          <span className="hero-badge-tag">Dhaka Housing &amp; Flatmate Matching</span>
          <h1 className="hero-main-heading">
            Find Affordable Flats &amp; Compatible Roommates in Dhaka
          </h1>
          <p className="hero-lead-text">
            A simple web platform for university students, bachelors, and families to search rental homes
            and connect with flatmates based on budget and daily lifestyle habits.
          </p>

          {/* Clean Search Box */}
          <div className="hero-search-wrapper">
            <form onSubmit={handleSearch} className="hero-search-form">
              <div className="search-field-box">
                <label className="search-field-label">Looking For</label>
                <select
                  className="search-field-control"
                  value={searchTarget}
                  onChange={(e) => setSearchTarget(e.target.value)}
                >
                  <option value="listings">Rental Flats &amp; Rooms</option>
                  <option value="roommates">Roommates / Flatmates</option>
                </select>
              </div>

              <div className="search-field-box">
                <label className="search-field-label">Dhaka Area</label>
                <select
                  className="search-field-control"
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                >
                  <option value="">All Neighborhoods</option>
                  {DHAKA_AREAS.map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div className="search-field-box">
                <label className="search-field-label">Monthly Budget</label>
                <select
                  className="search-field-control"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                >
                  <option value="any">Any Budget</option>
                  <option value="under10k">Under ৳ 10,000</option>
                  <option value="10k-20k">৳ 10,000 - 20,000</option>
                  <option value="20k-35k">৳ 20,000 - 35,000</option>
                  <option value="above35k">Above ৳ 35,000</option>
                </select>
              </div>

              <div className="search-field-box submit-box">
                <button type="submit" className="btn btn-primary search-submit-btn">
                  🔍 Search Now
                </button>
              </div>
            </form>
          </div>

          {/* Quick Area Tags */}
          <div className="hero-areas-list">
            <span>Popular:</span>
            <Link to="/listings?area=Mirpur">Mirpur</Link>
            <Link to="/listings?area=Dhanmondi">Dhanmondi</Link>
            <Link to="/listings?area=Uttara">Uttara</Link>
            <Link to="/listings?area=Banani">Banani</Link>
            <Link to="/listings?area=Bashundhara">Bashundhara</Link>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: ROOMMATES CAN BE SEEN ================= */}
      <section className="home-section-block">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <span className="section-category-tag">Peer-to-Peer Matching</span>
              <h2 className="section-title-text">Roommates Looking for Flatmates</h2>
              <p className="section-desc-text">
                Students and bachelors in Dhaka looking to share a flat. Match by smoking, sleep hours, and budget.
              </p>
            </div>
            <Link to="/roommates" className="btn btn-outline btn-sm">
              View All Roommates ({mockRoommates.length}+) →
            </Link>
          </div>

          {/* Grid of Real Roommate Profiles */}
          <div className="roommates-showcase-grid">
            {featuredRoommates.map((roommate) => (
              <RoommateCard
                key={roommate.id}
                roommate={roommate}
                onSendRequest={handleRoommateRequest}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: FEATURED HOUSES & FLATS ================= */}
      <section className="home-section-block alt-section-bg">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <span className="section-category-tag">Dhaka Housing</span>
              <h2 className="section-title-text">Available Flats &amp; Sublets</h2>
              <p className="section-desc-text">
                Verified apartments, bachelor rooms, and student seats across Dhaka with direct landlord contact.
              </p>
            </div>
            <Link to="/listings" className="btn btn-outline btn-sm">
              View All Listings ({mockListings.length}+) →
            </Link>
          </div>

          {/* Grid of Real Listing Cards */}
          <div className="listings-showcase-grid">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: SIMPLE HOW IT WORKS ================= */}
      <section className="home-section-block">
        <div className="container">
          <div className="text-center section-center-header">
            <h2 className="section-title-text">How HomeMatch Works</h2>
            <p className="section-desc-text">
              Simple 3-step process designed for university students and bachelors in Dhaka.
            </p>
          </div>

          <div className="simple-steps-row">
            <div className="simple-step-card">
              <div className="step-num-badge">1</div>
              <h3 className="simple-step-title">Filter by Area &amp; Budget</h3>
              <p className="simple-step-text">
                Search verified flats and rooms in Mirpur, Dhanmondi, Uttara, and across Dhaka that fit your monthly limit.
              </p>
            </div>

            <div className="simple-step-card">
              <div className="step-num-badge">2</div>
              <h3 className="simple-step-title">Habit Compatibility Quiz</h3>
              <p className="simple-step-text">
                Match with roommates who have compatible smoking habits, quiet study hours, and cleanliness standards.
              </p>
            </div>

            <div className="simple-step-card">
              <div className="step-num-badge">3</div>
              <h3 className="simple-step-title">Direct Contact &amp; Split Rent</h3>
              <p className="simple-step-text">
                Connect directly with owners without broker charges, and use our Rent Split Calculator for bills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: CALL TO ACTION ================= */}
      <section className="simple-cta-bar">
        <div className="container text-center">
          <h2 className="cta-bar-title">Need a Room or Flatmate in Dhaka?</h2>
          <p className="cta-bar-text">
            Join students and bachelors across Dhaka. It takes less than a minute to create an account.
          </p>
          <div className="cta-bar-actions">
            <Link to="/roommates" className="btn btn-primary btn-lg">
              Find Roommates
            </Link>
            <Link to="/listings" className="btn btn-outline btn-lg">
              Browse Flats
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
