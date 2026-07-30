import 'server-only';
import { RecipeRepository } from '../repositories/recipe.repository';
import { Recipe } from '../models/recipe.model';

const recipeRepo = new RecipeRepository();

export class RecipeService {
  async calculateRecipeConsumption(menuItemId: string, quantity: number): Promise<{ ingredient_id: string; required_quantity: number }[]> {
    const recipes = await recipeRepo.findByMenuItemId(menuItemId);
    return recipes.map(r => ({
      ingredient_id: r.ingredient_id,
      required_quantity: Number(r.quantity) * quantity
    }));
  }
}

export const recipeService = new RecipeService();
