import { z } from 'zod';

export const paymentMethodSchema = z.enum(['CREDIT_CARD', 'CASH', 'GIFT_CARD', 'EXTERNAL_TERMINAL']);
export const paymentStatusSchema = z.enum(['PENDING', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'REFUNDED']);
export const refundStatusSchema = z.enum(['PENDING', 'PROCESSED', 'FAILED']);

export const refundSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  payment_id: z.string().uuid(),
  amount: z.number().min(0.01),
  reason: z.string().nullable(),
  status: refundStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number()
});

export const paymentSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  order_id: z.string().uuid(),
  amount: z.number().min(0.01),
  currency: z.string().min(3).max(3),
  method: paymentMethodSchema,
  status: paymentStatusSchema,
  external_transaction_id: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number()
});
