import { z } from 'zod';

export const menuStatusSchema = z.enum(['DRAFT', 'ACTIVE', 'ARCHIVED']);

export const categorySchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string().min(1).max(255),
  sort_order: z.number().int(),
  status: menuStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});
