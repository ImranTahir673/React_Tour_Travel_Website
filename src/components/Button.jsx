import React from 'react';

/**
 * Button - A reusable button component with multiple style variants.
 * Props: text, variant ('primary' | 'outline' | 'accent'), onClick, type
 */
function Button({ text, variant = 'primary', onClick, type = 'button' }) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
}

export default Button;
