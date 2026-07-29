-- Migration: 014_rls
-- Description: Enable RLS and setup isolation policies

DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name FROM information_schema.columns 
        WHERE column_name = 'tenant_id' AND table_schema = 'public'
    LOOP
        EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', t);
        
        -- Tenant Isolation Policy
        EXECUTE format('
            CREATE POLICY policy_%I_tenant_isolation ON %I
            FOR ALL
            USING (tenant_id = nullif(current_setting(''app.current_tenant_id'', true), '''')COLLATE "C"::uuid);
        ', t, t);
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Anonymous QR Access Policies
CREATE POLICY policy_menu_items_anon_read ON menu_items FOR SELECT USING (status = 'ACTIVE' AND deleted_at IS NULL);
CREATE POLICY policy_categories_anon_read ON categories FOR SELECT USING (status = 'ACTIVE' AND deleted_at IS NULL);
CREATE POLICY policy_modifiers_anon_read ON modifiers FOR SELECT USING (is_active = true AND deleted_at IS NULL);
CREATE POLICY policy_modifier_groups_anon_read ON modifier_groups FOR SELECT USING (deleted_at IS NULL);
