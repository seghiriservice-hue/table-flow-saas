'use server';

import { createSafeAction } from '@/lib/server-actions';
import { tenantService } from '../services/tenant.service';
import { z } from 'zod';
import { AppError } from '@/utils/errors';

export const resolveTenant = createSafeAction(
  z.object({ slug: z.string() }),
  async ({ slug }) => {
    const tenant = await tenantService.resolveTenantBySlug(slug);
    if (!tenant) throw new AppError('Tenant not found', 404, 'NOT_FOUND');
    return tenant;
  }
);
