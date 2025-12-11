import React from 'react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: string;
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = '/',
  className = '',
}) => {
  return (
    <nav className={`flex ${className}`} aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            {index > 0 && (
              <span className="mx-2 text-[var(--color-neutral-400)]">{separator}</span>
            )}
            {item.href ? (
              <a
                href={item.href}
                className="text-sm font-medium text-[var(--color-primary)] hover:underline"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-sm font-medium text-[var(--color-neutral-500)]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
