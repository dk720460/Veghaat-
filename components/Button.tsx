
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  // Updated onClick signature to support React MouseEvent for better compatibility with event handlers
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, onClick, variant = 'primary', className = '', fullWidth = false, disabled = false 
}) => {
  const baseStyles = "py-3 px-6 rounded-xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-white shadow-lg shadow-green-200 hover:bg-green-700",
    secondary: "bg-secondary text-primary hover:bg-green-100",
    outline: "border-2 border-primary text-primary hover:bg-green-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
  };

  const width = fullWidth ? 'w-full' : '';
  const opacity = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button 
      onClick={disabled ? undefined : onClick}
      className={`${baseStyles} ${variants[variant]} ${width} ${opacity} ${className}`}
    >
      {children}
    </button>
  );
};
