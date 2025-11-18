import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Dashboard } from '../pages/Dashboard';
import { Payroll } from '../pages/Payroll';
import { Employees } from '../pages/Employees';
import { Attendance } from '../pages/Attendance';
import { Leaves } from '../pages/Leaves';
import { Advance } from '../pages/Advance';
import { Documents } from '../pages/Documents';
import { Departments } from '../pages/Departments';
import { Settings } from '../pages/Settings';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Layout>
            <Dashboard />
          </Layout>
        } 
      />
      <Route 
        path="/employees" 
        element={
          <Layout>
            <Employees />
          </Layout>
        } 
      />
      <Route 
        path="/attendance" 
        element={
          <Layout>
            <Attendance />
          </Layout>
        } 
      />
      <Route 
        path="/leaves" 
        element={
          <Layout>
            <Leaves />
          </Layout>
        } 
      />
      <Route 
        path="/payroll" 
        element={
          <Layout 
            showAddButton={true}
            onAddClick={() => console.log('Add Payroll clicked')}
          >
            <Payroll />
          </Layout>
        } 
      />
      <Route 
        path="/advance" 
        element={
          <Layout>
            <Advance />
          </Layout>
        } 
      />
      <Route 
        path="/documents" 
        element={
          <Layout>
            <Documents />
          </Layout>
        } 
      />
      <Route 
        path="/departments" 
        element={
          <Layout>
            <Departments />
          </Layout>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <Layout>
            <Settings />
          </Layout>
        } 
      />
    </Routes>
  );
};
