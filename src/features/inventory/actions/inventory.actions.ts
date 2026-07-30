'use server';
import { createSafeAction } from '@/lib/server-actions';
import { inventoryService } from '../services/inventory.service';
import { z } from 'zod';

export const getLowStockItemsAction = createSafeAction(
  z.object({ tenantId: z.string().uuid() }),
  async ({ tenantId }) => {
    return await inventoryService.getLowStockItems(tenantId);
  }
);

export const adjustInventoryAction = createSafeAction(
  z.object({ 
    tenantId: z.string().uuid(),
    ingredientId: z.string().uuid(),
    amount: z.number(),
    referenceId: z.string().uuid().optional()
  }),
  async ({ tenantId, ingredientId, amount, referenceId }) => {
    await inventoryService.adjustInventory(tenantId, ingredientId, amount, referenceId || null);
    return { success: true };
  }
);
