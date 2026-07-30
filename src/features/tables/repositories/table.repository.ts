import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Table } from '../models/table.model';
import { tableSchema } from '../schemas/table.schema';
import { logger } from '@/utils/logger';

export class TableRepository {
  async findByIdAndTenantId(id: string, tenantId: string): Promise<Table | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('tables')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') {
          logger.error('Error fetching table', error);
        }
        return null;
      }
      if (!data) return null;

      const parsed = tableSchema.safeParse(data);
      if (!parsed.success) {
        logger.error('Table validation failed', parsed.error);
        return null;
      }
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in TableRepository', e);
      return null;
    }
  }
}
