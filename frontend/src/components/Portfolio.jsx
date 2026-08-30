import React from 'react';
import { t } from '../i18n/index.js';

const Portfolio = () => {
  const projects = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Project ${i + 1}`
  }));

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2>{t('portfolio.title')}</h2>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-item">
              <div className="portfolio-image-placeholder">
                <div className="placeholder-text">Project {project.id}</div>
              </div>
              <div className="portfolio-overlay">
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
