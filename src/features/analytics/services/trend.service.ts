import 'server-only';
import { TimeSeriesDataPoint } from '../models/analytics.model';

export class TrendService {
  generateDailyTimeSeries(data: any[], dateField: string, valueField: string): TimeSeriesDataPoint[] {
    const map = new Map<string, number>();
    data.forEach(item => {
      const date = new Date(item[dateField]).toISOString().split('T')[0];
      const val = Number(item[valueField]) || 0;
      map.set(date, (map.get(date) || 0) + val);
    });
    return Array.from(map.entries()).map(([timestamp, value]) => ({ timestamp, value })).sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  }
}
export const trendService = new TrendService();
