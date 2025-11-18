import type { Employee, PayrollSummary } from '../types';

export const payrollSummary: PayrollSummary = {
  totalPayroll: 21750,
  processed: 2,
  pending: 1,
  employees: 4,
};

export const employeesData: Employee[] = [
  {
    id: '1',
    name: 'Olivia Rhye',
    month: '2024-01',
    basicSalary: 5000,
    allowances: 900,
    deductions: 500,
    netPay: 5500,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Liam Smith',
    month: '2024-01',
    basicSalary: 4500,
    allowances: 1000,
    deductions: 5000,
    netPay: 6000,
    status: 'On Leave',
  },
  {
    id: '3',
    name: 'Ava Johnson',
    month: '2024-01',
    basicSalary: 4500,
    allowances: 800,
    deductions: 5000,
    netPay: 7000,
    status: 'Active',
  },
  {
    id: '4',
    name: 'Noah Brown',
    month: '2024-01',
    basicSalary: 5500,
    allowances: 1200,
    deductions: 5000,
    netPay: 8000,
    status: 'Inactive',
  },
  {
    id: '5',
    name: 'Isabella Davis',
    month: '2024-01',
    basicSalary: 4800,
    allowances: 900,
    deductions: 5000,
    netPay: 9000,
    status: 'Active',
  },
];
