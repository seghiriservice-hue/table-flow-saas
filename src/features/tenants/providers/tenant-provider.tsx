'use client';

import { createContext, ReactNode } from 'react';
import { Tenant } from '../models/tenant.model';

interface TenantContextType {
  tenant: Tenant | null;
}

export const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({
  children,
  initialTenant,
}: {
  children: ReactNode;
  initialTenant: Tenant | null;
}) {
  return (
    <TenantContext.Provider value={{ tenant: initialTenant }}>
      {children}
    </TenantContext.Provider>
  );
}
