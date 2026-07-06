import React from 'react';
import SectionTitle from './SectionTitle';
import TestimonialCard from './TestimonialCard';

/**
 * Testimonials - Section displaying customer reviews.
 * Props: testimonials (array of testimonial objects)
 * Demonstrates prop drilling: App -> Testimonials -> TestimonialCard
 */
function Testimonials({ testimonials }) {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <SectionTitle
          badge="Testimonials"
          title="What Travelers Say"
          subtitle="Real stories from real travelers who experienced unforgettable journeys with us."
        />
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              initials={testimonial.initials}
              rating={testimonial.rating}
              quote={testimonial.quote}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
