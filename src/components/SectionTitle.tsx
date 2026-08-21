import React from 'react';

export interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
}

/**
 * SectionTitle - A reusable section heading with optional badge, title, and subtitle.
 */
const SectionTitle: React.FC<SectionTitleProps> = ({ badge, title, subtitle }) => {
  return (
    <div className="section-title">
      {badge && <span className="badge">{badge}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
