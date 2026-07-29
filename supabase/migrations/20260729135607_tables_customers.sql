-- Migration: 007_tables_customers
-- Description: Customers and Loyalty

CREATE TABLE customers (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    global_user_id UUID,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    is_guest BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_customers PRIMARY KEY (id),
    CONSTRAINT fk_customers_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT uq_customers_tenant_phone UNIQUE NULLS NOT DISTINCT (tenant_id, phone),
    CONSTRAINT uq_customers_tenant_email UNIQUE NULLS NOT DISTINCT (tenant_id, email)
);

CREATE TABLE loyalty_points (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    customer_id UUID NOT NULL,
    points INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_loyalty_points PRIMARY KEY (id),
    CONSTRAINT fk_loyalty_points_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_loyalty_points_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);
