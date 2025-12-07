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

const getStatusStyles = (status: Activity['status']) => {
  switch (status) {
    case 'Approved':
      return {
        backgroundColor: '#ECFDF3',
        color: '#059669',
      };
    case 'Pending':
      return {
        backgroundColor: '#FFFAEB',
        color: '#D97706',
      };
    case 'Rejected':
      return {
        backgroundColor: '#FEF3F2',
        color: '#DC2626',
      };
    default:
      return {
        backgroundColor: '#F3F4F6',
        color: '#4B5563',
      };
  }
};

export const ActivityCard: React.FC<ActivityCardProps> = ({ title, activities }) => {
  return (
    <div className="bg-white rounded-3xl border border-[#F5F5F5] p-6 flex flex-col">
      <h3 className="text-lg font-semibold text-[#1F2121] mb-4">{title}</h3>
      
      <div className="w-full">
        {activities.map((activity, index) => {
          const statusStyles = getStatusStyles(activity.status);

          return (
            <div
              key={index}
              className="flex items-center justify-between py-4 border-b border-[#F5F5F5] last:border-b-0"
            >
              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <span className="text-sm font-semibold text-[#1F2121] truncate">
                  {activity.name}
                </span>
                <span className="text-xs text-[#626C7C] truncate">
                  {activity.type}
                </span>
              </div>

              <span
                className="inline-flex items-center justify-center text-xs font-medium whitespace-nowrap"
                style={{
                  ...statusStyles,
                  borderRadius: '16px',
                  paddingTop: '2px',
                  paddingBottom: '2px',
                  paddingLeft: '8px',
                  paddingRight: '8px',
                  minWidth: '71px',
                  height: '22px',
                }}
              >
                {activity.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

