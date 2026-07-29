-- Migration: 002_functions
-- Description: Shared utility functions and UUIDv7 generator

-- UUIDv7 Generator Function
CREATE OR REPLACE FUNCTION generate_uuid_v7() RETURNS uuid AS $$
DECLARE
    v_time timestamp with time zone := clock_timestamp();
    v_hex_time text;
    v_hex_rand text;
BEGIN
    v_hex_time := lpad(to_hex((extract(epoch from v_time) * 1000)::bigint), 12, '0');
    v_hex_rand := lpad(to_hex(floor(random() * 4294967296)::bigint), 8, '0') || lpad(to_hex(floor(random() * 4294967296)::bigint), 8, '0');
    
    RETURN (
        substr(v_hex_time, 1, 8) || '-' ||
        substr(v_hex_time, 9, 4) || '-7' ||
        substr(v_hex_time, 13, 3) || '-8' ||
        substr(v_hex_rand, 1, 3) || '-' ||
        substr(v_hex_rand, 4, 12)
    )::uuid;
END;
$$ LANGUAGE plpgsql VOLATILE;

-- Update updated_at Trigger Function
CREATE OR REPLACE FUNCTION fn_update_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Increment version Trigger Function
CREATE OR REPLACE FUNCTION fn_increment_version() RETURNS trigger AS $$
BEGIN
    NEW.version = OLD.version + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Soft Delete Trigger Function
CREATE OR REPLACE FUNCTION fn_soft_delete() RETURNS trigger AS $$
BEGIN
    EXECUTE format('UPDATE %I SET deleted_at = now() WHERE id = $1', TG_TABLE_NAME) USING OLD.id;
    RETURN NULL; -- Cancel the actual DELETE
END;
$$ LANGUAGE plpgsql;
