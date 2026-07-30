'use server';
import { createSafeAction } from '@/lib/server-actions';
import { kitchenService } from '../services/kitchen.service';
import { z } from 'zod';
import { kitchenStatusSchema } from '../schemas/kitchen.schema';

export const getActiveTicketsAction = createSafeAction(
  z.object({ tenantId: z.string().uuid() }),
  async ({ tenantId }) => {
    return await kitchenService.getActiveTickets(tenantId);
  }
);

export const getTicketSummaryAction = createSafeAction(
  z.object({ tenantId: z.string().uuid() }),
  async ({ tenantId }) => {
    return await kitchenService.getTicketSummary(tenantId);
  }
);

export const dispatchOrderToKitchenAction = createSafeAction(
  z.object({ orderId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ orderId, tenantId }) => {
    return await kitchenService.dispatchOrderToKitchen(orderId, tenantId);
  }
);

export const updateTicketStatusAction = createSafeAction(
  z.object({ ticketId: z.string().uuid(), tenantId: z.string().uuid(), newStatus: kitchenStatusSchema }),
  async ({ ticketId, tenantId, newStatus }) => {
    await kitchenService.updateTicketStatus(ticketId, tenantId, newStatus);
    return { success: true };
  }
);

export const updateItemStatusAction = createSafeAction(
  z.object({ ticketId: z.string().uuid(), itemId: z.string().uuid(), tenantId: z.string().uuid(), newStatus: kitchenStatusSchema }),
  async ({ ticketId, itemId, tenantId, newStatus }) => {
    await kitchenService.updateItemStatus(ticketId, itemId, tenantId, newStatus);
    return { success: true };
  }
);
