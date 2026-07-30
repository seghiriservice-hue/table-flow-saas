import { z } from 'zod';

export const modifierTypeSchema = z.enum(['SINGLE_CHOICE', 'MULTIPLE_CHOICE']);

export const modifierOptionSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  group_id: z.string().uuid(),
  name: z.string().min(1).max(255),
  price_adjustment: z.number(),
  sort_order: z.number().int(),
  is_active: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});

export const modifierGroupSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string().min(1).max(255),
  type: modifierTypeSchema,
  min_selections: z.number().int().min(0),
  max_selections: z.number().int().min(1).nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});
