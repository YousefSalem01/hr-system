import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { dashboardData } from '../data/dashboardData';
import { StatCard } from '../components/ui/StatCard';
import { ActivityCard } from '../components/ui/ActivityCard';
import { GenericTable } from '../components/ui/GenericTable';
import type { TableColumn, TableAction } from '../components/ui/GenericTable';

interface Employee {
  name: string;
  username: string;
  role: string;
  avatar: string;
}

export const Dashboard: React.FC = () => {
  const { welcomeSection, statsCards, departmentDistribution, recentActivities, employeesTable } = dashboardData;

  // Define table columns
  const employeeColumns: TableColumn<Employee>[] = [
    {
      key: 'employee',
      label: 'Employee',
      render: (employee) => (
        <div className="flex items-center gap-3">
          <img
            src={employee.avatar}
            alt={employee.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="text-sm font-medium text-gray-900">{employee.name}</div>
            <div className="text-xs text-gray-500">{employee.username}</div>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'Role',
      render: (employee) => (
        <span className="text-sm text-gray-700">{employee.role}</span>
      )
    }
  ];

  // Define table actions
  const employeeActions: TableAction<Employee>[] = [
    {
      icon: 'mdi:trash-can-outline',
      label: 'Delete employee',
      onClick: (employee) => console.log('Delete:', employee.name),
      color: 'text-gray-600'
    },
    {
      icon: 'mdi:pencil-outline',
      label: 'Edit employee',
      onClick: (employee) => console.log('Edit:', employee.name),
      color: 'text-gray-600'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Welcome Section */}
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{welcomeSection.title}</h1>
        <p className="text-sm md:text-base text-gray-600">{welcomeSection.subtitle}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statsCards.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Department Distribution and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Department Distribution */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">{departmentDistribution.title}</h3>
            <p className="text-xs md:text-sm text-gray-500">{departmentDistribution.description}</p>
          </div>
          
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={departmentDistribution.chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="percentage"
                >
                  {departmentDistribution.chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry: any) => (
                    <span className="text-sm text-gray-700">
                      {value} <span className="font-semibold">{entry.payload.percentage}%</span>
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-1">
          <ActivityCard 
            title={recentActivities.title}
            activities={recentActivities.items}
          />
        </div>
      </div>

      {/* Employees Table */}
      <GenericTable
        title={employeesTable.title}
        columns={employeeColumns}
        data={employeesTable.employees}
        actions={employeeActions}
        onViewAll={() => console.log('View all employees')}
        pagination={{
          enabled: true,
          pageSize: 5,
          pageSizeOptions: [5, 10, 20, 50]
        }}
      />
    </div>
  );
};
