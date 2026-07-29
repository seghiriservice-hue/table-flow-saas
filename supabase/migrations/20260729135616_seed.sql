-- Migration: 016_seed
-- Description: Reference data and default seed values

INSERT INTO subscription_plans (id, name, price_monthly, features)
VALUES 
  ('018e69d0-0000-7000-8000-000000000001', 'Free Tier', 0.00, '{"max_tables": 5, "max_employees": 2, "has_kitchen_display": false}'),
  ('018e69d0-0000-7000-8000-000000000002', 'Pro Tier', 49.00, '{"max_tables": 50, "max_employees": 20, "has_kitchen_display": true}'),
  ('018e69d0-0000-7000-8000-000000000003', 'Enterprise', 199.00, '{"max_tables": 9999, "max_employees": 9999, "has_kitchen_display": true}')
ON CONFLICT DO NOTHING;

INSERT INTO permissions (id, action)
VALUES
  (generate_uuid_v7(), 'orders:read'),
  (generate_uuid_v7(), 'orders:create'),
  (generate_uuid_v7(), 'orders:refund'),
  (generate_uuid_v7(), 'menu:read'),
  (generate_uuid_v7(), 'menu:write'),
  (generate_uuid_v7(), 'settings:write')
ON CONFLICT DO NOTHING;
