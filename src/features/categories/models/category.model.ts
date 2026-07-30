export type MenuStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED';

export interface Category {
  id: string;
  tenant_id: string;
  name: string;
  sort_order: number;
  status: MenuStatus;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}
