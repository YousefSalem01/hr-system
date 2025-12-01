import React, { useState } from 'react';
import { Icon } from '@iconify/react';

export interface TableColumn<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface TableAction<T> {
  icon: string;
  label: string;
  onClick: (item: T) => void;
  color?: string;
}

interface GenericTableProps<T> {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  actions?: TableAction<T>[];
  onViewAll?: () => void;
  pagination?: {
    enabled: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
  };
}

export const GenericTable = <T extends Record<string, any>>({
  title,
  columns,
  data,
  actions,
  onViewAll,
  pagination = { enabled: false, pageSize: 10, pageSizeOptions: [5, 10, 20, 50] }
}: GenericTableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(pagination.pageSize || 10);

  // Calculate pagination
  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = pagination.enabled ? data.slice(startIndex, endIndex) : data;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
            currentPage === i
              ? 'bg-red-500 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }
    
    return pages;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
      {/* Header */}
      {(title || onViewAll) && (
        <div className="flex items-center justify-between mb-4 md:mb-6">
          {title && <h3 className="text-base md:text-lg font-semibold text-gray-900">{title}</h3>}
          {onViewAll && (
            <button 
              onClick={onViewAll}
              className="text-xs md:text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
            >
              View All
            </button>
          )}
        </div>
      )}
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider text-${column.align || 'left'}`}
                >
                  {column.label}
                </th>
              ))}
              {actions && actions.length > 0 && (
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr 
                key={index} 
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
              >
                {columns.map((column) => (
                  <td 
                    key={column.key} 
                    className={`py-4 px-4 text-${column.align || 'left'}`}
                  >
                    {column.render ? column.render(item) : item[column.key]}
                  </td>
                ))}
                {actions && actions.length > 0 && (
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {actions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          onClick={() => action.onClick(item)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          aria-label={action.label}
                        >
                          <Icon 
                            icon={action.icon} 
                            className={`text-lg ${action.color || 'text-gray-600'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.enabled && data.length > 0 && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4 md:mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs md:text-sm text-gray-600 whitespace-nowrap">Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="px-2 md:px-3 py-1 border border-gray-300 rounded-lg text-xs md:text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              {pagination.pageSizeOptions?.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span className="text-xs md:text-sm text-gray-600 whitespace-nowrap">
              Showing {startIndex + 1} to {Math.min(endIndex, data.length)} of {data.length}
            </span>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 md:p-2 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon icon="mdi:chevron-left" className="text-lg md:text-xl" />
            </button>
            
            <div className="hidden sm:flex items-center gap-1 md:gap-2">
              {renderPageNumbers()}
            </div>
            
            <div className="sm:hidden text-xs text-gray-600 px-2">
              {currentPage} / {totalPages}
            </div>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 md:p-2 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon icon="mdi:chevron-right" className="text-lg md:text-xl" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


