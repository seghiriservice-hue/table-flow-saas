-- Migration: 003_tables_platform
-- Description: Platform and Tenant aggregate roots

CREATE TABLE subscription_plans (
    id UUID DEFAULT generate_uuid_v7(),
    name VARCHAR(255) NOT NULL,
    price_monthly NUMERIC(12,2) NOT NULL,
    features JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT pk_subscription_plans PRIMARY KEY (id)
);

CREATE TABLE tenants (
    id UUID DEFAULT generate_uuid_v7(),
    parent_tenant_id UUID,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    status tenant_status NOT NULL DEFAULT 'ONBOARDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ,
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_tenants PRIMARY KEY (id),
    CONSTRAINT fk_tenants_parent FOREIGN KEY (parent_tenant_id) REFERENCES tenants(id) ON DELETE RESTRICT,
    CONSTRAINT uq_tenants_slug UNIQUE (slug)
);

CREATE TABLE platform_subscriptions (
    id UUID DEFAULT generate_uuid_v7(),
    tenant_id UUID NOT NULL,
    plan_id UUID NOT NULL,
    status subscription_status NOT NULL DEFAULT 'TRIALING',
    trial_ends_at TIMESTAMPTZ,
    current_period_end TIMESTAMPTZ,
    stripe_subscription_id VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    version INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT pk_platform_subscriptions PRIMARY KEY (id),
    CONSTRAINT fk_platform_subscriptions_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    CONSTRAINT fk_platform_subscriptions_plan FOREIGN KEY (plan_id) REFERENCES subscription_plans(id) ON DELETE RESTRICT,
    CONSTRAINT uq_platform_subscriptions_tenant UNIQUE (tenant_id)
);
