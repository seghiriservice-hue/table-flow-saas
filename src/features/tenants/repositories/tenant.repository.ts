import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Tenant } from '../models/tenant.model';

export class TenantRepository {
  async findBySlug(slug: string): Promise<Tenant | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('tenants')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'ACTIVE')
      .is('deleted_at', null)
      .single();

    if (error || !data) return null;
    return data as Tenant;
  }

  async findByCustomDomain(domain: string): Promise<Tenant | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('tenants')
      .select('*')
      .eq('custom_domain', domain)
      .eq('status', 'ACTIVE')
      .is('deleted_at', null)
      .single();

    if (error || !data) return null;
    return data as Tenant;
  }

  async findById(id: string): Promise<Tenant | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('tenants')
      .select('*')
      .eq('id', id)
      .is('deleted_at', null)
      .single();

    if (error || !data) return null;
    return data as Tenant;
  }
}
