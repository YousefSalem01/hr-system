import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from '@iconify/react';

interface ChipItemProps {
  name: string;
  href: string;
  icon: string;
  isCollapsed?: boolean;
}

export const ChipItem: React.FC<ChipItemProps> = ({ 
  name, 
  href, 
  icon, 
  isCollapsed = false 
}) => {
  return (
    <NavLink
      to={href}
      end={href === '/'}
      className={({ isActive }) =>
        `relative flex items-center text-sm font-medium rounded-lg transition-all duration-200 group ${
          isActive
            ? 'bg-[#EF4444] text-white shadow-md'
            : 'text-[#4B5563] hover:bg-[#FEF2F2] hover:text-[#EF4444]'
        } ${isCollapsed ? 'justify-center w-12 h-12 mx-auto' : 'w-48 h-[50px] px-4'}`
      }
      style={!isCollapsed ? { marginLeft: '24px' } : {}}
    >
      {({ isActive }) => (
        <>
          {/* Red indicator for active item */}
          {isActive && !isCollapsed && (
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#EF4444] rounded-full"
              style={{ marginLeft: '-12px' }}
            />
          )}
          
          <Icon 
            icon={icon} 
            className={`text-xl shrink-0 transition-colors ${
              isActive ? 'text-white' : 'text-[#6B7280] group-hover:text-[#EF4444]'
            } ${isCollapsed ? '' : 'mr-3'}`}
          />
          {!isCollapsed && (
            <span className="whitespace-nowrap">{name}</span>
          )}
        </>
      )}
    </NavLink>
  );
};

