export type KitchenStatus = 'QUEUED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'REJECTED';

export interface KitchenStation {
  id: string; // Logical ID, could be derived from menu categories (e.g. 'GRILL', 'BAR')
  name: string;
}

export interface KitchenTicketItem {
  id: string;
  tenant_id: string;
  ticket_id: string;
  order_item_id: string;
  status: KitchenStatus;
  created_at: string;
  updated_at: string;
  version: number;
  
  // Application layer logical association
  station?: KitchenStation;
}

export interface KitchenTicket {
  id: string;
  tenant_id: string;
  order_id: string;
  status: KitchenStatus;
  printed_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  version: number;
  
  // Aggregate Relationship
  items?: KitchenTicketItem[];
}

export interface KitchenQueue {
  station: KitchenStation;
  tickets: KitchenTicket[];
}

export interface KitchenSummary {
  activeTicketsCount: number;
  queuedItemsCount: number;
  preparingItemsCount: number;
  readyItemsCount: number;
}
