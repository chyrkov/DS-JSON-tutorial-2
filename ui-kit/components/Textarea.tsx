import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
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
      <textarea
        className={`
          w-full px-4 py-2 rounded-lg border transition-all duration-200
          ${error 
            ? 'border-[var(--color-error)] focus:ring-2 focus:ring-[var(--color-error)] focus:border-[var(--color-error)]' 
            : 'border-[var(--color-neutral-300)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]'
          }
          focus:outline-none
          disabled:bg-[var(--color-neutral-100)] disabled:cursor-not-allowed
          resize-vertical
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-[var(--color-error)]">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm text-[var(--color-neutral-500)]">{helperText}</p>
      )}
    </div>
  );
};
