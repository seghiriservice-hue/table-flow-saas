-- Migration: 009_tables_fulfillment
-- Description: Kitchen Tickets and Prep Items

CREATE TABLE kitchen_tickets (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    order_id UUID NOT NULL,
    status kitchen_status NOT NULL DEFAULT 'QUEUED',
    printed_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_kitchen_tickets PRIMARY KEY (id),
    CONSTRAINT fk_kitchen_tickets_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_kitchen_tickets_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE prep_items (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    ticket_id UUID NOT NULL,
    order_item_id UUID NOT NULL,
    status kitchen_status NOT NULL DEFAULT 'QUEUED',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_prep_items PRIMARY KEY (id),
    CONSTRAINT fk_prep_items_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_prep_items_ticket FOREIGN KEY (ticket_id) REFERENCES kitchen_tickets(id) ON DELETE CASCADE,
    CONSTRAINT fk_prep_items_order_item FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE CASCADE
);
