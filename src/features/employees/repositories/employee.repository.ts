import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Employee } from '../models/identity.model';
import { employeeSchema } from '../schemas/identity.schema';
import { logger } from '@/utils/logger';

export class EmployeeRepository {
  async findByUserIdAndTenantId(userId: string, tenantId: string): Promise<Employee | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .eq('user_id', userId)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();

      if (error) {
        // PGRST116 means no rows found on .single(), which is expected if not an employee
        if (error.code !== 'PGRST116') { 
          logger.error('Error fetching employee by userId and tenantId', error);
        }
        return null;
      }
      
      if (!data) return null;

      const parsed = employeeSchema.safeParse(data);
      if (!parsed.success) {
        logger.error('Employee schema validation failed', { error: parsed.error, data });
        return null;
      }
      
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in EmployeeRepository.findByUserIdAndTenantId', e);
      return null;
    }
  }
}
