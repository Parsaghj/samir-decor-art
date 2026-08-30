import React from 'react';
import { t } from '../i18n/index.js';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>{t('footer.text1')}</p>
            <p>{t('footer.text2')}</p>
          </div>
          <div className="footer-contact">
            <a href="mailto:EMAIL">{t('footer.emailPlaceholder')}</a>
            <a href="tel:PHONE">{t('footer.phonePlaceholder')}</a>
            <a href="https://instagram.com/INSTAGRAM_ID">{t('footer.instagramPlaceholder')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
