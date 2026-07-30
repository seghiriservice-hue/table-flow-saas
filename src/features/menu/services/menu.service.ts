import 'server-only';
import { MenuRepository } from '../repositories/menu.repository';
import { MenuItem } from '../models/menu.model';
import { InactiveEntityException } from '@/utils/domain-exceptions';
import { modifierService } from '@/features/modifiers/services/modifier.service';
import { categoryService } from '@/features/categories/services/category.service';

const menuRepo = new MenuRepository();

export class MenuService {
  async getActiveMenuItems(tenantId: string): Promise<MenuItem[]> {
    return await menuRepo.findAllActiveByTenant(tenantId);
  }

  async getMenuItemsByCategory(categoryId: string, tenantId: string): Promise<MenuItem[]> {
    // Validate category exists and is active
    await categoryService.getCategory(categoryId, tenantId);
    
    return await menuRepo.findByCategoryId(categoryId);
  }

  async getMenuItemDetails(id: string, tenantId: string): Promise<MenuItem> {
    const item = await menuRepo.findByIdAndTenant(id, tenantId);
    if (!item || item.status !== 'ACTIVE') {
      throw new InactiveEntityException('Menu Item');
    }

    // Resolve aggregate relations
    const modifierGroups = await modifierService.getGroupsForMenuItem(id);
    item.modifierGroups = modifierGroups;

    return item;
  }
}

export const menuService = new MenuService();
