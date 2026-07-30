import { BaseReport } from './report.model';
export interface FinancialReport extends BaseReport {
  gross_profit: number;
  net_profit_estimate: number;
  food_cost_percentage: number;
  payment_success_rate: number;
}
