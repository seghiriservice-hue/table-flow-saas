import { Tenant } from '@/features/tenants/models/tenant.model';
import { Branch } from '@/features/branches/models/branch.model';
import { Table } from '@/features/tables/models/table.model';

export type QrCodeStatus = 'ACTIVE' | 'INACTIVE';

export interface QrCode {
  id: string;
  tenant_id: string;
  branch_id: string;
  table_id: string | null;
  token: string;
  version: number;
  expires_at: string | null;
  status: QrCodeStatus;
  created_at: string;
  updated_at: string;
}

export interface QrContext {
  tenant: Tenant;
  branch: Branch;
  table: Table | null;
  qrCode: QrCode;
}
