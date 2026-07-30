import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Notification } from '../models/notification.model';
import { notificationSchema } from '../schemas/notification.schema';
import { logger } from '@/utils/logger';

export class NotificationRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<Notification | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .single();
      if (error || !data) return null;
      const parsed = notificationSchema.safeParse(data);
      return parsed.success ? parsed.data : null;
    } catch (e) {
      return null;
    }
  }
  
  async create(payload: any): Promise<Notification | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('notifications')
        .insert(payload)
        .select('*')
        .single();
      if (error || !data) return null;
      const parsed = notificationSchema.safeParse(data);
      return parsed.success ? parsed.data : null;
    } catch (e) {
      return null;
    }
  }

  async updateStatus(id: string, tenantId: string, status: string): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { error } = await supabase
        .from('notifications')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('tenant_id', tenantId);
      return !error;
    } catch (e) {
      return false;
    }
  }
  
  async listByTarget(tenantId: string, customerId?: string, userId?: string): Promise<Notification[]> {
    try {
      const supabase = await createClient();
      let query = supabase.from('notifications').select('*').eq('tenant_id', tenantId);
      if (customerId) query = query.eq('customer_id', customerId);
      if (userId) query = query.eq('user_id', userId);
      const { data, error } = await query.order('created_at', { ascending: false }).limit(50);
      if (error || !data) return [];
      return data.map(d => {
        const p = notificationSchema.safeParse(d);
        return p.success ? p.data : null;
      }).filter((n): n is Notification => n !== null);
    } catch (e) {
      return [];
    }
  }
}
