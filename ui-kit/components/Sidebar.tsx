'use client';
import React, { useState } from 'react';

interface SidebarItem {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  badge?: string | number;
}

interface SidebarProps {
  items: SidebarItem[];
  logo?: React.ReactNode;
  footer?: React.ReactNode;
  collapsible?: boolean;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  logo,
  footer,
  collapsible = false,
  className = '',
}) => {
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <aside
      className={`
        ${collapsed ? 'w-20' : 'w-64'}
        bg-white border-r border-[var(--color-neutral-200)]
        transition-all duration-300
        flex flex-col
        ${className}
      `}
    >
      {/* Logo */}
      {logo && (
        <div className="p-6 border-b border-[var(--color-neutral-200)] flex items-center justify-between">
          {!collapsed && logo}
          {collapsible && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-[var(--color-neutral-100)] text-[var(--color-neutral-600)]"
            >
              {collapsed ? '→' : '←'}
            </button>
          )}
        </div>
      )}
      
      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                onClick={item.onClick}
                className={`
                  flex items-center px-4 py-3 rounded-lg text-sm font-medium
                  transition-colors
                  ${item.active
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-neutral-700)] hover:bg-[var(--color-neutral-100)]'
                  }
                  ${collapsed ? 'justify-center' : 'justify-between'}
                `}
              >
                <div className="flex items-center">
                  {item.icon && <span className={collapsed ? '' : 'mr-3'}>{item.icon}</span>}
                  {!collapsed && <span>{item.label}</span>}
                </div>
                {!collapsed && item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-[var(--color-red-500)] text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      
      {/* Footer */}
      {footer && !collapsed && (
        <div className="p-4 border-t border-[var(--color-neutral-200)]">
          {footer}
        </div>
      )}
    </aside>
  );
};
