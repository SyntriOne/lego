import React from 'react';

interface ButtonProps {
  text: string;
  href?: string;
  className?: string;
  variant?: 'filled' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  text, 
  href = "tel:5596054883", 
  className = "", 
  variant = 'filled',
  fullWidth = false 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded transition-colors duration-200 py-3 px-8 text-lg shadow-md";
  const variantStyles = variant === 'filled' 
    ? "bg-primary text-white hover:bg-primary-hover" 
    : "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white";
  const widthStyles = fullWidth ? "w-full" : "";

  return (
    <a 
      href={href} 
      className={`${baseStyles} ${variantStyles} ${widthStyles} ${className}`}
    >
      {text}
    </a>
  );
};