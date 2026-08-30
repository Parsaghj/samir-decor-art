import React from 'react';
import { t } from '../i18n/index.js';

const Benefits = () => {
  const benefits = [
    {
      title: t('benefits.benefit1.title'),
      description: t('benefits.benefit1.description')
    },
    {
      title: t('benefits.benefit2.title'),
      description: t('benefits.benefit2.description')
    },
    {
      title: t('benefits.benefit3.title'),
      description: t('benefits.benefit3.description')
    }
  ];

  return (
    <section className="benefits">
      <div className="container">
        <h2>{t('benefits.title')}</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">
                <div className="icon-placeholder">Icon {index + 1}</div>
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
