import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TuWebPro360 | Panel de Control',
  description: 'Sistema de gestión para venta de páginas web premium',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='es'>
      <body className='min-h-screen bg-background'>
        {children}
      </body>
    </html>
  );
}