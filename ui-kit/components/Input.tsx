import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-neutral-500)]">
            {leftIcon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-2 rounded-lg border transition-all duration-200
            ${leftIcon ? 'pl-10' : ''}
            ${rightIcon ? 'pr-10' : ''}
            ${error 
              ? 'border-[var(--color-error)] focus:ring-2 focus:ring-[var(--color-error)] focus:border-[var(--color-error)]' 
              : 'border-[var(--color-neutral-300)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]'
            }
            focus:outline-none
            disabled:bg-[var(--color-neutral-100)] disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-neutral-500)]">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm text-[var(--color-neutral-500)]">{helperText}</p>
      )}
    </div>
  );
};
