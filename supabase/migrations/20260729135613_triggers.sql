-- Migration: 013_triggers
-- Description: Attach common base columns triggers

DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name FROM information_schema.columns 
        WHERE column_name = 'updated_at' AND table_schema = 'public'
    LOOP
        EXECUTE format('CREATE TRIGGER trg_%I_update_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION fn_update_updated_at();', t, t);
    END LOOP;
    
    FOR t IN 
        SELECT table_name FROM information_schema.columns 
        WHERE column_name = 'version' AND table_schema = 'public'
    LOOP
        EXECUTE format('CREATE TRIGGER trg_%I_increment_version BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION fn_increment_version();', t, t);
    END LOOP;
END;
$$ LANGUAGE plpgsql;
