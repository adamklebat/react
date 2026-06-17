import React from 'react';
import { Link } from 'react-router-dom';

// شريط التنقل العلوي
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🏨 Hotel Booking
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/hotels" className="nav-link">Search Hotels</Link>
          </li>
          <li className="nav-item">
            <Link to="/planner" className="nav-link">My Trip</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
