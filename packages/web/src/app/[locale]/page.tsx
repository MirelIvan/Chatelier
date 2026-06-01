'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { AnimateIn } from '@/components/ui/AnimateIn';

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold gold-gradient-text mb-1">{value}</div>
      <div className="text-white/50 text-sm">{label}</div>
    </div>
  );
}

function ServiceCard({
  icon,
  title,
  description,
  features,
  href,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  href: string;
  cta: string;
}) {
  return (
    <div className="card-dark group flex flex-col">
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed mb-5 flex-1">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-white/70">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <Link href={href} className="btn-outline text-sm mt-auto">
        {cta} →
      </Link>
    </div>
  );
}

function ValueCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary">
        {icon}
      </div>
      <h4 className="font-semibold text-white text-sm mb-1">{title}</h4>
      <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
    </div>
  );
}

// SVG icons for service cards
const IconMusic = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
  </svg>
);

const IconStar = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const IconRings = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="8" cy="12" r="5" strokeWidth={1.5} />
    <circle cx="16" cy="12" r="5" strokeWidth={1.5} />
  </svg>
);

export default function HomePage() {
  const t = useTranslations('hero');
  const tStats = useTranslations('stats');
  const tServices = useTranslations('services');
  const tAbout = useTranslations('about');
  const tPricing = useTranslations('pricing');
  const locale = useLocale();

  const adultsHref = locale === 'ro' ? `/${locale}/servicii/adulti` : `/${locale}/services/adults`;
  const kidsHref = locale === 'ro' ? `/${locale}/servicii/copii` : `/${locale}/services/kids`;
  const weddingHref = locale === 'ro' ? `/${locale}/dansul-mirilor` : `/${locale}/wedding`;
  const pricingHref = locale === 'ro' ? `/${locale}/preturi` : `/${locale}/pricing`;
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;
  const aboutHref = locale === 'ro' ? `/${locale}/despre-noi` : `/${locale}/about`;

  const tagline = t('tagline');
  const words = tagline.split(' ');
  const lastWord = words.slice(-1)[0];
  const firstWords = words.slice(0, -1).join(' ');

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-dark">
          {/* Radial glows */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#c5a05f1a_0%,_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#c5a05f0a_0%,_transparent_50%)]" />
          {/* Subtle dot grid */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(#c5a05f 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          {/* Decorative arc */}
          <svg
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] opacity-[0.04]"
            viewBox="0 0 900 300"
            fill="none"
          >
            <ellipse cx="450" cy="300" rx="450" ry="200" stroke="#c5a05f" strokeWidth="1" />
            <ellipse cx="450" cy="300" rx="330" ry="150" stroke="#c5a05f" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative container-custom text-center pt-32 pb-20">
          <AnimateIn animation="fade">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-xs font-medium tracking-widest uppercase">Chatelier Studio</span>
            </div>
          </AnimateIn>

          <AnimateIn delay="0.1s">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
              <span className="gold-gradient-text">{firstWords}</span>
              <br />
              <span className="text-white">{lastWord}</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay="0.2s">
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('subtitle')}
            </p>
          </AnimateIn>

          <AnimateIn delay="0.3s">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={scheduleHref} className="btn-primary text-base px-8 py-4 w-full sm:w-auto">
                {t('ctaPrimary')}
              </Link>
              <Link href={aboutHref} className="btn-outline text-base px-8 py-4 w-full sm:w-auto">
                {t('ctaSecondary')}
              </Link>
            </div>
          </AnimateIn>

          <div className="mt-20 flex flex-col items-center gap-2 text-white/30 text-xs">
            <span>{t('scrollHint')}</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 border-y border-dark-border bg-dark-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {[
              { value: '500+', label: tStats('members') },
              { value: '20+', label: tStats('classes') },
              { value: '5+', label: tStats('years') },
              { value: '8', label: tStats('instructors') },
            ].map((s, i) => (
              <AnimateIn key={s.label} delay={`${i * 0.1}s`}>
                <StatCard value={s.value} label={s.label} />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-14">
              <span className="section-label">{tServices('sectionLabel')}</span>
              <h2 className="section-title">{tServices('sectionTitle')}</h2>
              <p className="section-subtitle mx-auto">{tServices('sectionSubtitle')}</p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <IconMusic />,
                title: tServices('adults.title'),
                description: tServices('adults.description'),
                features: [tServices('adults.feature1'), tServices('adults.feature2'), tServices('adults.feature3')],
                href: adultsHref,
              },
              {
                icon: <IconStar />,
                title: tServices('kids.title'),
                description: tServices('kids.description'),
                features: [tServices('kids.feature1'), tServices('kids.feature2'), tServices('kids.feature3')],
                href: kidsHref,
              },
              {
                icon: <IconRings />,
                title: tServices('wedding.title'),
                description: tServices('wedding.description'),
                features: [tServices('wedding.feature1'), tServices('wedding.feature2'), tServices('wedding.feature3')],
                href: weddingHref,
              },
            ].map((card, i) => (
              <AnimateIn key={card.title} delay={`${i * 0.12}s`}>
                <ServiceCard {...card} cta={tServices('learnMore')} />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="section-padding bg-dark-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <div className="relative">
                {/* Monogram panel instead of empty emoji box */}
                <div className="aspect-[4/3] rounded-3xl bg-dark-card border border-dark-border overflow-hidden flex items-center justify-center relative">
                  {/* Background grid */}
                  <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage: 'linear-gradient(#c5a05f 1px, transparent 1px), linear-gradient(90deg, #c5a05f 1px, transparent 1px)',
                      backgroundSize: '40px 40px',
                    }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#c5a05f0a_0%,_transparent_70%)]" />
                  {/* Monogram */}
                  <div className="relative text-center select-none">
                    <div
                      className="font-black leading-none gold-gradient-text"
                      style={{ fontSize: 'clamp(80px, 14vw, 140px)', letterSpacing: '-0.04em' }}
                    >
                      CH
                    </div>
                    <div className="text-white/20 text-xs tracking-[0.4em] uppercase mt-2">Studio</div>
                  </div>
                </div>
                {/* Stat badge — top left */}
                <div className="absolute -top-4 -left-4 bg-dark-card border border-primary/30 rounded-2xl px-4 py-3 shadow-xl">
                  <div className="text-2xl font-black gold-gradient-text">5+</div>
                  <div className="text-white/50 text-xs">{tStats('years')}</div>
                </div>
                {/* Stat badge — bottom right */}
                <div className="absolute -bottom-4 -right-4 bg-dark-card border border-primary/30 rounded-2xl px-4 py-3 shadow-xl">
                  <div className="text-2xl font-black gold-gradient-text">500+</div>
                  <div className="text-white/50 text-xs">{tStats('members')}</div>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay="0.15s">
              <div>
                <span className="section-label">{tAbout('sectionLabel')}</span>
                <h2 className="section-title mb-6">{tAbout('sectionTitle')}</h2>
                <div className="divider-gold mb-6" />
                <p className="text-white/70 leading-relaxed mb-4">{tAbout('paragraph1')}</p>
                <p className="text-white/70 leading-relaxed mb-8">{tAbout('paragraph2')}</p>
                <div className="grid grid-cols-3 gap-2 mb-8">
                  <ValueCard
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    }
                    title={tAbout('value1Title')}
                    desc={tAbout('value1Desc')}
                  />
                  <ValueCard
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138z" />
                      </svg>
                    }
                    title={tAbout('value2Title')}
                    desc={tAbout('value2Desc')}
                  />
                  <ValueCard
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    }
                    title={tAbout('value3Title')}
                    desc={tAbout('value3Desc')}
                  />
                </div>
                <Link href={aboutHref} className="btn-primary">
                  {tAbout('cta')} →
                </Link>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Pricing CTA ── */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <AnimateIn>
            <span className="section-label">{tPricing('sectionLabel')}</span>
            <h2 className="section-title mb-4">{tPricing('sectionTitle')}</h2>
            <p className="section-subtitle mx-auto mb-10">{tPricing('sectionSubtitle')}</p>
            <Link href={pricingHref} className="btn-primary text-base px-8 py-4">
              {locale === 'ro' ? 'Vezi Prețurile →' : 'View Pricing →'}
            </Link>
          </AnimateIn>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-y border-primary/20">
        <div className="container-custom text-center">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {locale === 'ro' ? 'Gata să Dansezi?' : 'Ready to Dance?'}
            </h2>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              {locale === 'ro'
                ? 'Rezervă prima ta clasă astăzi și descoperă comunitatea Chatelier.'
                : 'Book your first class today and discover the Chatelier community.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={scheduleHref} className="btn-primary text-base px-8 py-4">
                {locale === 'ro' ? 'Rezervă Acum' : 'Book Now'}
              </Link>
              <Link href={`/${locale}/contact`} className="btn-outline text-base px-8 py-4">
                {locale === 'ro' ? 'Contactează-ne' : 'Contact Us'}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
