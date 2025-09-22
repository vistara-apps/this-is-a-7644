import React from 'react';

const Card = ({ 
  children, 
  variant = 'elevated', 
  className = '', 
  padding = 'md',
  ...props 
}) => {
  const baseClasses = "rounded-lg transition-all duration-200";
  
  const variants = {
    elevated: "bg-surface shadow-card hover:shadow-float",
    bordered: "bg-surface border border-white/20 hover:border-white/30",
    glass: "tea-card",
  };
  
  const paddings = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    none: "",
  };
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;