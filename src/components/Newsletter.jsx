import React from 'react';
import Button from './Button';

/**
 * Newsletter - A call-to-action section for email subscriptions.
 * No props - self-contained component using the Button reusable component.
 */
function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <h2>Ready For Your Next Adventure?</h2>
          <p>
            Subscribe to our newsletter and get exclusive travel deals,
            insider tips, and destination guides delivered to your inbox.
          </p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
            />
            <Button text="Subscribe" variant="accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
