export interface BaseReport {
  tenant_id: string;
  report_type: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'CUSTOM';
  start_date: string;
  end_date: string;
  generated_at: string;
}
