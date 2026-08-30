import React, { useState, useEffect } from 'react';
import { t, changeLanguage, getCurrentLanguage } from '../i18n/index.js';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(getCurrentLanguage());

  useEffect(() => {
    const handleLanguageChange = () => {
      setCurrentLang(getCurrentLanguage());
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLanguageSwitch = (lang) => {
    changeLanguage(lang);
    setIsMenuOpen(false);
  };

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
            <li><a href="#home">{t('header.home')}</a></li>
            <li><a href="#work-process">{t('header.workProcess')}</a></li>
            <li><a href="#portfolio">{t('header.portfolio')}</a></li>
            <li><a href="#request-service">{t('header.requestService')}</a></li>
          </ul>
        </nav>
        
        {/* Language Switcher */}
        <div className="language-switcher">
          <button 
            className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`} 
            onClick={() => handleLanguageSwitch('en')}
            aria-label="English"
          >
            English
          </button>
          <button 
            className={`lang-btn ${currentLang === 'fa' ? 'active' : ''}`} 
            onClick={() => handleLanguageSwitch('fa')}
            aria-label="فارسی"
          >
            فارسی
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={toggleMenu}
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
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>{t('header.home')}</a></li>
            <li><a href="#work-process" onClick={() => setIsMenuOpen(false)}>{t('header.workProcess')}</a></li>
            <li><a href="#portfolio" onClick={() => setIsMenuOpen(false)}>{t('header.portfolio')}</a></li>
            <li><a href="#request-service" onClick={() => setIsMenuOpen(false)}>{t('header.requestService')}</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
