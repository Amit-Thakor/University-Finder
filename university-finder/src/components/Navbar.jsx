import React from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">🌍 University Finder</h1>
        <p className="nav-subtitle">Discover universities worldwide</p>
      </div>
    </nav>
  );
};

export default Navbar;