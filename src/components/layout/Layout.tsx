import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  showAddButton?: boolean;
  onAddClick?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  showAddButton = false,
  onAddClick
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Hidden on mobile, shown with overlay */}
      <Sidebar 
        isMobileMenuOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />
      
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-opacity-30 z-30 lg:hidden backdrop-blur-md"
          onClick={closeMobileMenu}
        />
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          showAddButton={showAddButton}
          onAddClick={onAddClick}
          onMenuClick={toggleMobileMenu}
        />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
