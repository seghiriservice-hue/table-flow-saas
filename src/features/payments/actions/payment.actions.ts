'use server';
import { createSafeAction } from '@/lib/server-actions';
import { paymentService } from '../services/payment.service';
import { z } from 'zod';
import { paymentMethodSchema } from '../schemas/payment.schema';

export const getPaymentContextAction = createSafeAction(
  z.object({ orderId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ orderId, tenantId }) => {
    return await paymentService.getPaymentContext(orderId, tenantId);
  }
);

export const markPaidAction = createSafeAction(
  z.object({ 
    tenantId: z.string().uuid(), 
    orderId: z.string().uuid(), 
    method: paymentMethodSchema,
    amount: z.number().min(0.01)
  }),
  async ({ tenantId, orderId, method, amount }) => {
    return await paymentService.markPaid(tenantId, orderId, method, amount);
  }
);

export const refundPaymentAction = createSafeAction(
  z.object({ 
    paymentId: z.string().uuid(), 
    tenantId: z.string().uuid(), 
    amount: z.number().min(0.01),
    reason: z.string().optional()
  }),
  async ({ paymentId, tenantId, amount, reason }) => {
    await paymentService.refundPayment(paymentId, tenantId, amount, reason);
    return { success: true };
  }
);
