export type PaymentMethod = 'CREDIT_CARD' | 'CASH' | 'GIFT_CARD' | 'EXTERNAL_TERMINAL';
export type PaymentStatus = 'PENDING' | 'AUTHORIZED' | 'CAPTURED' | 'FAILED' | 'REFUNDED';
export type RefundStatus = 'PENDING' | 'PROCESSED' | 'FAILED';

export interface Refund {
  id: string;
  tenant_id: string;
  payment_id: string;
  amount: number;
  reason: string | null;
  status: RefundStatus;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}

export interface Payment {
  id: string;
  tenant_id: string;
  order_id: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  external_transaction_id: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
  version: number;
  
  // Aggregate Relationship
  refunds?: Refund[];
}
