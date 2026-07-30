export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'SERVED' | 'PAID' | 'CANCELLED';

export interface OrderModifier {
  id: string;
  tenant_id: string;
  order_item_id: string;
  modifier_id: string;
  price_adjustment: number;
  created_at: string;
}

export interface OrderItem {
  id: string;
  tenant_id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
  
  // Aggregate Relationship
  modifiers?: OrderModifier[];
}

export interface Order {
  id: string;
  tenant_id: string;
  branch_id: string;
  table_id: string | null;
  customer_id: string | null;
  employee_id: string | null;
  order_number: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  total: number;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
  
  // Aggregate Relationship
  items?: OrderItem[];
}

export interface OrderNote {
  content: string;
}

export interface OrderSummary {
  orderId: string;
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
}

export interface OrderContext {
  order: Order;
  summary: OrderSummary;
}
