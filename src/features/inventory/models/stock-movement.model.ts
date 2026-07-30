export type StockTransactionType = 'PURCHASE' | 'CONSUMPTION' | 'WASTE' | 'ADJUSTMENT';

export interface StockMovement {
  id: string;
  tenant_id: string;
  ingredient_id: string;
  transaction_type: StockTransactionType;
  quantity: number;
  reference_id: string | null;
  created_at: string;
  created_by: string | null;
}
