'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { AnimateIn } from '@/components/ui/AnimateIn';

const CalendarIcon = () => (
  <svg className="w-12 h-12 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const CancelIcon = () => (
  <svg className="w-10 h-10 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default function SchedulePage() {
  const t = useTranslations('schedule');
  const locale = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#c5a05f12_0%,_transparent_60%)]" />
        <AnimateIn className="container-custom relative text-center">
          <span className="section-label">{t('hero.label')}</span>
          <h1 className="section-title mb-4">{t('hero.title')}</h1>
          <p className="text-white/50 text-xl mb-2">{t('hero.subtitle')}</p>
          <p className="text-white/60 max-w-2xl mx-auto">{t('hero.description')}</p>
        </AnimateIn>
      </section>

      {/* Booking area */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimateIn>
            <div className="bg-dark-card border border-dark-border rounded-3xl overflow-hidden">
              <div className="p-6 border-b border-dark-border flex items-center justify-between">
                <h2 className="text-white font-semibold">{t('book')}</h2>
                <span className="text-white/30 text-sm">UpFit Platform</span>
              </div>
              {/* Booking widget placeholder */}
              <div className="min-h-[600px] flex items-center justify-center bg-dark">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <CalendarIcon />
                  </div>
                  <p className="text-white/40 text-sm mb-6 max-w-xs mx-auto">
                    {locale === 'ro'
                      ? 'Sistemul de rezervare va fi integrat aici via UpFit sau altă platformă de booking.'
                      : 'The booking system will be integrated here via UpFit or another booking platform.'}
                  </p>
                  <a
                    href={`mailto:chatelier.studio@gmail.com?subject=${encodeURIComponent(locale === 'ro' ? 'Rezervare clasa dans' : 'Dance class booking')}`}
                    className="btn-primary text-sm"
                  >
                    {locale === 'ro' ? 'Rezervă prin Email' : 'Book via Email'}
                  </a>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Cancel section */}
      <section className="pb-20">
        <div className="container-custom">
          <AnimateIn>
            <div className="card-dark max-w-2xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <CancelIcon />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{t('cancel.title')}</h3>
              <p className="text-white/60 text-sm mb-6">{t('cancel.desc')}</p>
              <Link href={`/${locale}/contact`} className="btn-outline text-sm">
                {locale === 'ro' ? 'Contactează-ne pentru Anulare' : 'Contact Us to Cancel'}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
