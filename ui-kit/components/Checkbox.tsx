import React from 'react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="flex items-start">
      <div className="flex items-center h-5">
        <input
          type="checkbox"
          className={`
            w-4 h-4 rounded border-[var(--color-neutral-300)]
            text-[var(--color-primary)]
            focus:ring-2 focus:ring-[var(--color-primary)]
            transition-colors duration-200
            cursor-pointer
            disabled:cursor-not-allowed disabled:opacity-50
            ${className}
          `}
          {...props}
        />
      </div>
      {label && (
        <div className="ml-3">
          <label className="text-sm text-[var(--color-neutral-700)] cursor-pointer">
            {label}
          </label>
          {error && (
            <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
          )}
        </div>
      )}
    </div>
  );
};
