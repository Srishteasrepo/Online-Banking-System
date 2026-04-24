import React from 'react';

export const Input = ({ label, id, type = 'text', value, onChange, placeholder, required = false, className = '' }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="input-field"
      />
    </div>
  );
};
