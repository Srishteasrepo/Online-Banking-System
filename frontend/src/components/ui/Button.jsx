import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({ children, onClick, type = 'button', variant = 'primary', fullWidth = false, disabled = false, isLoading = false, className = '' }) => {
  const baseClass = 'btn';
  const variantClass = variant === 'danger' ? 'danger' : '';
  const widthClass = fullWidth ? 'full-width' : '';
  
  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled || isLoading}
      className={`${baseClass} ${variantClass} ${widthClass} ${className}`.trim()}
    >
      {isLoading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
};
