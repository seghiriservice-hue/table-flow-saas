import 'server-only';
import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';
import { EmployeeRepository } from '../repositories/employee.repository';
import { RoleRepository } from '../repositories/role.repository';
import { PermissionRepository } from '../repositories/permission.repository';
import { CurrentUserContextData, AuthUser } from '../models/identity.model';
import { tenantService } from '@/features/tenants/services/tenant.service';
import { logger } from '@/utils/logger';

const employeeRepo = new EmployeeRepository();
const roleRepo = new RoleRepository();
const permissionRepo = new PermissionRepository();

export class IdentityService {
  /**
   * Resolves the complete application context (CurrentUserContext).
   * Cached to execute exactly once per request.
   */
  getCurrentUserContext = cache(async (): Promise<CurrentUserContextData> => {
    try {
      const supabase = await createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError && authError.name !== 'AuthSessionMissingError') {
         logger.error('Supabase auth error in identityService', authError);
      }

      // 1. Resolve Global Identity
      let authUser: AuthUser | null = null;
      if (user && user.email) {
        authUser = {
          id: user.id,
          email: user.email,
          created_at: user.created_at,
        };
      }

      // 2. Resolve Current Tenant
      const tenant = await tenantService.getCurrentTenant();

      // Base context
      const context: CurrentUserContextData = {
        authUser,
        tenant,
        employee: null,
        roles: [],
        permissions: [],
      };

      if (!authUser || !tenant) {
        return context;
      }

      // 3. Resolve Tenant Identity (Employee)
      const employee = await employeeRepo.findByUserIdAndTenantId(authUser.id, tenant.id);
      if (!employee) {
        return context; // Valid AuthUser, but not an employee of this tenant
      }
      context.employee = employee;

      // 4. Resolve RBAC (Roles)
      const roles = await roleRepo.findByEmployeeId(employee.id);
      context.roles = roles;

      // 5. Resolve RBAC (Permissions)
      if (roles.length > 0) {
        const roleIds = roles.map(r => r.id);
        const permissions = await permissionRepo.findByRoleIds(roleIds);
        context.permissions = permissions;
      }

      return context;
    } catch (error) {
      logger.error('Failed to resolve CurrentUserContext', error);
      
      // Fail safely with an empty context
      return {
        authUser: null,
        tenant: null,
        employee: null,
        roles: [],
        permissions: [],
      };
    }
  });
}

export const identityService = new IdentityService();
