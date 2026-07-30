import { z } from 'zod';
import { menuStatusSchema } from '@/features/categories/schemas/category.schema';

export const menuItemSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string().min(1).max(255),
  description: z.string().nullable(),
  base_price: z.number().min(0),
  image_url: z.string().nullable(),
  status: menuStatusSchema,
  tax_id: z.string().uuid().nullable(),
  metadata: z.record(z.any()),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});
