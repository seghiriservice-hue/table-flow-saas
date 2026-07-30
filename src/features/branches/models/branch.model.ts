export interface Branch {
  id: string;
  tenant_id: string;
  name: string;
  address: string | null;
  timezone: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}
