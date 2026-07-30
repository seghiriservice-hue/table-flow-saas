import { MetricComparison } from './analytics.model';
export interface DashboardMetrics {
  tenant_id: string;
  grossRevenue: MetricComparison;
  netRevenue: MetricComparison;
  totalOrders: MetricComparison;
  averageOrderValue: MetricComparison;
  generated_at: string;
}
