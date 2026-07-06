import React from 'react';

/**
 * SectionTitle - A reusable section heading with optional badge, title, and subtitle.
 * Props: badge, title, subtitle
 */
function SectionTitle({ badge, title, subtitle }) {
  return (
    <div className="section-title">
      {badge && <span className="badge">{badge}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
