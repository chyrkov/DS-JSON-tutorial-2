import React from 'react';

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({
  label,
  className = '',
  ...props
}) => {
  return (
    <div className="flex items-center">
      <input
        type="radio"
        className={`
          w-4 h-4 border-[var(--color-neutral-300)]
          text-[var(--color-primary)]
          focus:ring-2 focus:ring-[var(--color-primary)]
          transition-colors duration-200
          cursor-pointer
          disabled:cursor-not-allowed disabled:opacity-50
          ${className}
        `}
        {...props}
      />
      {label && (
        <label className="ml-2 text-sm text-[var(--color-neutral-700)] cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
};

interface RadioGroupProps {
  children: React.ReactNode;
  label?: string;
  error?: string;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  children,
  label,
  error,
  className = '',
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-2">
          {label}
        </label>
      )}
      <div className="space-y-2">
        {children}
      </div>
      {error && (
        <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
      )}
    </div>
  );
};
