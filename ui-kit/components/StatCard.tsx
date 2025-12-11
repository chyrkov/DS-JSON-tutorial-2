import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  trend = 'neutral',
  className = '',
}) => {
  const trendColors = {
    up: 'text-[var(--color-success)]',
    down: 'text-[var(--color-error)]',
    neutral: 'text-[var(--color-neutral-500)]',
  };
  
  return (
    <div className={`bg-white p-6 rounded-lg border border-[var(--color-neutral-200)] hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[var(--color-neutral-600)]">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--color-neutral-900)]">{value}</p>
          {change !== undefined && (
            <div className={`mt-2 flex items-center text-sm ${trendColors[trend]}`}>
              {trend === 'up' && <span className="mr-1">↑</span>}
              {trend === 'down' && <span className="mr-1">↓</span>}
              <span>{Math.abs(change)}%</span>
              <span className="ml-1 text-[var(--color-neutral-500)]">vs last period</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="ml-4 p-3 bg-[var(--color-blue-100)] rounded-lg text-[var(--color-primary)]">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
