import 'server-only';
import { TableRepository } from '../repositories/table.repository';
import { Table } from '../models/table.model';
import { InactiveEntityException } from '@/utils/domain-exceptions';

const tableRepo = new TableRepository();

export class TableService {
  async getActiveTable(tableId: string, tenantId: string): Promise<Table> {
    const table = await tableRepo.findByIdAndTenantId(tableId, tenantId);
    if (!table) {
      throw new InactiveEntityException('Table');
    }
    if (table.status === 'OUT_OF_SERVICE') {
      throw new InactiveEntityException('Table', 'Table is currently out of service');
    }
    return table;
  }
}

export const tableService = new TableService();
