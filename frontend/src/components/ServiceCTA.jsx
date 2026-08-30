import React from 'react';
import { t } from '../i18n/index.js';

const ServiceCTA = () => {
  return (
    <section className="service-cta" id="request-service">
      <div className="container">
        <h2>{t('serviceCTA.title')}</h2>
        <button className="btn-primary">{t('serviceCTA.title')}</button>
      </div>
    </section>
  );
};

export default ServiceCTA;
