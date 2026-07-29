-- Migration: 015_storage
-- Description: Supabase Storage Buckets configuration (Simulated as SQL inserts if extensions are installed, but typical via GUI/API. Included for completeness)
-- NOTE: In Supabase, creating buckets via SQL is done via the storage schema.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('menu-images', 'menu-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('tenant-assets', 'tenant-assets', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/svg+xml']),
  ('receipts', 'receipts', false, 1048576, ARRAY['application/pdf']),
  ('exports', 'exports', false, 1073741824, ARRAY['text/csv', 'application/zip']),
  ('temporary', 'temporary', false, 10485760, ARRAY['*/*'])
ON CONFLICT (id) DO NOTHING;
