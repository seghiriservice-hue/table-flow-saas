import 'server-only';
import { createClient } from '@/lib/supabase/server';
// Aggregates general cross-domain raw data for KPI calculations

export class AnalyticsRepository {
  async getRawOrderMetrics(tenantId: string, startDate: string, endDate: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('orders')
      .select('id, total_amount, subtotal, tax_total, discount_total, created_at, status')
      .eq('tenant_id', tenantId)
      .gte('created_at', startDate)
      .lte('created_at', endDate);
    
    if (error) return [];
    return data || [];
  }
}
