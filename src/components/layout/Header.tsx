import React, { useEffect } from 'react';
import { Icon } from '@iconify/react';

interface HeaderProps {
  showAddButton?: boolean;
  onAddClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  showAddButton = false,
  onAddClick
}) => {
  // Handle Cmd/Ctrl + F keyboard shortcut
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.getElementById('header-search');
        searchInput?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <header className="bg-white shrink-0" style={{ borderBottom: '1px solid #D5D7DA', height: '96px' }}>
      <div className="flex items-center justify-between h-full px-10 py-4">
        {/* Left: Company Name */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-[#EF4444]">Specialists Tax Consultancy</h1>
        </div>

        {/* Center/Right: Actions Section */}
        <div className="flex items-center gap-4">
          {showAddButton && (
            <button 
              onClick={onAddClick}
              className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-colors flex items-center"
            >
              <Icon icon="mdi:plus" className="text-lg mr-1" />
              Add Payroll
            </button>
          )}

          {/* Notification Bell */}
          <button 
            className="relative w-10 h-10 flex items-center justify-center hover:bg-red-600 rounded-full transition-colors"
            style={{ background: "var(--Brand-500, #EA4B49)" }}
            aria-label="Notifications"
          >
            <Icon icon="mdi:bell-outline" className="text-white text-xl" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 ml-2">
            <img
              src="https://ui-avatars.com/api/?name=Mohamed+Ali&background=3b82f6&color=fff"
              alt="Mohamed Ali"
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
            />
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">Mohamed Ali</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
