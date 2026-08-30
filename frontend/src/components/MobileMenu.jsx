import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="mobile-menu-overlay" onClick={onClose}>
      <nav className="mobile-nav">
        <ul>
          <li><a href="#home" onClick={onClose}>Home</a></li>
          <li><a href="#work-process" onClick={onClose}>Work Process</a></li>
          <li><a href="#portfolio" onClick={onClose}>Portfolio</a></li>
          <li><a href="#request-service" onClick={onClose}>Request Service</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default MobileMenu;
