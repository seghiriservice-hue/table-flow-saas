import { BaseReport, TimeSeriesDataPoint } from './report.model';
export interface SalesReport extends BaseReport {
  gross_revenue: number;
  net_revenue: number;
  total_taxes: number;
  total_discounts: number;
  total_refunds: number;
  total_orders: number;
  average_order_value: number;
  revenue_by_day: TimeSeriesDataPoint[];
}
