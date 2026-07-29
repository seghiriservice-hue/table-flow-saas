-- Migration: 012_indexes
-- Description: Complete index catalogue implementation

-- Chronological tenant feeds
CREATE INDEX idx_orders_tenant_created ON orders (tenant_id, created_at DESC);
CREATE INDEX idx_payments_tenant_created ON payments (tenant_id, created_at DESC);
CREATE INDEX idx_audit_logs_tenant_created ON audit_logs (tenant_id, created_at DESC);

-- Unprocessed events
CREATE INDEX idx_outbox_events_unprocessed ON outbox_events (tenant_id, created_at) WHERE processed_at IS NULL;

-- Fast Active Menu Path
CREATE INDEX idx_menu_items_active ON menu_items (tenant_id) WHERE deleted_at IS NULL AND status = 'ACTIVE';

-- Foreign Key Indexes (A sample of critical ones, PG automatically uses B-Trees)
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_table_id ON orders(table_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_menu_item_id ON order_items(menu_item_id);
CREATE INDEX idx_kitchen_tickets_order_id ON kitchen_tickets(order_id);

-- JSONB Extensibility
CREATE INDEX idx_orders_metadata_gin ON orders USING GIN (metadata);
CREATE INDEX idx_menu_items_metadata_gin ON menu_items USING GIN (metadata);
