export type TableStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'CLEANING' | 'OUT_OF_SERVICE';

export interface Table {
  id: string;
  tenant_id: string;
  branch_id: string;
  table_number: string;
  capacity: number;
  status: TableStatus;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}
