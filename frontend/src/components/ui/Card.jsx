import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`glass-panel ${className}`}>
      {children}
    </div>
  );
};
