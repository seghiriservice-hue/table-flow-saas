export interface InventoryItem {
  id: string;
  tenant_id: string;
  name: string;
  unit_of_measure: string;
  current_stock: number;
  low_stock_threshold: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}
