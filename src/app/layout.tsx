import type { Metadata } from 'next';
import './globals.css';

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
      <body>{children}</body>
    </html>
  );
}
