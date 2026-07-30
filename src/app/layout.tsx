import './globals.css';
import { Providers } from '@/lib/react-query/provider';
import { TenantProvider } from '@/features/tenants/providers/tenant-provider';
import { tenantService } from '@/features/tenants/services/tenant.service';
import { CurrentUserProvider } from '@/features/employees/providers/current-user-provider';
import { identityService } from '@/features/employees/services/identity.service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TableFlow',
  description: 'Enterprise Restaurant SaaS',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tenant = await tenantService.getCurrentTenant();
  const currentUserContext = await identityService.getCurrentUserContext();

  return (
    <html lang="en">
      <body>
        <TenantProvider initialTenant={tenant}>
          <CurrentUserProvider initialContext={currentUserContext}>
            <Providers>{children}</Providers>
          </CurrentUserProvider>
        </TenantProvider>
      </body>
    </html>
  );
}
