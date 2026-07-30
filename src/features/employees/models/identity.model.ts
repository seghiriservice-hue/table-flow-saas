import { Tenant } from '@/features/tenants/models/tenant.model';

export interface AuthUser {
  id: string;
  email: string;
  created_at: string;
}

export interface Permission {
  id: string;
  action: string;
}

export interface Role {
  id: string;
  tenant_id: string | null; // null for global roles
  name: string;
  created_at: string;
  updated_at: string;
}

export type EmployeeStatus = 'INVITED' | 'ACTIVE' | 'SUSPENDED' | 'TERMINATED';

export interface Employee {
  id: string;
  tenant_id: string;
  user_id: string | null;
  first_name: string;
  last_name: string;
  email: string;
  status: EmployeeStatus;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}

export interface CurrentUserContextData {
  authUser: AuthUser | null;
  tenant: Tenant | null;
  employee: Employee | null;
  roles: Role[];
  permissions: Permission[];
}
