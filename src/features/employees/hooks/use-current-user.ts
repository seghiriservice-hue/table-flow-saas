'use client';

import { useContext } from 'react';
import { CurrentUserContext } from '../providers/current-user-provider';
import { TenantRole, Permission } from '@/features/auth/types/rbac';

export function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (context === undefined) {
    throw new Error('useCurrentUser must be used within a CurrentUserProvider');
  }

  const hasRole = (roleName: TenantRole) => {
    return context.roles.some((role) => role.name === roleName);
  };

  const hasPermission = (action: Permission) => {
    return context.permissions.some((perm) => perm.action === action);
  };

  const isAuthenticated = !!context.authUser;
  const isEmployee = !!context.employee && context.employee.status === 'ACTIVE';

  return {
    ...context,
    hasRole,
    hasPermission,
    isAuthenticated,
    isEmployee,
  };
}
