import 'server-only';
import { MetricCalculationException } from '@/utils/analytics-exceptions';

export class KpiService {
  calculateGrossRevenue(orders: any[]): number {
    return orders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);
  }
  calculateNetRevenue(orders: any[], refunds: any[]): number {
    const gross = this.calculateGrossRevenue(orders);
    const tax = orders.reduce((sum, o) => sum + (Number(o.tax_total) || 0), 0);
    const ref = refunds.filter(r => r.status === 'PROCESSED').reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    return gross - tax - ref;
  }
  calculateAverageOrderValue(orders: any[]): number {
    if (orders.length === 0) return 0;
    return this.calculateGrossRevenue(orders) / orders.length;
  }
  calculateKitchenPrepTime(tickets: any[]): number {
    const completed = tickets.filter(t => t.status === 'COMPLETED' && t.completed_at);
    if (completed.length === 0) return 0;
    const totalMs = completed.reduce((sum, t) => {
       return sum + (new Date(t.completed_at).getTime() - new Date(t.created_at).getTime());
    }, 0);
    return (totalMs / completed.length) / 60000; // minutes
  }
}
export const kpiService = new KpiService();
