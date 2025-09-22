import React, { useState } from 'react';
import { popularCountries } from '../data/famousUniversities';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch, loading, onShowFamous, onClear }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ name: searchTerm, country });
  };

  const handleClear = () => {
    setSearchTerm('');
    setCountry('');
    onClear();
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <h2>🎓 Find Your Dream University</h2>
        <p>Search from thousands of universities worldwide</p>
      </div>
      
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-inputs">
          <div className="input-group">
            <input
              type="text"
              placeholder="🔍 Search universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="input-group">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="search-input country-select"
            >
              <option value="">🌎 All Countries</option>
              {popularCountries.map(countryName => (
                <option key={countryName} value={countryName}>{countryName}</option>
              ))}
            </select>
          </div>
          <div className="button-group">
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? '⏳' : '🔍'} Search
            </button>
            <button type="button" onClick={onShowFamous} className="famous-btn" disabled={loading}>
              ⭐ Top Universities
            </button>
            <button type="button" onClick={handleClear} className="clear-btn">
              🗑️ Clear
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;