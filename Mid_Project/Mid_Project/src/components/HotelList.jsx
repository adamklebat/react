// HotelList (كيف يتم الفلترة)
// إذا الدولة غير مطابقة يتم حذف الفندق، وإذا السعر أكبر من الميزانية يتم استبعاده.

import React, { useState } from 'react';
import HotelCard from './HotelCard';

// قائمة الفنادق مع البحث والترتيب
export default function HotelList({ hotels, searchData }) {
  // ترتيب الفنادق
  const [sortBy, setSortBy] = useState('price-asc');

  // تصفية الفنادق حسب معايير البحث
  const filteredHotels = hotels.filter(hotel => {
    // التحقق من الدولة
    if (searchData.country && hotel.country !== searchData.country) {
      return false;
    }

    // التحقق من عدد الأسرة
    if (searchData.beds && hotel.beds < searchData.beds) {
      return false;
    }

    // حساب السعر الكلي
    const totalPrice = hotel.pricePerNight * searchData.nights;

    // التحقق من الميزانية
    if (searchData.budget && totalPrice > searchData.budget) {
      return false;
    }

    return true;
  });

  // ترتيب النتائج
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.pricePerNight - b.pricePerNight;
    } else if (sortBy === 'price-desc') {
      return b.pricePerNight - a.pricePerNight;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  return (
    <div className="hotel-list-container">
      <div className="results-header">
        <h2>Available Hotels</h2>
        <span className="results-count">
          Found {sortedHotels.length} hotel{sortedHotels.length !== 1 ? 's' : ''}
        </span>
      </div>

      {sortedHotels.length > 0 && (
        <div className="sort-container">
          <label htmlFor="sort">Sort by:</label>
          <select 
            id="sort"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="rating">Rating (High to Low)</option>
          </select>
        </div>
      )}

      {sortedHotels.length === 0 ? (
        <div className="no-results">
          <p>❌ No hotels found matching your criteria</p>
          <p className="no-results-hint">Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="hotel-cards-grid">
          {sortedHotels.map(hotel => (
            <HotelCard 
              key={hotel.id} 
              hotel={hotel}
              nights={searchData.nights}
              totalPrice={hotel.pricePerNight * searchData.nights}
            />
          ))}
        </div>
      )}
    </div>
  );
}
