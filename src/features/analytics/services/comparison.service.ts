import 'server-only';
import { MetricComparison } from '../models/analytics.model';

export class ComparisonService {
  compare(current: number, previous: number): MetricComparison {
    let percentageChange = 0;
    if (previous !== 0) {
      percentageChange = ((current - previous) / previous) * 100;
    } else if (current > 0) {
      percentageChange = 100;
    }
    
    let trend: 'UP' | 'DOWN' | 'FLAT' = 'FLAT';
    if (percentageChange > 0) trend = 'UP';
    if (percentageChange < 0) trend = 'DOWN';
    
    return {
      currentValue: current,
      previousValue: previous,
      percentageChange: Number(percentageChange.toFixed(2)),
      trend
    };
  }
}
export const comparisonService = new ComparisonService();
