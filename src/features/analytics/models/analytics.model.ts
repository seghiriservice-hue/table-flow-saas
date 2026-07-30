export interface TimeSeriesDataPoint {
  timestamp: string;
  value: number;
}
export interface MetricComparison {
  currentValue: number;
  previousValue: number;
  percentageChange: number;
  trend: 'UP' | 'DOWN' | 'FLAT';
}
