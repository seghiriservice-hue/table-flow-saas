export interface PurchaseOrder {
  id: string;
  tenant_id: string;
  supplier_id: string;
  status: string; // e.g. DRAFT, RECEIVED
  total_amount: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}
