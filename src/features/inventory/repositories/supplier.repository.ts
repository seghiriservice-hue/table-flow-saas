import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Supplier } from '../models/supplier.model';
import { supplierSchema } from '../schemas/inventory.schema';

export class SupplierRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<Supplier | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();
      if (error || !data) return null;
      const p = supplierSchema.safeParse(data);
      return p.success ? p.data : null;
    } catch (e) {
      return null;
    }
  }
}
