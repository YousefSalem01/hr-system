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
    <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className="flex-1">
          <p className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">{label}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-red-50 shrink-0">
          <Icon icon={icon} className="text-xl md:text-2xl text-red-500" />
        </div>
      </div>
      <div className="flex items-center gap-1 flex-wrap">
        <span className={`text-xs md:text-sm font-medium ${isIncrease ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
        <span className="text-xs md:text-sm text-gray-500">from last month</span>
      </div>
    </div>
  );
};

