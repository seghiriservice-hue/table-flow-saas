import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/lib/react-query/provider';

export const metadata: Metadata = {
  title: 'TableFlow',
  description: 'Multi-tenant restaurant ordering platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
