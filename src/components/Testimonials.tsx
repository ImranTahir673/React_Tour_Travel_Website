import React from 'react';
import SectionTitle from './SectionTitle';
import TestimonialCard from './TestimonialCard';
import { Testimonial } from '../types';

export interface TestimonialsProps {
  testimonials: Testimonial[];
}

/**
 * Testimonials - Section displaying customer reviews.
 * Demonstrates prop drilling: App -> Testimonials -> TestimonialCard
 */
const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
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
};

export default Testimonials;
