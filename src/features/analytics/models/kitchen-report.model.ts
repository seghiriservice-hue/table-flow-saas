import { BaseReport, TimeSeriesDataPoint } from './report.model';
export interface KitchenReport extends BaseReport {
  total_tickets_completed: number;
  average_prep_time_minutes: number;
  prep_time_by_hour: TimeSeriesDataPoint[];
}
