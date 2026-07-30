import 'server-only';
import { SalesReport } from '../models/sales-report.model';
import { AnalyticsRepository } from '../repositories/analytics.repository';
import { SalesReportRepository } from '../repositories/sales-report.repository';
import { kpiService } from './kpi.service';
import { trendService } from './trend.service';
import { ExportGenerationException, ReportGenerationException } from '@/utils/analytics-exceptions';

const analyticsRepo = new AnalyticsRepository();
const salesRepo = new SalesReportRepository();

export class ReportService {
  async generateSalesReport(tenantId: string, startDate: string, endDate: string): Promise<SalesReport> {
     try {
       const orders = await analyticsRepo.getRawOrderMetrics(tenantId, startDate, endDate);
       const refunds = await salesRepo.getRefundMetrics(tenantId, startDate, endDate);
       
       return {
         tenant_id: tenantId,
         report_type: 'CUSTOM',
         start_date: startDate,
         end_date: endDate,
         generated_at: new Date().toISOString(),
         gross_revenue: kpiService.calculateGrossRevenue(orders),
         net_revenue: kpiService.calculateNetRevenue(orders, refunds),
         total_taxes: orders.reduce((sum, o) => sum + (Number(o.tax_total) || 0), 0),
         total_discounts: orders.reduce((sum, o) => sum + (Number(o.discount_total) || 0), 0),
         total_refunds: refunds.filter(r => r.status === 'PROCESSED').reduce((sum, r) => sum + (Number(r.amount) || 0), 0),
         total_orders: orders.length,
         average_order_value: kpiService.calculateAverageOrderValue(orders),
         revenue_by_day: trendService.generateDailyTimeSeries(orders, 'created_at', 'total_amount')
       };
     } catch (e) {
       throw new ReportGenerationException('Failed to generate sales report');
     }
  }

  exportReport(reportData: any, format: 'CSV' | 'PDF' | 'EXCEL'): Buffer {
    // Abstracted export engine
    if (format === 'CSV') {
       // Convert to CSV logic
       return Buffer.from('mock,csv,data');
    }
    throw new ExportGenerationException(format);
  }
}
export const reportService = new ReportService();
