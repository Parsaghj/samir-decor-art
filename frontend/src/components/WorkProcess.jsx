import React from 'react';

const WorkProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Surface Preparation",
      persianTitle: "آماده‌سازی",
      description: "Inspection, cleaning, repair of unsuitable areas, stabilization and preparation of the substrate."
    },
    {
      number: "02",
      title: "Base Layers",
      persianTitle: "لایه‌های پایه",
      description: "Application of the appropriate primer, base system and reinforcement where required according to the substrate."
    },
    {
      number: "03",
      title: "Final Layer",
      persianTitle: "لایه نهایی",
      description: "Application and refinement of the finishing microcement layers and creation of the desired surface character."
    },
    {
      number: "04",
      title: "Sealing & Protection",
      persianTitle: "آب‌بندی و محافظت",
      description: "Application of the appropriate final protective/sealing system and final inspection."
    }
  ];

  return (
    <section className="work-process">
      <div className="container">
        <h2>How We Build Your Surface</h2>
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
