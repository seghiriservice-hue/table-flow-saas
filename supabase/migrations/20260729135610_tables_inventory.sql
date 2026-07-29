-- Migration: 010_tables_inventory
-- Description: Inventory, Suppliers, Purchase Orders

CREATE TABLE ingredients (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    unit_of_measure VARCHAR(50) NOT NULL,
    current_stock NUMERIC(12,3) NOT NULL DEFAULT 0.000,
    low_stock_threshold NUMERIC(12,3) DEFAULT 0.000,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_ingredients PRIMARY KEY (id),
    CONSTRAINT fk_ingredients_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_ingredients_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_ingredients_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE recipes (
    menu_item_id UUID NOT NULL,
    ingredient_id UUID NOT NULL,
    quantity NUMERIC(12,3) NOT NULL,
    CONSTRAINT pk_recipes PRIMARY KEY (menu_item_id, ingredient_id),
    CONSTRAINT fk_recipes_menu_item FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    CONSTRAINT fk_recipes_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE,
    CONSTRAINT chk_recipes_quantity_positive CHECK (quantity > 0)
);

CREATE TABLE suppliers (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_suppliers PRIMARY KEY (id),
    CONSTRAINT fk_suppliers_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
);

CREATE TABLE purchase_orders (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    supplier_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'DRAFT',
    total_amount NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_purchase_orders PRIMARY KEY (id),
    CONSTRAINT fk_purchase_orders_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_purchase_orders_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE RESTRICT,
    CONSTRAINT fk_purchase_orders_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_purchase_orders_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE stock_transactions (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    ingredient_id UUID NOT NULL,
    transaction_type stock_transaction_type NOT NULL,
    quantity NUMERIC(12,3) NOT NULL,
    reference_id UUID, -- order_id or purchase_order_id
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID,
    CONSTRAINT pk_stock_transactions PRIMARY KEY (id),
    CONSTRAINT fk_stock_transactions_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_stock_transactions_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE,
    CONSTRAINT fk_stock_transactions_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL
);
