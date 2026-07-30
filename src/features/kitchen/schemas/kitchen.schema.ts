import { z } from 'zod';

export const kitchenStatusSchema = z.enum(['QUEUED', 'PREPARING', 'READY', 'COMPLETED', 'REJECTED']);

export const kitchenTicketItemSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  ticket_id: z.string().uuid(),
  order_item_id: z.string().uuid(),
  status: kitchenStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
  version: z.number()
});

export const kitchenTicketSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  order_id: z.string().uuid(),
  status: kitchenStatusSchema,
  printed_at: z.string().nullable(),
  completed_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  version: z.number()
});
