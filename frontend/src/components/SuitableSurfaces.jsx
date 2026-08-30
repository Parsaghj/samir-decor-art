import React from 'react';

const SuitableSurfaces = () => {
  const surfaces = [
    "MDF",
    "Prepared Wood",
    "Properly Prepared Metal",
    "Stone",
    "Brick",
    "Tile",
    "Ceramic",
    "Plastered Wall",
    "Wall Covering / Drywall",
    "Plaster",
    "Concrete"
  ];

  return (
    <section className="suitable-surfaces">
      <div className="container">
        <h2>Suitable Surfaces</h2>
        <div className="surfaces-grid">
          {surfaces.map((surface, index) => (
            <div key={index} className="surface-item">
              {surface}
            </div>
          ))}
        </div>
        <p className="surfaces-note">
          "The substrate must be dry, clean, sound, stable, and free from active cracks before application."
        </p>
      </div>
    </section>
  );
};

export default SuitableSurfaces;
