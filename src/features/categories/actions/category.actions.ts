'use server';
import { createSafeAction } from '@/lib/server-actions';
import { categoryService } from '../services/category.service';
import { z } from 'zod';

export const getActiveCategoriesAction = createSafeAction(
  z.object({ tenantId: z.string().uuid() }),
  async ({ tenantId }) => {
    return await categoryService.getActiveCategories(tenantId);
  }
);
