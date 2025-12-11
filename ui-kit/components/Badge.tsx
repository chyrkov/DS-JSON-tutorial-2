import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const variants = {
    default: 'bg-[var(--color-neutral-200)] text-[var(--color-neutral-800)]',
    primary: 'bg-[var(--color-blue-100)] text-[var(--color-blue-700)]',
    success: 'bg-[var(--color-green-100)] text-[var(--color-green-700)]',
    warning: 'bg-[var(--color-yellow-100)] text-[var(--color-yellow-700)]',
    error: 'bg-[var(--color-red-100)] text-[var(--color-red-700)]',
    neutral: 'bg-[var(--color-neutral-100)] text-[var(--color-neutral-700)]',
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };
  
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};
