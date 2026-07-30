import 'server-only';
import { createClient } from '@/lib/supabase/server';

export class InventoryReportRepository {
  async getStockSnapshot(tenantId: string): Promise<any[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('ingredients')
      .select('id, current_stock, low_stock_threshold')
      .eq('tenant_id', tenantId)
      .is('deleted_at', null);
      
    if (error) return [];
    return data || [];
  }
}
