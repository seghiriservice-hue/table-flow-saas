'use server';
import { createSafeAction } from '@/lib/server-actions';
import { orderService } from '../services/order.service';
import { z } from 'zod';
import { orderStatusSchema } from '../schemas/order.schema';

export const getOrderContextAction = createSafeAction(
  z.object({ orderId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ orderId, tenantId }) => {
    return await orderService.getOrderContext(orderId, tenantId);
  }
);

export const getOpenOrdersAction = createSafeAction(
  z.object({ tenantId: z.string().uuid(), branchId: z.string().uuid().optional() }),
  async ({ tenantId, branchId }) => {
    return await orderService.getOpenOrders(tenantId, branchId);
  }
);

export const updateOrderStatusAction = createSafeAction(
  z.object({ orderId: z.string().uuid(), tenantId: z.string().uuid(), newStatus: orderStatusSchema }),
  async ({ orderId, tenantId, newStatus }) => {
    await orderService.updateOrderStatus(orderId, tenantId, newStatus);
    return { success: true };
  }
);

export const createOrderAction = createSafeAction(
  z.object({ 
    tenantId: z.string().uuid(), 
    branchId: z.string().uuid(), 
    tableId: z.string().uuid().nullable(),
    items: z.array(z.any())
  }),
  async ({ tenantId, branchId, tableId, items }) => {
    return await orderService.createOrder(tenantId, branchId, tableId, items);
  }
);
