'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md'
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const hoverClasses = hover 
    ? 'hover:-translate-y-1 hover:border-[#c8d9ce] hover:shadow-[0_18px_36px_#243a3029]'
    : '';

  const baseClasses = `rounded-[22px] border border-border bg-card text-card-foreground shadow-[inset_0_1px_0_#fff,0_7px_18px_#243a301a] transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transform-none motion-reduce:transition-none ${paddingStyles[padding]} ${hoverClasses} ${className}`;

  return <div className={baseClasses}>{children}</div>;
};
