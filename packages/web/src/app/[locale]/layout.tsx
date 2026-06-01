import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '../globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Chatelier — Art In Human Form', template: '%s | Chatelier' },
  description: 'Studio de dans din București. Clase pentru adulți, copii și coregrafie pentru nuntă.',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'ro' | 'en')) {
    notFound();
  }

  // Load messages directly - no plugin dependency
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const messages: Record<string, any> = (
    await import(`../../../messages/${locale}.json`)
  ).default;

  return (
    <div lang={locale} className={`${poppins.variable} bg-[#0d0d0d] text-white antialiased min-h-screen`}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </NextIntlClientProvider>
    </div>
  );
}
