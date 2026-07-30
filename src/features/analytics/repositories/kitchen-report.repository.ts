import 'server-only';
import { createClient } from '@/lib/supabase/server';

export class KitchenReportRepository {
  async getTicketMetrics(tenantId: string, startDate: string, endDate: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('kitchen_tickets')
      .select('id, status, created_at, completed_at')
      .eq('tenant_id', tenantId)
      .gte('created_at', startDate)
      .lte('created_at', endDate);
      
    if (error) return [];
    return data || [];
  }
}
