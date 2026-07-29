-- Migration: 006_tables_catalog
-- Description: Categories, Menu Items, Modifiers

CREATE TABLE categories (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    status menu_status NOT NULL DEFAULT 'DRAFT',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_categories PRIMARY KEY (id),
    CONSTRAINT fk_categories_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_categories_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_categories_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE taxes (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    rate NUMERIC(5,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_taxes PRIMARY KEY (id),
    CONSTRAINT fk_taxes_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT chk_taxes_rate CHECK (rate >= 0 AND rate <= 100)
);

CREATE TABLE menu_items (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    base_price NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    image_url TEXT,
    status menu_status NOT NULL DEFAULT 'DRAFT',
    tax_id UUID,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_menu_items PRIMARY KEY (id),
    CONSTRAINT fk_menu_items_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_menu_items_tax FOREIGN KEY (tax_id) REFERENCES taxes(id) ON DELETE SET NULL,
    CONSTRAINT fk_menu_items_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_menu_items_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT chk_menu_items_price CHECK (base_price >= 0)
);

CREATE TABLE menu_item_categories (
    menu_item_id UUID NOT NULL,
    category_id UUID NOT NULL,
    CONSTRAINT pk_menu_item_categories PRIMARY KEY (menu_item_id, category_id),
    CONSTRAINT fk_mic_menu_item FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    CONSTRAINT fk_mic_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE modifier_groups (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    type modifier_type NOT NULL DEFAULT 'SINGLE_CHOICE',
    min_selections INTEGER NOT NULL DEFAULT 0,
    max_selections INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_modifier_groups PRIMARY KEY (id),
    CONSTRAINT fk_modifier_groups_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_modifier_groups_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_modifier_groups_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE modifiers (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    group_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    price_adjustment NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_modifiers PRIMARY KEY (id),
    CONSTRAINT fk_modifiers_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_modifiers_group FOREIGN KEY (group_id) REFERENCES modifier_groups(id) ON DELETE CASCADE,
    CONSTRAINT fk_modifiers_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_modifiers_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE menu_item_modifier_groups (
    menu_item_id UUID NOT NULL,
    group_id UUID NOT NULL,
    CONSTRAINT pk_mimg PRIMARY KEY (menu_item_id, group_id),
    CONSTRAINT fk_mimg_menu_item FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE,
    CONSTRAINT fk_mimg_group FOREIGN KEY (group_id) REFERENCES modifier_groups(id) ON DELETE CASCADE
);
