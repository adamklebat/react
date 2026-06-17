/* App.jsx هو أساس التطبيق، فيه React Router الذي يسمح بالتنقل بين الصفحات بدون إعادة تحميل. */


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SearchPage from './Pages/SearchPage';
import Home from './Pages/Home';
import './App.css';

// تطبيق الفندق الرئيسي
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<SearchPage />} />
      </Routes>
    </Router>
  );
}

export default App;
