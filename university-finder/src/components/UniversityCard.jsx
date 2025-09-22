import React from 'react';
import '../styles/UniversityCard.css';

const UniversityCard = ({ university }) => {
  const handleWebsiteClick = (url) => {
    if (url) {
      window.open(url.startsWith('http') ? url : `https://${url}`, '_blank');
    }
  };

  const getRankingBadge = (ranking) => {
    if (!ranking) return null;
    if (ranking <= 10) return { text: `#${ranking} Top 10`, class: 'rank-top10' };
    if (ranking <= 50) return { text: `#${ranking} Top 50`, class: 'rank-top50' };
    return { text: `#${ranking}`, class: 'rank-other' };
  };

  const rankingBadge = getRankingBadge(university.ranking);

  return (
    <div className="university-card">
      <div className="card-header">
        <div className="title-section">
          <h3 className="university-name">{university.name}</h3>
          {university.description && (
            <p className="university-description">{university.description}</p>
          )}
        </div>
        <div className="badges">
          {rankingBadge && (
            <span className={`ranking-badge ${rankingBadge.class}`}>
              🏆 {rankingBadge.text}
            </span>
          )}
          <span className="country-badge">📍 {university.country}</span>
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
              <span>Est. {university.established}</span>
            </div>
          )}
          {university.type && (
            <div className="detail-item">
              <span className="detail-icon">🏢</span>
              <span>{university.type}</span>
            </div>
          )}
        </div>
        
        {university.web_pages && university.web_pages.length > 0 && (
          <div className="website-section">
            {university.web_pages.map((url, index) => (
              <button
                key={index}
                onClick={() => handleWebsiteClick(url)}
                className="website-btn"
              >
                🌐 Visit Website
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UniversityCard;