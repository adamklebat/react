import React from 'react';

// بطاقة الفندق
export default function HotelCard({ hotel, nights, totalPrice }) {
  return (
    <div className="hotel-card">
      <div className="hotel-image-container">
        <img 
          src={hotel.image} 
          alt={hotel.name}
          className="hotel-image"
        />
        <div className="rating-badge">
          ⭐ {hotel.rating}
        </div>
      </div>

      <div className="hotel-info">
        <h3 className="hotel-name">{hotel.name}</h3>
        <p className="hotel-description">{hotel.description}</p>

        <div className="hotel-details">
          <span className="detail-item">📍 {hotel.country}</span>
          <span className="detail-item">🛏️ {hotel.beds} Bed{hotel.beds > 1 ? 's' : ''}</span>
        </div>

        <div className="hotel-pricing">
          <div className="price-breakdown">
            <span className="price-per-night">${hotel.pricePerNight}/night</span>
            {nights > 0 && (
              <span className="total-price">
                Total: <strong>${totalPrice}</strong> ({nights} nights)
              </span>
            )}
          </div>
          <button className="book-button">Book Now</button>
        </div>
      </div>
    </div>
  );
}
