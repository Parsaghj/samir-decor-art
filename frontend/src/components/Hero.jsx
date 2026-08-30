import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Architectural Surfaces, Crafted to Last.</h1>
        <p>Premium microcement surfaces for contemporary interiors and architectural spaces.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Request Service</button>
          <button className="btn-secondary">View Portfolio</button>
        </div>
      </div>
      <div className="hero-image-placeholder">
        <div className="placeholder-text">Hero Image</div>
      </div>
    </section>
  );
};

export default Hero;
