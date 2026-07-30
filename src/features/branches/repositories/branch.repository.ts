import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Branch } from '../models/branch.model';
import { branchSchema } from '../schemas/branch.schema';
import { logger } from '@/utils/logger';

export class BranchRepository {
  async findByIdAndTenantId(id: string, tenantId: string): Promise<Branch | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('branches')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') {
          logger.error('Error fetching branch', error);
        }
        return null;
      }
      if (!data) return null;

      const parsed = branchSchema.safeParse(data);
      if (!parsed.success) {
        logger.error('Branch validation failed', parsed.error);
        return null;
      }
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in BranchRepository', e);
      return null;
    }
  }
}
