import React from 'react';
import Button from './Button';

/**
 * Hero - The main hero/banner section of the website.
 * Props: none - uses static content with Button component
 */
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img src="/images/hero.jpg" alt="Beautiful tropical beach destination" />
      </div>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge">✈️ Your Journey Starts Here</div>
        <h1>
          Explore The World's <span>Most Beautiful</span> Places
        </h1>
        <p>
          Discover breathtaking destinations, curated experiences, and unforgettable
          adventures. Let us turn your travel dreams into reality.
        </p>

        <div className="hero-buttons">
          <Button text="Explore Destinations" variant="primary" />
          <Button text="Watch Video" variant="outline" />
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <h3>500+</h3>
            <p>Destinations</p>
          </div>
          <div className="hero-stat">
            <h3>10K+</h3>
            <p>Happy Travelers</p>
          </div>
          <div className="hero-stat">
            <h3>98%</h3>
            <p>Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
