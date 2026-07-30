import { MenuStatus } from '@/features/categories/models/category.model';
import { ModifierGroup } from '@/features/modifiers/models/modifier.model';
import { Category } from '@/features/categories/models/category.model';

export interface MenuItem {
  id: string;
  tenant_id: string;
  name: string;
  description: string | null;
  base_price: number;
  image_url: string | null;
  status: MenuStatus;
  tax_id: string | null;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  version: number;
  
  // Aggregate Relationships
  modifierGroups?: ModifierGroup[];
  categories?: Category[];
}
