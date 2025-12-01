import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from '@iconify/react';
import Logo from '../../assets/logo/logo.svg';
import { ChipItem } from '../ui/ChipItem';

const navigation = [
  { name: 'Dashboard', href: '/', icon: 'mdi:view-dashboard-outline' },
  { name: 'Employees', href: '/employees', icon: 'mdi:account-group-outline' },
  { name: 'Attendance', href: '/attendance', icon: 'mdi:calendar-check-outline' },
  { name: 'Leaves list', href: '/leaves', icon: 'mdi:clipboard-list-outline' },
  { name: 'Payroll', href: '/payroll', icon: 'mdi:currency-usd' },
  { name: 'Advance', href: '/advance', icon: 'mdi:cash-multiple' },
  { name: 'Documents', href: '/documents', icon: 'mdi:file-document-outline' },
  { name: 'Departments', href: '/departments', icon: 'mdi:office-building-outline' },
];

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div 
      className={`bg-white flex flex-col h-full transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}
      style={{ borderRight: '1px solid #D5D7DA' }}
    >
      {/* Logo Section */}
      <div 
        className="flex items-center justify-between px-6 h-24 shrink-0"
        style={{ borderBottom: '1px solid #D5D7DA' }}
      >
        {!isCollapsed && (
          <div className="flex items-center">
            <img 
              src={Logo}
              alt="Company Logo" 
              className="w-12 h-12 object-contain"
            />
            <div className="w-12 h-12 bg-linear-to-br from-red-400 to-red-600 rounded-lg items-center justify-center hidden">
              <Icon icon="mdi:office-building" className="text-white text-2xl" />
            </div>

          </div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Icon 
            icon={isCollapsed ? "mdi:chevron-right" : "mdi:chevron-left"} 
            className="text-gray-600 text-xl" 
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 py-6 space-y-1 overflow-y-auto ${isCollapsed ? 'px-4' : 'px-0'}`}>
        {navigation.map((item) => (
          <ChipItem
            key={item.name}
            name={item.name}
            href={item.href}
            icon={item.icon}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>

      {/* Settings and Logout */}
      <div 
        className="px-4 py-4 space-y-1 shrink-0"
        style={{ borderTop: '1px solid #D5D7DA' }}
      >
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
              isActive
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-700 hover:bg-gray-50'
            } ${isCollapsed ? 'justify-center' : ''}`
          }
        >
          <Icon 
            icon="mdi:cog-outline" 
            className={`text-xl text-gray-600 shrink-0 group-hover:text-gray-900 ${isCollapsed ? '' : 'mr-3'}`}
          />
          {!isCollapsed && <span>Settings</span>}
        </NavLink>
        
        <button
          onClick={() => console.log('Logout clicked')}
          className={`w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group ${isCollapsed ? 'justify-center' : ''}`}
        >
          <Icon 
            icon="mdi:logout" 
            className={`text-xl shrink-0 ${isCollapsed ? '' : 'mr-3'}`}
          />
          {!isCollapsed && <span>Log out</span>}
        </button>
      </div>
    </div>
  );
};
