'use server';
import { createSafeAction } from '@/lib/server-actions';
import { notificationService } from '../services/notification.service';
import { z } from 'zod';
import { notificationChannelSchema } from '../schemas/notification.schema';

export const sendNotificationAction = createSafeAction(
  z.object({
    tenantId: z.string().uuid(),
    type: z.string(),
    channel: notificationChannelSchema,
    data: z.record(z.any()),
    target: z.object({ userId: z.string().uuid().optional(), customerId: z.string().uuid().optional() })
  }),
  async ({ tenantId, type, channel, data, target }) => {
    const notif = await notificationService.createNotification(tenantId, type, channel, data, target);
    await notificationService.sendNotification(notif.id, tenantId);
    return { success: true, id: notif.id };
  }
);
