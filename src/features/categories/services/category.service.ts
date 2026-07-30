import 'server-only';
import { CategoryRepository } from '../repositories/category.repository';
import { Category } from '../models/category.model';
import { InactiveEntityException } from '@/utils/domain-exceptions';

const categoryRepo = new CategoryRepository();

export class CategoryService {
  async getActiveCategories(tenantId: string): Promise<Category[]> {
    return await categoryRepo.findAllActiveByTenant(tenantId);
  }

  async getCategory(id: string, tenantId: string): Promise<Category> {
    const category = await categoryRepo.findByIdAndTenant(id, tenantId);
    if (!category) {
       throw new InactiveEntityException('Category');
    }
    return category;
  }
}

export const categoryService = new CategoryService();
