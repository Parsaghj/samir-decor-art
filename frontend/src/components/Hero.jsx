import React from 'react';
import { t } from '../i18n/index.js';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>{t('hero.heading')}</h1>
        <p>{t('hero.supportingText')}</p>
        <div className="hero-buttons">
          <button className="btn-primary">{t('hero.primaryCta')}</button>
          <button className="btn-secondary">{t('hero.secondaryCta')}</button>
        </div>
      </div>
      <div className="hero-image-placeholder">
        <div className="placeholder-text">Hero Image</div>
      </div>
    </section>
  );
};

export default Hero;
