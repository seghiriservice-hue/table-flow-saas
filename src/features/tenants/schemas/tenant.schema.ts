import { z } from 'zod';

export const tenantStatusSchema = z.enum(['ACTIVE', 'SUSPENDED', 'ARCHIVED']);

export const tenantSchema = z.object({
  id: z.string().uuid(),
  parent_tenant_id: z.string().uuid().nullable(),
  name: z.string().min(1).max(255),
  slug: z.string().min(1).max(255),
  status: tenantStatusSchema,
  custom_domain: z.string().max(255).nullable(),
  logo_url: z.string().url().nullable(),
  theme_config: z.record(z.any()),
  contact_email: z.string().email(),
  contact_phone: z.string().nullable(),
  address: z.record(z.any()).nullable(),
  tax_id: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
});
