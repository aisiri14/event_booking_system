import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onLogout, selectedCity, onCityChange }) => {
  const [unreadCount, setUnreadCount] = React.useState(0);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          BookMyShow
        </Link>

        <div className="navbar-city" onClick={onCityChange}>
          <span className="city-icon">📍</span>
          <span className="city-name">{selectedCity || 'Select City'}</span>
        </div>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/my-bookings" className="navbar-link">My Bookings</Link>
          <Link to="/notifications" className="navbar-link">
            Notifications
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </Link>
          <div className="navbar-user">
            <span className="user-name">{user.name}</span>
            <button onClick={onLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
