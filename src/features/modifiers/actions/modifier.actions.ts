'use server';
import { createSafeAction } from '@/lib/server-actions';
import { modifierService } from '../services/modifier.service';
import { z } from 'zod';

export const getModifiersAction = createSafeAction(
  z.object({ menuItemId: z.string().uuid() }),
  async ({ menuItemId }) => {
    return await modifierService.getGroupsForMenuItem(menuItemId);
  }
);
