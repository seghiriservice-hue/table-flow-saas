import 'server-only';
import { AnalyticsRepository } from '../repositories/analytics.repository';
import { SalesReportRepository } from '../repositories/sales-report.repository';
import { kpiService } from './kpi.service';
import { comparisonService } from './comparison.service';
import { DashboardMetrics } from '../models/dashboard-metric.model';
import { InvalidDateRangeException } from '@/utils/analytics-exceptions';

const analyticsRepo = new AnalyticsRepository();
const salesRepo = new SalesReportRepository();

export class AnalyticsService {
  async getDashboardMetrics(tenantId: string, currentStart: string, currentEnd: string, prevStart: string, prevEnd: string): Promise<DashboardMetrics> {
    if (new Date(currentStart) > new Date(currentEnd)) {
      throw new InvalidDateRangeException('Start date must be before end date');
    }
    
    // Fetch Current Period
    const currentOrders = await analyticsRepo.getRawOrderMetrics(tenantId, currentStart, currentEnd);
    const currentRefunds = await salesRepo.getRefundMetrics(tenantId, currentStart, currentEnd);
    
    // Fetch Previous Period
    const prevOrders = await analyticsRepo.getRawOrderMetrics(tenantId, prevStart, prevEnd);
    const prevRefunds = await salesRepo.getRefundMetrics(tenantId, prevStart, prevEnd);
    
    // Compute KPIs
    const currGross = kpiService.calculateGrossRevenue(currentOrders);
    const prevGross = kpiService.calculateGrossRevenue(prevOrders);
    
    const currNet = kpiService.calculateNetRevenue(currentOrders, currentRefunds);
    const prevNet = kpiService.calculateNetRevenue(prevOrders, prevRefunds);
    
    const currAOV = kpiService.calculateAverageOrderValue(currentOrders);
    const prevAOV = kpiService.calculateAverageOrderValue(prevOrders);
    
    return {
      tenant_id: tenantId,
      grossRevenue: comparisonService.compare(currGross, prevGross),
      netRevenue: comparisonService.compare(currNet, prevNet),
      totalOrders: comparisonService.compare(currentOrders.length, prevOrders.length),
      averageOrderValue: comparisonService.compare(currAOV, prevAOV),
      generated_at: new Date().toISOString()
    };
  }
}
export const analyticsService = new AnalyticsService();
