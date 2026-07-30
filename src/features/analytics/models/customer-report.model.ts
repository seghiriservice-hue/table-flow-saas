import { BaseReport } from './report.model';
export interface CustomerReport extends BaseReport {
  new_customers: number;
  repeat_customer_rate: number;
  average_lifetime_value: number;
}
