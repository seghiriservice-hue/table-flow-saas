import { z } from 'zod';

export const qrCodeStatusSchema = z.enum(['ACTIVE', 'INACTIVE']);

export const qrCodeSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  branch_id: z.string().uuid(),
  table_id: z.string().uuid().nullable(),
  token: z.string().max(255),
  version: z.number(),
  expires_at: z.string().nullable(),
  status: qrCodeStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
});
