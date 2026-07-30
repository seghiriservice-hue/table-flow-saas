import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Recipe } from '../models/recipe.model';
import { recipeSchema } from '../schemas/inventory.schema';

export class RecipeRepository {
  async findByMenuItemId(menuItemId: string): Promise<Recipe[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .eq('menu_item_id', menuItemId);
      if (error || !data) return [];
      return data.map(d => {
        const p = recipeSchema.safeParse(d);
        return p.success ? p.data : null;
      }).filter((r): r is Recipe => r !== null);
    } catch (e) {
      return [];
    }
  }
}
