import React from 'react';
import { useUniversitySearch } from '../hooks/useUniversitySearch';
import '../styles/EnhancedUniversityCard.css';

const EnhancedUniversityCard = ({ university }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useUniversitySearch();
  const isUniversityFavorite = isFavorite(university);

  const handleWebsiteClick = (url) => {
    if (url) {
      window.open(url.startsWith('http') ? url : `https://${url}`, '_blank');
    }
  };

  const handleFavoriteClick = () => {
    if (isUniversityFavorite) {
      removeFromFavorites(university);
    } else {
      addToFavorites(university);
    }
  };

  const getRankingBadge = (ranking) => {
    if (!ranking) return null;
    if (ranking <= 10) return { text: `#${ranking}`, class: 'rank-top10', icon: '🥇' };
    if (ranking <= 50) return { text: `#${ranking}`, class: 'rank-top50', icon: '🥈' };
    if (ranking <= 100) return { text: `#${ranking}`, class: 'rank-top100', icon: '🥉' };
    return { text: `#${ranking}`, class: 'rank-other', icon: '🏅' };
  };

  const getFeesDisplay = (fees) => {
    if (!fees) return 'Contact for fees';
    if (fees === 0) return 'Free';
    return `$${fees.toLocaleString()}/year`;
  };

  const rankingBadge = getRankingBadge(university.ranking);

  return (
    <div className="enhanced-university-card">
      <div className="card-header">
        <div className="header-top">
          <div className="title-section">
            <h3 className="university-name">{university.name}</h3>
            {university.description && (
              <p className="university-description">{university.description}</p>
            )}
          </div>
          <button 
            className={`favorite-btn ${isUniversityFavorite ? 'favorited' : ''}`}
            onClick={handleFavoriteClick}
            title={isUniversityFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isUniversityFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        
        <div className="badges-section">
          {rankingBadge && (
            <span className={`ranking-badge ${rankingBadge.class}`}>
              {rankingBadge.icon} {rankingBadge.text}
            </span>
          )}
          <span className="country-badge">📍 {university.country}</span>
          {university.type && (
            <span className="type-badge">🏛️ {university.type}</span>
          )}
        </div>
      </div>
      
      <div className="card-body">
        <div className="university-details">
          {university['state-province'] && (
            <div className="detail-item">
              <span className="detail-icon">📍</span>
              <span>{university['state-province']}</span>
            </div>
          )}
          
          {university.established && (
            <div className="detail-item">
              <span className="detail-icon">📅</span>
              <span>Established {university.established}</span>
            </div>
          )}
          
          {university.fees !== undefined && (
            <div className="detail-item">
              <span className="detail-icon">💰</span>
              <span>{getFeesDisplay(university.fees)}</span>
            </div>
          )}

          {university.courses && university.courses.length > 0 && (
            <div className="detail-item courses">
              <span className="detail-icon">📚</span>
              <div className="courses-list">
                {university.courses.slice(0, 3).map((course, index) => (
                  <span key={index} className="course-tag">{course}</span>
                ))}
                {university.courses.length > 3 && (
                  <span className="course-tag more">+{university.courses.length - 3} more</span>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="card-actions">
          {university.web_pages && university.web_pages.length > 0 && (
            <button
              onClick={() => handleWebsiteClick(university.web_pages[0])}
              className="website-btn"
            >
              🌐 Visit Website
            </button>
          )}
          
          <button className="info-btn" title="More Information">
            ℹ️ Details
          </button>
          
          <button className="map-btn" title="View on Map">
            🗺️ Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedUniversityCard;