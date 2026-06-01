'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { pricingTiers } from '@chatelier/shared';
import { AnimateIn } from '@/components/ui/AnimateIn';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const locale = useLocale() as 'ro' | 'en';
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#c5a05f12_0%,_transparent_60%)]" />
        <AnimateIn className="container-custom relative text-center">
          <span className="section-label">{t('sectionLabel')}</span>
          <h1 className="section-title mb-4">{t('sectionTitle')}</h1>
          <p className="text-white/60 max-w-2xl mx-auto">{t('sectionSubtitle')}</p>
        </AnimateIn>
      </section>

      {/* Pricing Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map((tier, i) => (
              <AnimateIn key={tier.id} delay={`${i * 0.1}s`}>
                <div
                  className={`relative flex flex-col rounded-2xl p-6 border transition-all duration-300 h-full ${
                    tier.highlighted
                      ? 'bg-primary/10 border-primary shadow-xl shadow-primary/10 scale-[1.02]'
                      : 'bg-dark-card border-dark-border hover:border-primary/30'
                  }`}
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-dark text-xs font-bold px-4 py-1 rounded-full">
                        {t('popular')}
                      </span>
                    </div>
                  )}

                  <div className="mb-5">
                    <h3 className="font-bold text-white text-lg mb-1">{tier.name[locale]}</h3>
                    {tier.id === 'trial' ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black gold-gradient-text">{t('free')}</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black gold-gradient-text">{tier.price}</span>
                        <span className="text-white/50 text-sm">{tier.currency}</span>
                        <span className="text-white/50 text-sm">{tier.period[locale]}</span>
                      </div>
                    )}
                  </div>

                  <div className="divider-gold mb-5" />

                  <ul className="space-y-3 flex-1 mb-6">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-white/70">
                        <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {f[locale]}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={scheduleHref}
                    className={tier.highlighted ? 'btn-primary text-sm text-center' : 'btn-outline text-sm text-center'}
                  >
                    {t('cta')}
                  </Link>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn>
            <p className="text-center text-white/40 text-sm mt-10">
              {t('contact')}{' '}
              <Link href={`/${locale}/contact`} className="text-primary hover:underline">
                {locale === 'ro' ? 'Contactează-ne' : 'Contact us'}
              </Link>
            </p>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
