import React from 'react';

const Benefits = () => {
  const benefits = [
    {
      title: "Water-Resistant System",
      persianTitle: "سیستم مقاوم در برابر آب",
      description: "Our water resistance depends on the correct sealing and protection system, as well as professional installation."
    },
    {
      title: "UV Resistant",
      persianTitle: "مقاوم در برابر اشعه UV",
      description: "Advanced microcement formulations provide excellent resistance to UV degradation for long-lasting beauty."
    },
    {
      title: "Seamless & Unified",
      persianTitle: "یکپارچه و بدون درز",
      description: "Microcement creates a continuous visual character with no joints or seams, offering a unified surface."
    }
  ];

  return (
    <section className="benefits">
      <div className="container">
        <h2>Benefits</h2>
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
