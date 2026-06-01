'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { AnimateIn } from '@/components/ui/AnimateIn';

const styles = [
  {
    key: 'latin',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Music note — represents Latin rhythm */}
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
  },
  {
    key: 'ballroom',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Crown / elegance */}
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 17l3-8 4 5 4-9 4 12M3 17h18" />
      </svg>
    ),
  },
  {
    key: 'contemporary',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Abstract movement / wave */}
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    key: 'fitness',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Activity / heartbeat */}
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
] as const;

export default function AdultsPage() {
  const t = useTranslations('adultsPage');
  const locale = useLocale();
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#c5a05f12_0%,_transparent_60%)]" />
        <div className="container-custom relative">
          <AnimateIn className="max-w-3xl">
            <span className="section-label">{t('hero.label')}</span>
            <h1 className="section-title mb-3">{t('hero.title')}</h1>
            <p className="gold-gradient-text text-xl font-semibold mb-5">{t('hero.subtitle')}</p>
            <p className="text-white/60 text-lg leading-relaxed mb-8">{t('hero.description')}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={scheduleHref} className="btn-primary">{t('schedule')}</Link>
              <Link href={locale === 'ro' ? `/${locale}/preturi` : `/${locale}/pricing`} className="btn-outline">
                {locale === 'ro' ? 'Vezi Prețurile' : 'View Pricing'}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Dance Styles */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">{locale === 'ro' ? 'Stiluri de Dans' : 'Dance Styles'}</span>
              <h2 className="section-title">{t('styles.title')}</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {styles.map((s, i) => (
              <AnimateIn key={s.key} delay={`${i * 0.1}s`}>
                <div className="card-dark text-center group cursor-default h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2">
                    {t(`styles.${s.key}` as Parameters<typeof t>[0])}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {t(`styles.${s.key}Desc` as Parameters<typeof t>[0])}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark-secondary">
        <AnimateIn className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {locale === 'ro' ? 'Pregătit să Începi?' : 'Ready to Start?'}
          </h2>
          <p className="text-white/60 mb-8">
            {locale === 'ro'
              ? 'Prima clasă de probă este gratuită. Vino să dansezi cu noi!'
              : 'The first trial class is free. Come dance with us!'}
          </p>
          <Link href={scheduleHref} className="btn-primary text-base px-8 py-4">
            {locale === 'ro' ? 'Rezervă Clasa de Probă' : 'Book Trial Class'}
          </Link>
        </AnimateIn>
      </section>
    </>
  );
}
