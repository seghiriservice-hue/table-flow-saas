import { BaseReport } from './report.model';
export interface InventoryReport extends BaseReport {
  total_value_on_hand: number;
  items_low_stock: number;
  inventory_turnover_rate: number;
  waste_percentage: number;
}
