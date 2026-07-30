import 'server-only';
import { createClient } from '@/lib/supabase/server';

export class CustomerReportRepository {
  async getCustomerMetrics(tenantId: string, startDate: string, endDate: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('customers')
      .select('id, created_at')
      .eq('tenant_id', tenantId)
      .gte('created_at', startDate)
      .lte('created_at', endDate);
      
    if (error) return [];
    return data || [];
  }
}
