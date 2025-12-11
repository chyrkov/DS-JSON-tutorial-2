import React from 'react';

interface NavbarProps {
  logo?: React.ReactNode;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  leftContent,
  rightContent,
  className = '',
}) => {
  return (
    <nav className={`bg-white border-b border-[var(--color-neutral-200)] ${className}`}>
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left section */}
          <div className="flex items-center space-x-8">
            {logo && <div className="flex-shrink-0">{logo}</div>}
            {leftContent && <div>{leftContent}</div>}
          </div>
          
          {/* Right section */}
          {rightContent && (
            <div className="flex items-center space-x-4">
              {rightContent}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
