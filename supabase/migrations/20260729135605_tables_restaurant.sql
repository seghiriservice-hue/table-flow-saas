-- Migration: 005_tables_restaurant
-- Description: Branches, Tables, QR Codes, Printers

CREATE TABLE branches (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    timezone VARCHAR(50) NOT NULL DEFAULT 'UTC',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_branches PRIMARY KEY (id),
    CONSTRAINT fk_branches_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_branches_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_branches_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL
);

CREATE TABLE tables (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    branch_id UUID NOT NULL,
    table_number VARCHAR(50) NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 2,
    status table_status NOT NULL DEFAULT 'AVAILABLE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    created_by UUID,
    updated_by UUID,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_tables PRIMARY KEY (id),
    CONSTRAINT fk_tables_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_tables_branch FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE CASCADE,
    CONSTRAINT fk_tables_created_by FOREIGN KEY (created_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT fk_tables_updated_by FOREIGN KEY (updated_by) REFERENCES employees(id) ON DELETE SET NULL,
    CONSTRAINT uq_tables_branch_number UNIQUE (branch_id, table_number)
);

CREATE TABLE qr_codes (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    branch_id UUID NOT NULL,
    table_id UUID,
    token VARCHAR(255) NOT NULL,
    version INTEGER NOT NULL DEFAULT 1,
    expires_at TIMESTAMPTZ,
    status qr_code_status NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_qr_codes PRIMARY KEY (id),
    CONSTRAINT fk_qr_codes_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_qr_codes_branch FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE CASCADE,
    CONSTRAINT fk_qr_codes_table FOREIGN KEY (table_id) REFERENCES tables(id) ON DELETE SET NULL,
    CONSTRAINT uq_qr_codes_token UNIQUE (token)
);

CREATE TABLE printers (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    branch_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    ip_address VARCHAR(50),
    type VARCHAR(50) NOT NULL,
    status printer_status NOT NULL DEFAULT 'ONLINE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_printers PRIMARY KEY (id),
    CONSTRAINT fk_printers_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_printers_branch FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE CASCADE
);
