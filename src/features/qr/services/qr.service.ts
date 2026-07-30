import 'server-only';
import { QrRepository } from '../repositories/qr.repository';
import { QrCode, QrContext } from '../models/qr.model';
import { InactiveEntityException, ExpiredEntityException, TenantMismatchException } from '@/utils/domain-exceptions';
import { NotFoundError } from '@/utils/errors';
import { tenantService } from '@/features/tenants/services/tenant.service';
import { branchService } from '@/features/branches/services/branch.service';
import { tableService } from '@/features/tables/services/table.service';

const qrRepo = new QrRepository();

export class QrService {
  async resolveQrToken(token: string): Promise<QrContext> {
    // 1. Fetch QR
    const qrCode = await qrRepo.findByToken(token);
    if (!qrCode) {
      throw new NotFoundError('QR code not found');
    }

    // 2. Validate QR Status & Expiry
    if (qrCode.status !== 'ACTIVE') {
      throw new InactiveEntityException('QR Code');
    }
    if (qrCode.expires_at && new Date(qrCode.expires_at) < new Date()) {
      throw new ExpiredEntityException('QR Code');
    }

    // 3. Resolve & Validate Tenant
    // Since we don't know the tenant context initially (external user scanning),
    // we query tenant service bypassing the request middleware context.
    // Assuming tenantService has a method to get by ID securely.
    const tenant = await tenantService.findById(qrCode.tenant_id);
    if (!tenant) {
       throw new InactiveEntityException('Tenant');
    }
    if (tenant.status === 'SUSPENDED' || tenant.status === 'PENDING_DELETION') {
       throw new InactiveEntityException('Tenant', 'Tenant is currently inactive');
    }

    // 4. Resolve & Validate Branch
    const branch = await branchService.getActiveBranch(qrCode.branch_id, tenant.id);
    if (branch.tenant_id !== tenant.id) {
       throw new TenantMismatchException('Branch does not belong to this tenant');
    }

    // 5. Resolve & Validate Table (if applicable)
    let table = null;
    if (qrCode.table_id) {
       table = await tableService.getActiveTable(qrCode.table_id, tenant.id);
       if (table.branch_id !== branch.id) {
          throw new TenantMismatchException('Table does not belong to this branch');
       }
    }

    return {
      tenant,
      branch,
      table,
      qrCode,
    };
  }
}

export const qrService = new QrService();
