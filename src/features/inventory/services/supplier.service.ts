import 'server-only';
import { SupplierRepository } from '../repositories/supplier.repository';
import { Supplier } from '../models/supplier.model';
import { InactiveEntityException } from '@/utils/domain-exceptions';

const supplierRepo = new SupplierRepository();

export class SupplierService {
  async getSupplier(id: string, tenantId: string): Promise<Supplier> {
    const supplier = await supplierRepo.findByIdAndTenant(id, tenantId);
    if (!supplier) throw new InactiveEntityException('Supplier');
    return supplier;
  }
}

export const supplierService = new SupplierService();
