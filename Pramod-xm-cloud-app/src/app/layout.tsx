import './globals.css';
import type { Metadata } from 'next';
import { AppProviders } from '@/providers/AppProviders';


export const metadata: Metadata = {
  title: 'CWS – XM Cloud',
  description: 'Sitecore Content SDK + Next.js 15 App Router',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
