'use server';
import { createSafeAction } from '@/lib/server-actions';
import { qrService } from '../services/qr.service';
import { z } from 'zod';

export const resolveQrAction = createSafeAction(
  z.object({ token: z.string().min(1) }),
  async ({ token }) => {
    return await qrService.resolveQrToken(token);
  }
);
