'use server';
import { createSafeAction } from '@/lib/server-actions';
import { tableService } from '../services/table.service';
import { z } from 'zod';

export const getTableAction = createSafeAction(
  z.object({ tableId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ tableId, tenantId }) => {
    return await tableService.getActiveTable(tableId, tenantId);
  }
);
