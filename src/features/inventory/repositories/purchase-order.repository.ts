import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { PurchaseOrder } from '../models/purchase-order.model';
import { purchaseOrderSchema } from '../schemas/inventory.schema';

export class PurchaseOrderRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<PurchaseOrder | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('purchase_orders')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .single();
      if (error || !data) return null;
      const p = purchaseOrderSchema.safeParse(data);
      return p.success ? p.data : null;
    } catch (e) {
      return null;
    }
  }

  async updateStatus(id: string, tenantId: string, status: string): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { error } = await supabase
        .from('purchase_orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('tenant_id', tenantId);
      return !error;
    } catch (e) {
      return false;
    }
  }
}
