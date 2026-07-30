import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Permission } from '../models/identity.model';
import { permissionSchema } from '../schemas/identity.schema';
import { logger } from '@/utils/logger';

export class PermissionRepository {
  async findByRoleId(roleId: string): Promise<Permission[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('role_permissions')
        .select('permissions(*)')
        .eq('role_id', roleId);

      if (error) {
        logger.error('Error fetching permissions for role', error);
        return [];
      }
      
      if (!data) return [];
      
      return data
        .map((rp: any) => {
          if (!rp.permissions) return null;
          const permData = Array.isArray(rp.permissions) ? rp.permissions[0] : rp.permissions;
          const parsed = permissionSchema.safeParse(permData);
          if (!parsed.success) {
            logger.warn('Permission schema validation failed', { error: parsed.error, data: permData });
            return null;
          }
          return parsed.data;
        })
        .filter((p): p is Permission => p !== null);
    } catch (e) {
      logger.error('Unexpected error in PermissionRepository.findByRoleId', e);
      return [];
    }
  }

  async findByRoleIds(roleIds: string[]): Promise<Permission[]> {
    if (!roleIds || roleIds.length === 0) return [];
    
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('role_permissions')
        .select('permissions(*)')
        .in('role_id', roleIds);

      if (error) {
        logger.error('Error fetching permissions for roleIds', error);
        return [];
      }
      
      if (!data) return [];
      
      const permissionsMap = new Map<string, Permission>();
      
      for (const rp of data) {
        if (!rp.permissions) continue;
        const permData = Array.isArray(rp.permissions) ? rp.permissions[0] : rp.permissions;
        
        const parsed = permissionSchema.safeParse(permData);
        if (!parsed.success) {
          logger.warn('Permission schema validation failed in bulk fetch', { error: parsed.error, data: permData });
          continue;
        }
        
        permissionsMap.set(parsed.data.id, parsed.data);
      }
      
      return Array.from(permissionsMap.values());
    } catch (e) {
      logger.error('Unexpected error in PermissionRepository.findByRoleIds', e);
      return [];
    }
  }
}
