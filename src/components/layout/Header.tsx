import React, { useEffect } from 'react';
import { Icon } from '@iconify/react';

interface HeaderProps {
  showAddButton?: boolean;
  onAddClick?: () => void;
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  showAddButton = false,
  onAddClick,
  onMenuClick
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
      <div className="flex items-center justify-between h-full px-4 md:px-6 lg:px-10 py-4">
        {/* Left: Mobile Menu + Company Name */}
        <div className="flex items-center gap-3">
          {/* Hamburger Menu Button - Mobile Only */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <Icon icon="mdi:menu" className="text-gray-700 text-2xl" />
          </button>
        </div>

        {/* Center/Right: Actions Section */}
        <div className="flex items-center gap-2 md:gap-4">
          {showAddButton && (
            <button 
              onClick={onAddClick}
              className="hidden sm:flex px-3 md:px-4 py-2 bg-red-500 text-white text-xs md:text-sm font-medium rounded-lg hover:bg-red-600 transition-colors items-center"
            >
              <Icon icon="mdi:plus" className="text-lg mr-1" />
              <span className="hidden md:inline">Add Payroll</span>
              <span className="md:hidden">Add</span>
            </button>
          )}

          {/* Notification Bell */}
          <button 
            className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center hover:bg-red-600 rounded-full transition-colors shrink-0"
            style={{ background: "var(--Brand-500, #EA4B49)" }}
            aria-label="Notifications"
          >
            <Icon icon="mdi:bell-outline" className="text-white text-lg md:text-xl" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2 md:gap-3 ml-1 md:ml-2">
            <img
              src="https://ui-avatars.com/api/?name=Mohamed+Ali&background=3b82f6&color=fff"
              alt="Mohamed Ali"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border-2 border-gray-100 shrink-0"
            />
            <div className="text-left hidden sm:block">
              <div className="text-xs md:text-sm font-semibold text-gray-900">Mohamed Ali</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
