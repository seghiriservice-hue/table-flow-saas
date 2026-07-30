import { z } from 'zod';

export const inventoryItemSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string().min(1),
  unit_of_measure: z.string().min(1),
  current_stock: z.number(),
  low_stock_threshold: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number()
});

export const stockTransactionTypeSchema = z.enum(['PURCHASE', 'CONSUMPTION', 'WASTE', 'ADJUSTMENT']);

export const stockMovementSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  ingredient_id: z.string().uuid(),
  transaction_type: stockTransactionTypeSchema,
  quantity: z.number(),
  reference_id: z.string().uuid().nullable(),
  created_at: z.string(),
  created_by: z.string().uuid().nullable()
});

export const supplierSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string().min(1),
  contact_email: z.string().nullable(),
  contact_phone: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  version: z.number()
});

export const purchaseOrderSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  supplier_id: z.string().uuid(),
  status: z.string(),
  total_amount: z.number().min(0),
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number()
});

export const recipeSchema = z.object({
  menu_item_id: z.string().uuid(),
  ingredient_id: z.string().uuid(),
  quantity: z.number().min(0.001)
});
