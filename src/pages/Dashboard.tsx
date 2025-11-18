import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { dashboardData } from '../data/dashboardData';
import { StatCard } from '../components/ui/StatCard';
import { ActivityCard } from '../components/ui/ActivityCard';
import { EmployeeTable } from '../components/ui/EmployeeTable';

export const Dashboard: React.FC = () => {
  const { welcomeSection, statsCards, departmentDistribution, recentActivities, employeesTable } = dashboardData;

  return (
    <div className="space-y-6 p-8">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{welcomeSection.title}</h1>
        <p className="text-gray-600">{welcomeSection.subtitle}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Distribution */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{departmentDistribution.title}</h3>
            <p className="text-sm text-gray-500">{departmentDistribution.description}</p>
          </div>
          
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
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
      <EmployeeTable
        title={employeesTable.title}
        employees={employeesTable.employees}
        onViewAll={() => console.log('View all employees')}
      />
    </div>
  );
};
