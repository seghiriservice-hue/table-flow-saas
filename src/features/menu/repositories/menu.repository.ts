import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { MenuItem } from '../models/menu.model';
import { menuItemSchema } from '../schemas/menu.schema';
import { logger } from '@/utils/logger';

export class MenuRepository {
  async findAllActiveByTenant(tenantId: string): Promise<MenuItem[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('tenant_id', tenantId)
        .eq('status', 'ACTIVE')
        .is('deleted_at', null);

      if (error) {
        logger.error('Error fetching active menu items', error);
        return [];
      }
      if (!data) return [];

      return data.map((item: any) => {
        const parsed = menuItemSchema.safeParse(item);
        if (!parsed.success) {
          logger.warn('MenuItem schema validation failed', { error: parsed.error, data: item });
          return null;
        }
        return parsed.data;
      }).filter((m): m is MenuItem => m !== null);
    } catch (e) {
      logger.error('Unexpected error in MenuRepository', e);
      return [];
    }
  }

  async findByCategoryId(categoryId: string): Promise<MenuItem[]> {
    try {
      const supabase = await createClient();
      const { data: micData, error: micError } = await supabase
        .from('menu_item_categories')
        .select('menu_item_id')
        .eq('category_id', categoryId);

      if (micError) {
        logger.error('Error fetching menu item associations', micError);
        return [];
      }
      
      if (!micData || micData.length === 0) return [];
      const itemIds = micData.map(mic => mic.menu_item_id);

      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .in('id', itemIds)
        .eq('status', 'ACTIVE')
        .is('deleted_at', null);

      if (error) {
        logger.error('Error fetching menu items by category', error);
        return [];
      }

      if (!data) return [];

      return data.map((item: any) => {
        const parsed = menuItemSchema.safeParse(item);
        if (!parsed.success) {
          logger.warn('MenuItem schema validation failed in category lookup', { error: parsed.error, data: item });
          return null;
        }
        return parsed.data;
      }).filter((m): m is MenuItem => m !== null);
    } catch (e) {
      logger.error('Unexpected error in MenuRepository.findByCategoryId', e);
      return [];
    }
  }

  async findByIdAndTenant(id: string, tenantId: string): Promise<MenuItem | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') {
          logger.error('Error fetching menu item', error);
        }
        return null;
      }
      if (!data) return null;

      const parsed = menuItemSchema.safeParse(data);
      if (!parsed.success) {
        logger.error('MenuItem schema validation failed', parsed.error);
        return null;
      }
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in MenuRepository.findByIdAndTenant', e);
      return null;
    }
  }
}
