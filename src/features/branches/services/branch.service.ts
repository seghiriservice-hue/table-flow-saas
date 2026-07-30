import 'server-only';
import { BranchRepository } from '../repositories/branch.repository';
import { Branch } from '../models/branch.model';
import { InactiveEntityException } from '@/utils/domain-exceptions';

const branchRepo = new BranchRepository();

export class BranchService {
  async getActiveBranch(branchId: string, tenantId: string): Promise<Branch> {
    const branch = await branchRepo.findByIdAndTenantId(branchId, tenantId);
    if (!branch) {
      throw new InactiveEntityException('Branch');
    }
    return branch;
  }
}

export const branchService = new BranchService();
