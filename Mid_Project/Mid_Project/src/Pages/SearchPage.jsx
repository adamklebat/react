import React, { useState } from 'react';
import SearchForm from '../components/SearchForm';
import HotelList from '../components/HotelList';
import { hotelsData } from '../data/hotels';

// صفحة البحث عن الفنادق
export default function SearchPage() {
  const [searchData, setSearchData] = useState({
    country: '',
    budget: 10000,
    nights: 1,
    beds: ''
  });

  const handleSearch = (updatedData) => {
    setSearchData(updatedData);
  };

  return (
    <div className="search-page">
      <div className="page-hero">
        <h1>Find Your Perfect Hotel</h1>
        <p>Search and book from thousands of available hotels worldwide</p>
      </div>

      <SearchForm 
        onSearch={handleSearch} 
        searchData={searchData}
      />

      <HotelList 
        hotels={hotelsData}
        searchData={searchData}
      />
    </div>
  );
}
