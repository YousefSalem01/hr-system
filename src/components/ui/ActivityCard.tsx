import React from 'react';

interface Activity {
  name: string;
  type: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface ActivityCardProps {
  title: string;
  activities: Activity[];
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ title, activities }) => {
  const getStatusColor = (status: Activity['status']) => {
    switch (status) {
      case 'Approved':
        return 'text-green-600 bg-green-50';
      case 'Pending':
        return 'text-orange-600 bg-orange-50';
      case 'Rejected':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
      <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">{title}</h3>
      <div className="space-y-3 md:space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between py-2 md:py-3 border-b border-gray-100 last:border-0 gap-3"
          >
            <div className="flex-1 min-w-0">
              <h4 className="text-xs md:text-sm font-semibold text-gray-900 truncate">{activity.name}</h4>
              <p className="text-xs text-gray-500 mt-1 truncate">{activity.type}</p>
            </div>
            <span 
              className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(activity.status)}`}
            >
              {activity.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

