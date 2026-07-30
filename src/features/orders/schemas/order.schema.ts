import { z } from 'zod';

export const orderStatusSchema = z.enum(['PENDING', 'CONFIRMED', 'PREPARING', 'SERVED', 'PAID', 'CANCELLED']);

export const orderModifierSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  order_item_id: z.string().uuid(),
  modifier_id: z.string().uuid(),
  price_adjustment: z.number(),
  created_at: z.string(),
});

export const orderItemSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  order_id: z.string().uuid(),
  menu_item_id: z.string().uuid(),
  quantity: z.number().min(0.001),
  unit_price: z.number().min(0),
  total_price: z.number().min(0),
  notes: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const orderSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  branch_id: z.string().uuid(),
  table_id: z.string().uuid().nullable(),
  customer_id: z.string().uuid().nullable(),
  employee_id: z.string().uuid().nullable(),
  order_number: z.string().max(50),
  status: orderStatusSchema,
  subtotal: z.number().min(0),
  tax: z.number().min(0),
  total: z.number().min(0),
  metadata: z.record(z.any()),
  created_at: z.string(),
  updated_at: z.string(),
  closed_at: z.string().nullable(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});
