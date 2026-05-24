'use client';

import { I18nProvider } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ReactNode } from 'react';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <Header />
      <main className="pt-16 min-h-screen">
        {children}
      </main>
      <Footer />
    </I18nProvider>
  );
}
