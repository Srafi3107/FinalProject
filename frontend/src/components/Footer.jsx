import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * HomeMatch - Footer Component
 * Final Year Project: CSE Department
 */
const Footer = () => {
  const dhakaAreas = [
    'Mirpur', 'Dhanmondi', 'Uttara', 'Mohammadpur',
    'Banani', 'Gulshan', 'Bashundhara', 'Badda'
  ];

  return (
    <footer className="footer-root">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1: Project Info */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <span className="footer-brand-title">Home<span className="footer-brand-blue">Match</span></span>
            </div>
            <p className="footer-desc">
              Final Year Project (CSE) — A web application developed to help university students, bachelors, and families find rental homes, sublets, and compatible roommates across Dhaka without middleman fees.
            </p>
            <div className="footer-project-tag">
              🎓 CSE Final Year Project &bull; Dhaka Housing Solution
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/listings">Browse Houses &amp; Rooms</Link></li>
              <li><Link to="/roommates">Find Roommates</Link></li>
              <li><Link to="/market">Market Price Trends</Link></li>
              <li><Link to="/favorites">Saved Properties</Link></li>
            </ul>
          </div>

          {/* Column 3: Dhaka Neighborhoods */}
          <div className="footer-col">
            <h4 className="footer-heading">Dhaka Neighborhoods</h4>
            <div className="footer-area-tags">
              {dhakaAreas.map((area) => (
                <Link
                  key={area}
                  to={`/listings?area=${encodeURIComponent(area)}`}
                  className="area-tag"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Account & Auth */}
          <div className="footer-col">
            <h4 className="footer-heading">User Accounts</h4>
            <ul className="footer-links">
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Free Account</Link></li>
              <li><Link to="/dashboard">Tenant Dashboard</Link></li>
              <li><Link to="/owner-dashboard">Landlord Portal</Link></li>
              <li><Link to="/admin">Admin Moderation</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} HomeMatch Project. All rights reserved.</p>
          <div className="footer-bottom-meta">
            <span>Built with React, Express, MySQL &amp; Scraped Dhaka Datasets</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
