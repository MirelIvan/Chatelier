'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { AnimateIn } from '@/components/ui/AnimateIn';

function ProcessStep({ number, title, desc }: { number: number; title: string; desc: string }) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm shrink-0">
          {number}
        </div>
        {number < 4 && <div className="w-px flex-1 bg-dark-border mt-2" />}
      </div>
      <div className="pb-8">
        <h4 className="font-semibold text-white mb-1">{title}</h4>
        <p className="text-white/60 text-sm">{desc}</p>
      </div>
    </div>
  );
}

const whyIcons = [
  // Sparkle / personalization
  <svg key="sparkle" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>,
  // Clock / flexibility
  <svg key="clock" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2" />
  </svg>,
  // Heart / experience
  <svg key="heart" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>,
];

export default function WeddingPage() {
  const t = useTranslations('wedding');
  const locale = useLocale();
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#c5a05f15_0%,_transparent_70%)]" />
        <AnimateIn className="container-custom relative text-center">
          <span className="section-label">{t('hero.label')}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-3">
            {t('hero.title')}
          </h1>
          <p className="gold-gradient-text text-2xl md:text-3xl font-bold mb-6">
            {t('hero.subtitle')}
          </p>
          <p className="text-white/60 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            {t('hero.description')}
          </p>
          <Link href={scheduleHref} className="btn-primary text-base px-8 py-4">
            {t('cta')}
          </Link>
        </AnimateIn>
      </section>

      {/* Why us */}
      <section className="section-padding bg-dark-secondary">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <h2 className="section-title">{t('why.title')}</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t('why.point1Title'), desc: t('why.point1Desc'), icon: whyIcons[0] },
              { title: t('why.point2Title'), desc: t('why.point2Desc'), icon: whyIcons[1] },
              { title: t('why.point3Title'), desc: t('why.point3Desc'), icon: whyIcons[2] },
            ].map((p, i) => (
              <AnimateIn key={p.title} delay={`${i * 0.12}s`}>
                <div className="card-dark text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-5">
                    {p.icon}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{p.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <AnimateIn>
              <div>
                <span className="section-label">{locale === 'ro' ? 'Procesul Nostru' : 'Our Process'}</span>
                <h2 className="section-title mb-10">{t('process.title')}</h2>
                <ProcessStep number={1} title={t('process.step1')} desc={t('process.step1Desc')} />
                <ProcessStep number={2} title={t('process.step2')} desc={t('process.step2Desc')} />
                <ProcessStep number={3} title={t('process.step3')} desc={t('process.step3Desc')} />
                <ProcessStep number={4} title={t('process.step4')} desc={t('process.step4Desc')} />
              </div>
            </AnimateIn>

            <AnimateIn delay="0.15s">
              <div className="lg:sticky lg:top-32">
                <div className="card-dark text-center p-10">
                  {/* SVG rings motif instead of emoji */}
                  <div className="flex items-center justify-center mb-6">
                    <svg className="w-20 h-20 text-primary" fill="none" stroke="currentColor" viewBox="0 0 80 80">
                      <circle cx="30" cy="40" r="18" strokeWidth="2" />
                      <circle cx="50" cy="40" r="18" strokeWidth="2" />
                      {/* Inner glow rings */}
                      <circle cx="30" cy="40" r="12" strokeWidth="0.75" strokeOpacity="0.4" />
                      <circle cx="50" cy="40" r="12" strokeWidth="0.75" strokeOpacity="0.4" />
                    </svg>
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-3">
                    {locale === 'ro' ? 'Ziua Voastră Specială' : 'Your Special Day'}
                  </h3>
                  <p className="text-white/60 mb-8 leading-relaxed">
                    {locale === 'ro'
                      ? 'Contactați-ne astăzi pentru o consultație gratuită și facem împreună primul pas spre dansul perfect.'
                      : 'Contact us today for a free consultation and together we take the first step toward the perfect dance.'}
                  </p>
                  <Link href={scheduleHref} className="btn-primary w-full text-center">
                    {t('cta')}
                  </Link>
                  <div className="mt-4 text-white/40 text-sm">
                    {locale === 'ro' ? 'Sau sună la ' : 'Or call '}
                    <a href="tel:+40774006199" className="text-primary hover:underline">+40 774 006 199</a>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
