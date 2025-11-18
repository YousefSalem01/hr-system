import React from 'react';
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
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          showAddButton={showAddButton}
          onAddClick={onAddClick}
        />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
