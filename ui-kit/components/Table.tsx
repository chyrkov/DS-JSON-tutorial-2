import React from 'react';

interface Column {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

interface TableProps {
  columns: Column[];
  data: any[];
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  className?: string;
}

export const Table: React.FC<TableProps> = ({
  columns,
  data,
  striped = false,
  hoverable = true,
  bordered = true,
  className = '',
}) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-[var(--color-neutral-200)]">
        <thead className="bg-[var(--color-neutral-100)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`
                  px-6 py-3 text-xs font-semibold text-[var(--color-neutral-700)] uppercase tracking-wider
                  ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
                `}
                style={column.width ? { width: column.width } : {}}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          className={`
            bg-white divide-y divide-[var(--color-neutral-200)]
            ${bordered ? 'border border-[var(--color-neutral-200)]' : ''}
          `}
        >
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`
                ${striped && rowIndex % 2 === 1 ? 'bg-[var(--color-neutral-50)]' : ''}
                ${hoverable ? 'hover:bg-[var(--color-neutral-100)] transition-colors' : ''}
              `}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`
                    px-6 py-4 text-sm text-[var(--color-neutral-800)]
                    ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
                  `}
                >
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
