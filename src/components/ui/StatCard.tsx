import React from 'react';
import { Icon } from '@iconify/react';

interface StatCardProps {
  label: string;
  value: string | number;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: string;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  label, 
  value, 
  change, 
  changeType,
  icon 
}) => {
  const isIncrease = changeType === 'increase';
  
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-2">{label}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50">
          <Icon icon={icon} className="text-2xl text-red-500" />
        </div>
      </div>
      <div className="flex items-center gap-1">
        <span className={`text-sm font-medium ${isIncrease ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
        <span className="text-sm text-gray-500">from last month</span>
      </div>
    </div>
  );
};

