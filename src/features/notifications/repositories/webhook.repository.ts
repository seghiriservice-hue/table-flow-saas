import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { WebhookEvent } from '../models/webhook-event.model';
import { webhookEventSchema } from '../schemas/notification.schema';

export class WebhookRepository {
  async createEvent(payload: any): Promise<WebhookEvent | null> {
    try {
       const supabase = await createClient();
       // Maps to outbox_events in migration
       const { data, error } = await supabase
         .from('outbox_events')
         .insert(payload)
         .select('*')
         .single();
       if (error || !data) return null;
       const p = webhookEventSchema.safeParse(data);
       return p.success ? p.data : null;
    } catch (e) {
       return null;
    }
  }
  
  async markProcessed(id: string, tenantId: string): Promise<boolean> {
    try {
       const supabase = await createClient();
       const { error } = await supabase
         .from('outbox_events')
         .update({ processed_at: new Date().toISOString() })
         .eq('id', id)
         .eq('tenant_id', tenantId);
       return !error;
    } catch (e) {
       return false;
    }
  }
}
