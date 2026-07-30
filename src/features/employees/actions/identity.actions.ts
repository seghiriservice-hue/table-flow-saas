'use server';

import { createSafeAction } from '@/lib/server-actions';
import { identityService } from '../services/identity.service';
import { z } from 'zod';
import { AppError } from '@/utils/errors';

export const getContext = createSafeAction(
  z.object({}),
  async () => {
    const context = await identityService.getCurrentUserContext();
    if (!context) throw new AppError('Context resolution failed', 500, 'SERVER_ERROR');
    return context;
  }
);
