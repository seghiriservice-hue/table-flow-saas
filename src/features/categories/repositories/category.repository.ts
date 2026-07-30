import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Category } from '../models/category.model';
import { categorySchema } from '../schemas/category.schema';
import { logger } from '@/utils/logger';

export class CategoryRepository {
  async findAllActiveByTenant(tenantId: string): Promise<Category[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('tenant_id', tenantId)
        .eq('status', 'ACTIVE')
        .is('deleted_at', null)
        .order('sort_order', { ascending: true });

      if (error) {
        logger.error('Error fetching active categories', error);
        return [];
      }
      if (!data) return [];

      return data.map((item: any) => {
        const parsed = categorySchema.safeParse(item);
        if (!parsed.success) {
          logger.warn('Category schema validation failed', { error: parsed.error, data: item });
          return null;
        }
        return parsed.data;
      }).filter((c): c is Category => c !== null);
    } catch (e) {
      logger.error('Unexpected error in CategoryRepository', e);
      return [];
    }
  }

  async findByIdAndTenant(id: string, tenantId: string): Promise<Category | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .is('deleted_at', null)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') {
          logger.error('Error fetching category', error);
        }
        return null;
      }
      if (!data) return null;

      const parsed = categorySchema.safeParse(data);
      if (!parsed.success) {
        logger.error('Category schema validation failed', parsed.error);
        return null;
      }
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in CategoryRepository', e);
      return null;
    }
  }
}
