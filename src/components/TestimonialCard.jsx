import React from 'react';

/**
 * TestimonialCard - A reusable card displaying a customer testimonial.
 * Props: name, role, initials, rating, quote
 */
function TestimonialCard({ name, role, initials, rating, quote }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars">
        {Array.from({ length: rating }, (_, i) => (
          <span key={i}>⭐</span>
        ))}
      </div>
      <blockquote>"{quote}"</blockquote>
      <div className="testimonial-author">
        <div className="testimonial-avatar">{initials}</div>
        <div className="testimonial-author-info">
          <h4>{name}</h4>
          <p>{role}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
