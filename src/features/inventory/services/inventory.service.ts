import 'server-only';
import { InventoryRepository } from '../repositories/inventory.repository';
import { StockMovementRepository } from '../repositories/stock-movement.repository';
import { InventoryItem } from '../models/inventory-item.model';
import { InsufficientStockException, InvalidInventoryMovementException } from '@/utils/inventory-exceptions';
import { recipeService } from './recipe.service';
import { InactiveEntityException } from '@/utils/domain-exceptions';

const invRepo = new InventoryRepository();
const movementRepo = new StockMovementRepository();

export class InventoryService {
  async getLowStockItems(tenantId: string): Promise<InventoryItem[]> {
    return await invRepo.findLowStockByTenant(tenantId);
  }

  async consumeIngredients(tenantId: string, menuItemId: string, orderQuantity: number, referenceId: string): Promise<void> {
    if (orderQuantity <= 0) throw new InvalidInventoryMovementException('Quantity must be positive');
    
    const requirements = await recipeService.calculateRecipeConsumption(menuItemId, orderQuantity);
    
    // Validate all stock first (prevent partial deductions)
    const itemsToDeduct = [];
    for (const req of requirements) {
      const item = await invRepo.findByIdAndTenant(req.ingredient_id, tenantId);
      if (!item) throw new InactiveEntityException(`Ingredient ${req.ingredient_id}`);
      
      const newStock = Number(item.current_stock) - req.required_quantity;
      if (newStock < 0) {
        throw new InsufficientStockException(req.ingredient_id, req.required_quantity, item.current_stock);
      }
      itemsToDeduct.push({ item, newStock, deduction: req.required_quantity });
    }
    
    // Execute deductions and write history
    for (const deduction of itemsToDeduct) {
      await invRepo.updateStock(deduction.item.id, tenantId, deduction.newStock);
      await movementRepo.create({
        tenant_id: tenantId,
        ingredient_id: deduction.item.id,
        transaction_type: 'CONSUMPTION',
        quantity: -deduction.deduction,
        reference_id: referenceId
      });
    }
  }

  async adjustInventory(tenantId: string, ingredientId: string, amount: number, referenceId: string | null = null): Promise<void> {
    if (amount === 0) return;
    
    const item = await invRepo.findByIdAndTenant(ingredientId, tenantId);
    if (!item) throw new InactiveEntityException('Ingredient');
    
    const newStock = Number(item.current_stock) + amount;
    if (newStock < 0) {
      throw new InsufficientStockException(ingredientId, Math.abs(amount), item.current_stock);
    }
    
    await invRepo.updateStock(ingredientId, tenantId, newStock);
    await movementRepo.create({
      tenant_id: tenantId,
      ingredient_id: ingredientId,
      transaction_type: 'ADJUSTMENT',
      quantity: amount,
      reference_id: referenceId
    });
  }
}

export const inventoryService = new InventoryService();
