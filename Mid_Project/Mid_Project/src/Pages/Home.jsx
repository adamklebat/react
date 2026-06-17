import React from 'react';
import { Link } from 'react-router-dom';

// الصفحة الرئيسية
export default function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <h1>Welcome to Hotel Booking App</h1>
        <p>Find and book the perfect hotel for your next trip!</p>
        
        <Link to="/hotels" className="cta-button">
          Start Searching Hotels
        </Link>

        <div className="features">
          <div className="feature-item">
            <span className="feature-icon">🔍</span>
            <h3>Easy Search</h3>
            <p>Filter hotels by country, budget, and amenities</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <h3>Best Prices</h3>
            <p>Compare prices and find the best deals</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⭐</span>
            <h3>Trusted Hotels</h3>
            <p>Browse rated and reviewed hotels worldwide</p>
          </div>
        </div>
      </div>
    </div>
  );
}
