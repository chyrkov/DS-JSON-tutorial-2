import React from 'react';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  children,
  variant = 'info',
  title,
  onClose,
  className = '',
}) => {
  const variants = {
    info: {
      bg: 'bg-[var(--color-blue-100)]',
      border: 'border-[var(--color-blue-500)]',
      text: 'text-[var(--color-blue-800)]',
      icon: 'ℹ️',
    },
    success: {
      bg: 'bg-[var(--color-green-100)]',
      border: 'border-[var(--color-green-500)]',
      text: 'text-[var(--color-green-800)]',
      icon: '✓',
    },
    warning: {
      bg: 'bg-[var(--color-yellow-100)]',
      border: 'border-[var(--color-yellow-500)]',
      text: 'text-[var(--color-yellow-800)]',
      icon: '⚠',
    },
    error: {
      bg: 'bg-[var(--color-red-100)]',
      border: 'border-[var(--color-red-500)]',
      text: 'text-[var(--color-red-800)]',
      icon: '✕',
    },
  };
  
  const style = variants[variant];
  
  return (
    <div
      className={`
        ${style.bg} ${style.border} ${style.text}
        border-l-4 p-4 rounded-lg
        ${className}
      `}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 text-xl mr-3">
          {style.icon}
        </div>
        <div className="flex-1">
          {title && (
            <h3 className="font-semibold mb-1">{title}</h3>
          )}
          <div className="text-sm">{children}</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 ml-3 text-lg opacity-70 hover:opacity-100 transition-opacity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};
