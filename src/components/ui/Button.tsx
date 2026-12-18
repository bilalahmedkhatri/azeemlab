'use client';

import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'default';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-2xl border font-bold shadow-[0_5px_11px_#243a3024,0_12px_26px_#243a3014] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_9px_18px_#243a302b,0_18px_32px_#243a301a] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] motion-reduce:transform-none motion-reduce:transition-none';
  
  const variantStyles = {
    primary: 'border-[#a93f2b] bg-primary text-primary-foreground hover:border-[#963820] hover:bg-[#963820]',
    secondary: 'border-[#0b493e] bg-accent text-accent-foreground hover:border-[#073e34] hover:bg-accent-dark',
    outline: 'border-border bg-card text-foreground hover:border-[#d98971] hover:bg-[#fff0e9] hover:text-[#963820]',
    default: 'border-[#a93f2b] bg-primary text-primary-foreground hover:border-[#963820] hover:bg-[#963820]',
  };
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${classes} ${disabled ? 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none' : ''}`}
    >
      {children}
    </button>
  );
};
