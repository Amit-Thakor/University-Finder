import React, { useEffect } from 'react';
import { useUniversitySearch } from '../hooks/useUniversitySearch';
import AdvancedSearchBar from '../components/AdvancedSearchBar';
import EnhancedUniversityCard from '../components/EnhancedUniversityCard';
import { famousUniversities } from '../data/famousUniversities';

const Home = () => {
  const { 
    universities, 
    loading, 
    error, 
    searchUniversities,
    favorites 
  } = useUniversitySearch();

  // Load famous universities initially
  useEffect(() => {
    if (universities.length === 0) {
      searchUniversities({ showFamous: true });
    }
  }, [searchUniversities, universities.length]);

  const showFamousUniversities = () => {
    searchUniversities({ showFamous: true });
  };

  return (
    <div className="home">
      <AdvancedSearchBar />
      
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>🔍 Searching universities...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
          <div className="error-actions">
            <button onClick={() => searchUniversities()} className="retry-btn">
              🔄 Retry Search
            </button>
            <button onClick={showFamousUniversities} className="retry-btn">
              🎆 Show Top Universities
            </button>
          </div>
        </div>
      )}

      {!loading && !error && universities.length === 0 && (
        <div className="no-results">
          <p>🔍 No universities found. Try different search terms.</p>
          <button onClick={showFamousUniversities} className="show-famous-btn">
            ⭐ View Top Universities
          </button>
        </div>
      )}

      {universities.length > 0 && (
        <div className="results">
          <div className="results-header">
            <h2 className="results-title">
              🎓 Found {universities.length} Universities
            </h2>
            {favorites.length > 0 && (
              <p className="results-subtitle">
                ❤️ {favorites.length} universities in your favorites
              </p>
            )}
          </div>
          <div className="universities-grid">
            {universities.map((university, index) => (
              <EnhancedUniversityCard 
                key={`${university.name}-${index}`} 
                university={university} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;