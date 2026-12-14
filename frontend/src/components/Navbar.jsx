import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import './Navbar.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { favoritesCount } = useFavorites();
  const navigate = useNavigate();

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate('/');
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-title">
            Home<span className="brand-highlight">Match</span>
          </span>
          <span className="brand-country">BD</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </button>

        <nav className={`navbar-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div className="nav-links">
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/listings"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Houses
            </NavLink>
            <NavLink
              to="/roommates"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Roommates
            </NavLink>
            <NavLink
              to="/market"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Market Rent
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Saved{favoritesCount > 0 ? ` (${favoritesCount})` : ''}
            </NavLink>

            {isAuthenticated && (user?.role === 'tenant' || user?.role === 'admin') && (
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Dashboard
              </NavLink>
            )}

            {isAuthenticated && (user?.role === 'owner' || user?.role === 'admin') && (
              <NavLink
                to="/owner-dashboard"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Owner Panel
              </NavLink>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Admin
              </NavLink>
            )}
          </div>

          <div className="nav-actions">
            {isAuthenticated && user ? (
              <div className="nav-user-profile">
                <Link
                  to={
                    user.role === 'admin'
                      ? '/admin'
                      : user.role === 'owner'
                      ? '/owner-dashboard'
                      : '/dashboard'
                  }
                  className="nav-user-link"
                  onClick={closeMenu}
                  title={`${user.name} (${user.email})`}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="nav-user-avatar" />
                  ) : (
                    <span className="nav-user-initial">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </span>
                  )}
                  <span className="user-display-name">
                    {user.name.split(' ')[0]} ({user.role})
                  </span>
                </Link>
                <button
                  type="button"
                  className="btn nav-logout-btn btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn nav-login-btn btn-sm" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-secondary btn-sm" onClick={closeMenu}>
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
