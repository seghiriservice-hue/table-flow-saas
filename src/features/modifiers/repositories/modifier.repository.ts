import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { ModifierGroup, ModifierOption } from '../models/modifier.model';
import { modifierGroupSchema, modifierOptionSchema } from '../schemas/modifier.schema';
import { logger } from '@/utils/logger';

export class ModifierRepository {
  async findGroupsByMenuItemId(menuItemId: string): Promise<ModifierGroup[]> {
    try {
      const supabase = await createClient();
      
      // Step 1: Find all group IDs associated with the menu item
      const { data: mimgData, error: mimgError } = await supabase
        .from('menu_item_modifier_groups')
        .select('group_id')
        .eq('menu_item_id', menuItemId);

      if (mimgError) {
        logger.error('Error fetching modifier group associations', mimgError);
        return [];
      }
      
      if (!mimgData || mimgData.length === 0) return [];
      const groupIds = mimgData.map(m => m.group_id);

      // Step 2: Fetch the actual modifier groups with nested active modifiers
      const { data, error } = await supabase
        .from('modifier_groups')
        .select('*, modifiers(*)')
        .in('id', groupIds)
        .is('deleted_at', null);

      if (error) {
        logger.error('Error fetching modifier groups', error);
        return [];
      }

      if (!data) return [];

      return data.map((group: any) => {
        const parsedGroup = modifierGroupSchema.safeParse(group);
        if (!parsedGroup.success) {
          logger.warn('ModifierGroup validation failed', parsedGroup.error);
          return null;
        }

        const validGroup: ModifierGroup = parsedGroup.data;

        // Parse modifiers
        if (group.modifiers && Array.isArray(group.modifiers)) {
           const parsedOptions = group.modifiers
             .filter((m: any) => m.is_active && m.deleted_at === null)
             .map((m: any) => {
               const parsedMod = modifierOptionSchema.safeParse(m);
               if (!parsedMod.success) {
                  logger.warn('ModifierOption validation failed', parsedMod.error);
                  return null;
               }
               return parsedMod.data;
             })
             .filter((m: any): m is ModifierOption => m !== null);
             
           // Sort options
           validGroup.options = parsedOptions.sort((a, b) => a.sort_order - b.sort_order);
        } else {
           validGroup.options = [];
        }

        return validGroup;
      }).filter((g): g is ModifierGroup => g !== null);

    } catch (e) {
      logger.error('Unexpected error in ModifierRepository', e);
      return [];
    }
  }
}
