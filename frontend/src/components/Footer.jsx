import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="container footer-inner">
        <div className="footer-left">
          <strong>Home<span>Match</span></strong> &mdash; House Rent &amp; Roommate Finder in Bangladesh
        </div>
        <div className="footer-links-row">
          <Link to="/listings">Houses</Link>
          <Link to="/roommates">Roommates</Link>
          <Link to="/market">Market Rent</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
