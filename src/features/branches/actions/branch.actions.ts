'use server';
import { createSafeAction } from '@/lib/server-actions';
import { branchService } from '../services/branch.service';
import { z } from 'zod';

export const getBranchAction = createSafeAction(
  z.object({ branchId: z.string().uuid(), tenantId: z.string().uuid() }),
  async ({ branchId, tenantId }) => {
    return await branchService.getActiveBranch(branchId, tenantId);
  }
);
