export type ModifierType = 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE';

export interface ModifierOption {
  id: string;
  tenant_id: string;
  group_id: string;
  name: string;
  price_adjustment: number;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
}

export interface ModifierGroup {
  id: string;
  tenant_id: string;
  name: string;
  type: ModifierType;
  min_selections: number;
  max_selections: number | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
  
  // Assembled via repository join
  options?: ModifierOption[];
}
