import 'server-only';
import { ModifierRepository } from '../repositories/modifier.repository';
import { ModifierGroup } from '../models/modifier.model';

const modifierRepo = new ModifierRepository();

export class ModifierService {
  async getGroupsForMenuItem(menuItemId: string): Promise<ModifierGroup[]> {
    return await modifierRepo.findGroupsByMenuItemId(menuItemId);
  }
}

export const modifierService = new ModifierService();
