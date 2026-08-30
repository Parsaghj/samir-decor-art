import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h2>سمیر دکور آرت</h2>
          <span>Samir Decor Art</span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#work-process">Work Process</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#request-service">Request Service</a></li>
          </ul>
        </nav>
        
        {/* Language Switcher */}
        <div className="language-switcher">
          <button className="lang-btn">فارسی</button>
          <button className="lang-btn">English</button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="mobile-nav">
          <ul>
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#work-process" onClick={() => setIsMenuOpen(false)}>Work Process</a></li>
            <li><a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a></li>
            <li><a href="#request-service" onClick={() => setIsMenuOpen(false)}>Request Service</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
