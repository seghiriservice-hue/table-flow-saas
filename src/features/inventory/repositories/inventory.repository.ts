import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { InventoryItem } from '../models/inventory-item.model';
import { inventoryItemSchema } from '../schemas/inventory.schema';
import { logger } from '@/utils/logger';

export class InventoryRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<InventoryItem | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('ingredients')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();
      if (error) return null;
      const parsed = inventoryItemSchema.safeParse(data);
      return parsed.success ? parsed.data : null;
    } catch (e) {
      return null;
    }
  }

  async findLowStockByTenant(tenantId: string): Promise<InventoryItem[]> {
    try {
      const supabase = await createClient();
      // Only select where current_stock <= low_stock_threshold
      // Postgrest syntax: current_stock.lte.low_stock_threshold is not directly supported without RPC.
      // We'll fetch all active and filter in memory, or we can use RPC. 
      // For pure repository, we'll fetch all items by tenant.
      const { data, error } = await supabase
        .from('ingredients')
        .select('*')
        .eq('tenant_id', tenantId)
        .is('deleted_at', null);

      if (error || !data) return [];
      
      return data.map(d => {
        const p = inventoryItemSchema.safeParse(d);
        return p.success ? p.data : null;
      }).filter((i): i is InventoryItem => i !== null && i.current_stock <= i.low_stock_threshold);
    } catch (e) {
      return [];
    }
  }

  async updateStock(id: string, tenantId: string, currentStock: number): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { error } = await supabase
        .from('ingredients')
        .update({ current_stock: currentStock, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('tenant_id', tenantId);
      return !error;
    } catch (e) {
      return false;
    }
  }
}
