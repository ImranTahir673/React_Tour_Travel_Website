import React from 'react';

export interface ButtonProps {
  text: string;
  variant?: 'primary' | 'outline' | 'accent';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Button - A reusable button component with multiple style variants.
 */
const Button: React.FC<ButtonProps> = ({ text, variant = 'primary', onClick, type = 'button' }) => {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
};

export default Button;
