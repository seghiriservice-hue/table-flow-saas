'use server';
import { createSafeAction } from '@/lib/server-actions';
import { menuService } from '../services/menu.service';
import { z } from 'zod';

export const getMenuItemsByCategoryAction = createSafeAction(
  z.object({ categoryId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ categoryId, tenantId }) => {
    return await menuService.getMenuItemsByCategory(categoryId, tenantId);
  }
);

export const getMenuItemDetailsAction = createSafeAction(
  z.object({ menuItemId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ menuItemId, tenantId }) => {
    return await menuService.getMenuItemDetails(menuItemId, tenantId);
  }
);
