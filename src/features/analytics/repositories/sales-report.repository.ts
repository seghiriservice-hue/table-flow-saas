import 'server-only';
import { createClient } from '@/lib/supabase/server';

export class SalesReportRepository {
  async getPaymentMetrics(tenantId: string, startDate: string, endDate: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('payments')
      .select('amount, status, created_at')
      .eq('tenant_id', tenantId)
      .gte('created_at', startDate)
      .lte('created_at', endDate);
      
    if (error) return [];
    return data || [];
  }
  
  async getRefundMetrics(tenantId: string, startDate: string, endDate: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('refunds')
      .select('amount, status, created_at')
      .eq('tenant_id', tenantId)
      .gte('created_at', startDate)
      .lte('created_at', endDate);
      
    if (error) return [];
    return data || [];
  }
}
