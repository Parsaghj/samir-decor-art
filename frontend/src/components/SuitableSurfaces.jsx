import React from 'react';
import { t } from '../i18n/index.js';

const SuitableSurfaces = () => {
  const surfaces = t('suitableSurfaces.surfaces');

  return (
    <section className="suitable-surfaces">
      <div className="container">
        <h2>{t('suitableSurfaces.title')}</h2>
        <div className="surfaces-grid">
          {surfaces.map((surface, index) => (
            <div key={index} className="surface-item">
              {surface}
            </div>
          ))}
        </div>
        <p className="surfaces-note">
          {t('suitableSurfaces.note')}
        </p>
      </div>
    </section>
  );
};

export default SuitableSurfaces;
