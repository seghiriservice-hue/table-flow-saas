import './globals.css';
import { Providers } from '@/lib/react-query/provider';
import { TenantProvider } from '@/features/tenants/providers/tenant-provider';
import { tenantService } from '@/features/tenants/services/tenant.service';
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

  return (
    <html lang="en">
      <body>
        <TenantProvider initialTenant={tenant}>
          <Providers>{children}</Providers>
        </TenantProvider>
      </body>
    </html>
  );
}
