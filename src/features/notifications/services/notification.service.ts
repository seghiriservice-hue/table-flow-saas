import 'server-only';
import { NotificationRepository } from '../repositories/notification.repository';
import { Notification, NotificationChannel, NotificationStatus } from '../models/notification.model';
import { templateService } from './template.service';
import { preferenceService } from './preference.service';
import { DuplicateNotificationException, ChannelUnavailableException, RetryLimitExceededException } from '@/utils/notification-exceptions';
import { InactiveEntityException } from '@/utils/domain-exceptions';
import { logger } from '@/utils/logger';

const notifRepo = new NotificationRepository();

export class NotificationService {
  async createNotification(
    tenantId: string, 
    type: string, 
    channel: NotificationChannel, 
    data: Record<string, any>, 
    target: { userId?: string, customerId?: string },
    idempotencyKey?: string
  ): Promise<Notification> {
    
    // 1. Resolve Preferences
    const targetId = target.userId || target.customerId;
    if (targetId) {
      const canSend = await preferenceService.canSend(tenantId, targetId, channel, type);
      if (!canSend) {
         logger.info(`Notification blocked by user preference`, { targetId, type, channel });
         throw new Error('Blocked by user preference');
      }
    }
    
    // 2. Render Template
    const rendered = await templateService.renderTemplate(tenantId, type, channel, data);
    
    // 3. Prevent Duplicates (Idempotency) 
    // In a production system we'd use redis or query existing notifications by idempotency_key. 
    // For now we trust the queue orchestration to not double-fire the create command if locked.
    
    const payload = {
      tenant_id: tenantId,
      user_id: target.userId || null,
      customer_id: target.customerId || null,
      type,
      channel,
      payload: { ...data, rendered_subject: rendered.subject, rendered_body: rendered.body, idempotencyKey },
      status: 'PENDING'
    };
    
    const notif = await notifRepo.create(payload);
    if (!notif) throw new Error('Failed to create notification');
    return notif;
  }

  async sendNotification(id: string, tenantId: string): Promise<void> {
    const notif = await notifRepo.findByIdAndTenant(id, tenantId);
    if (!notif) throw new InactiveEntityException('Notification');
    if (notif.status !== 'PENDING' && notif.status !== 'FAILED') {
      throw new DuplicateNotificationException(`Notification ${id} already processed`);
    }
    
    // Provider Abstraction Simulation
    const success = await this.dispatchToProvider(notif.channel, notif.payload);
    
    if (success) {
      await notifRepo.updateStatus(id, tenantId, 'SENT');
    } else {
      await notifRepo.updateStatus(id, tenantId, 'FAILED');
      // Dead-letter / Retry queue logic would pick this up
    }
  }

  async markDelivered(id: string, tenantId: string): Promise<void> {
     await notifRepo.updateStatus(id, tenantId, 'READ');
  }

  async retryNotification(id: string, tenantId: string, currentAttempt: number): Promise<void> {
     if (currentAttempt >= 3) {
       await notifRepo.updateStatus(id, tenantId, 'CANCELLED');
       throw new RetryLimitExceededException(id);
     }
     await this.sendNotification(id, tenantId);
  }

  private async dispatchToProvider(channel: NotificationChannel, payload: any): Promise<boolean> {
     // Abstract provider interface. Logic decoupled from concrete SendGrid/Twilio integrations.
     if (channel === 'EMAIL' || channel === 'SMS' || channel === 'PUSH' || channel === 'IN_APP') {
       return true; 
     }
     if (channel === 'WEBHOOK') {
       // dispatch via webhook service
       return true;
     }
     throw new ChannelUnavailableException(channel);
  }
}
export const notificationService = new NotificationService();
