import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Role } from '../models/identity.model';
import { roleSchema } from '../schemas/identity.schema';
import { logger } from '@/utils/logger';

export class RoleRepository {
  async findByEmployeeId(employeeId: string): Promise<Role[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('employee_roles')
        .select('roles(*)')
        .eq('employee_id', employeeId);

      if (error) {
        logger.error('Error fetching roles for employee', error);
        return [];
      }
      
      if (!data) return [];
      
      return data
        .map((er: any) => {
          if (!er.roles) return null;
          // Supabase nested selects return single object for many-to-one or one-to-one
          // If it's an array for some reason, we handle the first item, but FK is unique per role_id
          const roleData = Array.isArray(er.roles) ? er.roles[0] : er.roles;
          
          const parsed = roleSchema.safeParse(roleData);
          if (!parsed.success) {
            logger.warn('Role schema validation failed', { error: parsed.error, data: roleData });
            return null;
          }
          return parsed.data;
        })
        .filter((r): r is Role => r !== null);
    } catch (e) {
      logger.error('Unexpected error in RoleRepository.findByEmployeeId', e);
      return [];
    }
  }
}
