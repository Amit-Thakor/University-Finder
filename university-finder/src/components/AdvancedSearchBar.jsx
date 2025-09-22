import React, { useState } from 'react';
import { useUniversitySearch } from '../hooks/useUniversitySearch';
import { popularCountries } from '../data/famousUniversities';
import { COURSE_CATEGORIES, SEARCH_FILTERS, SORT_OPTIONS } from '../constants';
import '../styles/AdvancedSearchBar.css';

const AdvancedSearchBar = () => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { 
    filters, 
    loading, 
    sortBy,
    searchUniversities, 
    updateFilters, 
    setSortBy,
    clearFilters 
  } = useUniversitySearch();

  const handleInputChange = (field, value) => {
    updateFilters({ [field]: value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchUniversities();
  };

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="advanced-search-container">
      <div className="search-header">
        <h2>🎓 Find Your Perfect University</h2>
        <p>Advanced search with course, ranking, and location filters</p>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        {/* Basic Search */}
        <div className="basic-search">
          <div className="search-row">
            <div className="input-group">
              <label>🔍 University Name</label>
              <input
                type="text"
                placeholder="Search universities..."
                value={filters.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="input-group">
              <label>🌍 Country</label>
              <select
                value={filters.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="search-select"
              >
                <option value="">All Countries</option>
                {popularCountries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label>📚 Course/Field</label>
              <select
                value={filters.course}
                onChange={(e) => handleInputChange('course', e.target.value)}
                className="search-select"
              >
                <option value="">All Courses</option>
                {COURSE_CATEGORIES.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        <div className="advanced-toggle">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="toggle-btn"
          >
            {showAdvanced ? '🔼 Hide' : '🔽 Show'} Advanced Filters
          </button>
        </div>

        {/* Advanced Search */}
        {showAdvanced && (
          <div className="advanced-search">
            <div className="search-row">
              <div className="input-group">
                <label>🏆 Ranking</label>
                <select
                  value={filters.ranking}
                  onChange={(e) => handleInputChange('ranking', e.target.value)}
                  className="search-select"
                >
                  {Object.entries(SEARCH_FILTERS.RANKING).map(([key, value]) => (
                    <option key={key} value={key}>{value.label}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>💰 Fees Range</label>
                <select
                  value={filters.fees}
                  onChange={(e) => handleInputChange('fees', e.target.value)}
                  className="search-select"
                >
                  {Object.entries(SEARCH_FILTERS.FEES).map(([key, value]) => (
                    <option key={key} value={key}>{value.label}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>🏛️ University Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="search-select"
                >
                  {Object.entries(SEARCH_FILTERS.TYPE).map(([key, value]) => (
                    <option key={key} value={key}>{value}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-row">
              <div className="input-group">
                <label>📊 Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="search-select"
                >
                  {SORT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="search-actions">
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? '⏳ Searching...' : '🔍 Search Universities'}
          </button>
          <button type="button" onClick={handleClear} className="clear-btn">
            🗑️ Clear Filters
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdvancedSearchBar;