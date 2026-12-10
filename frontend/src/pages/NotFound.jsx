import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <div className="card" style={{ maxWidth: '460px', margin: '0 auto', padding: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>404 — Page Not Found</h1>
        <p className="text-muted" style={{ marginBottom: '1.25rem' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          <Link to="/" className="btn btn-primary btn-sm">
            Go Home
          </Link>
          <Link to="/listings" className="btn btn-outline btn-sm">
            Browse Houses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
