import React from 'react';
import { Icon } from '@iconify/react';

interface Employee {
  name: string;
  username: string;
  role: string;
  avatar: string;
}

interface EmployeeTableProps {
  title: string;
  employees: Employee[];
  onViewAll?: () => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({ 
  title, 
  employees,
  onViewAll 
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {onViewAll && (
          <button 
            onClick={onViewAll}
            className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
          >
            View All
          </button>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Employee
              </th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <Icon icon="mdi:help-circle-outline" className="inline-block text-base" />
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr 
                key={index} 
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                      <div className="text-xs text-gray-500">{employee.username}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-700">{employee.role}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Delete employee"
                    >
                      <Icon icon="mdi:trash-can-outline" className="text-lg text-gray-600" />
                    </button>
                    <button 
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Edit employee"
                    >
                      <Icon icon="mdi:pencil-outline" className="text-lg text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

