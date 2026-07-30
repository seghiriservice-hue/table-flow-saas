import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { StockMovement } from '../models/stock-movement.model';
import { stockMovementSchema } from '../schemas/inventory.schema';
import { logger } from '@/utils/logger';

export class StockMovementRepository {
  async create(payload: any): Promise<StockMovement | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('stock_transactions')
        .insert(payload)
        .select('*')
        .single();
      if (error || !data) return null;
      const parsed = stockMovementSchema.safeParse(data);
      return parsed.success ? parsed.data : null;
    } catch (e) {
      return null;
    }
  }
}
