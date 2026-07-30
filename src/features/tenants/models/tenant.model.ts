export type TenantStatus = 'ACTIVE' | 'SUSPENDED' | 'ARCHIVED';

export interface Tenant {
  id: string;
  parent_tenant_id: string | null;
  name: string;
  slug: string;
  status: TenantStatus;
  custom_domain: string | null;
  logo_url: string | null;
  theme_config: Record<string, any>;
  contact_email: string;
  contact_phone: string | null;
  address: Record<string, any> | null;
  tax_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
