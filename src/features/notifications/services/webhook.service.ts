import 'server-only';
import { WebhookRepository } from '../repositories/webhook.repository';
import { InvalidWebhookSignatureException } from '@/utils/notification-exceptions';
import * as crypto from 'crypto';

const webhookRepo = new WebhookRepository();

export class WebhookService {
  async publishEvent(tenantId: string, aggregateType: string, aggregateId: string, eventType: string, payload: Record<string, any>): Promise<void> {
    await webhookRepo.createEvent({
      tenant_id: tenantId,
      aggregate_type: aggregateType,
      aggregate_id: aggregateId,
      event_type: eventType,
      payload
    });
    // In a real microservice, this outbox event is tailed by a CDC (Change Data Capture) or background worker
  }
  
  verifySignature(payload: string, signature: string, secret: string): boolean {
    const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    if (expected !== signature) {
      throw new InvalidWebhookSignatureException();
    }
    return true;
  }
}
export const webhookService = new WebhookService();
