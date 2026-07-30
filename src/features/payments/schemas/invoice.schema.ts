import { z } from 'zod';

export const invoiceSchema = z.object({
  tenant_id: z.string().uuid(),
  totalAmountDue: z.number().min(0),
  totalPaid: z.number().min(0),
  totalRefunded: z.number().min(0),
  balanceRemaining: z.number(),
  isFullyPaid: z.boolean(),
  // orderContext and payments are objects containing arrays, we enforce structural validation on runtime assembly
});
