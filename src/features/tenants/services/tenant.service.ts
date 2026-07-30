import 'server-only';
import { cache } from 'react';
import { TenantRepository } from '../repositories/tenant.repository';
import { Tenant } from '../models/tenant.model';
import { headers } from 'next/headers';

const repository = new TenantRepository();

export class TenantService {
  async findById(id: string): Promise<Tenant | null> {
    return await tenantRepo.findById(id);
  }

  /**
   * Cached during request lifecycle to prevent multiple DB queries per request.
   */
  resolveTenantBySlug = cache(async (slug: string): Promise<Tenant | null> => {
    return await repository.findBySlug(slug);
  });

  resolveTenantByDomain = cache(async (domain: string): Promise<Tenant | null> => {
    return await repository.findByCustomDomain(domain);
  });

  /**
   * Retrieves the current tenant context from headers (injected by middleware)
   */
  getCurrentTenant = cache(async (): Promise<Tenant | null> => {
    const headersList = await headers();
    const slug = headersList.get('x-tenant-slug');
    const customDomain = headersList.get('x-tenant-domain');

    if (slug) {
      return this.resolveTenantBySlug(slug);
    }
    
    if (customDomain) {
      return this.resolveTenantByDomain(customDomain);
    }

    return null;
  });
}

export const tenantService = new TenantService();
