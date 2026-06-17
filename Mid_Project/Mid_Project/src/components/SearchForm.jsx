// SearchForm (كيف يدخل المستخدم البيانات)

import React from 'react';
import { countries } from '../data/hotels';

// نموذج البحث عن الفنادق
export default function SearchForm({ onSearch, searchData }) {
  // تحديث بيانات البحث
  const handleChange = (field, value) => {  // يحدث البيانات عند تغيير أي input
    onSearch({ ...searchData, [field]: value });
  };

  return (
    <div className="search-form-container">
      <div className="search-form">
        {/* اختيار الدولة */}
        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select
            id="country"
            value={searchData.country}
            onChange={(e) => handleChange('country', e.target.value)}
            className="form-input"
          >
            <option value="">Select a country</option>
            {countries.map(country => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* الميزانية */}
        <div className="form-group">
          <label htmlFor="budget">Budget ($)</label>
          <input
            id="budget"
            type="number"
            value={searchData.budget}
            onChange={(e) => handleChange('budget', parseInt(e.target.value) || 0)}
            className="form-input"
            min="0"
          />
        </div>

        {/* عدد الليالي */}
        <div className="form-group">
          <label htmlFor="nights">Nights</label>
          <input
            id="nights"
            type="number"
            value={searchData.nights}
            onChange={(e) => handleChange('nights', parseInt(e.target.value) || 1)}
            className="form-input"
            min="1"
          />
        </div>

        {/* عدد الأسرة */}
        <div className="form-group">
          <label htmlFor="beds">Beds</label>
          <select
            id="beds"
            value={searchData.beds}
            onChange={(e) => handleChange('beds', parseInt(e.target.value))}
            className="form-input"
          >
            <option value="">Select number of beds</option>
            <option value="1">1 Bed</option>
            <option value="2">2 Beds</option>
            <option value="3">3 Beds</option>
            <option value="4">4+ Beds</option>
          </select>
        </div>
      </div>
    </div>
  );
}
