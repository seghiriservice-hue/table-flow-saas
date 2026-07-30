import { BaseReport } from './report.model';
export interface EmployeeReport extends BaseReport {
  total_hours_worked: number;
  sales_per_employee: Record<string, number>;
}
