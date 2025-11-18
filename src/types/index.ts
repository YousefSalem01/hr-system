export interface Employee {
  id: string;
  name: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netPay: number;
  status: 'Active' | 'On Leave' | 'Inactive';
}

export interface PayrollSummary {
  totalPayroll: number;
  processed: number;
  pending: number;
  employees: number;
}
