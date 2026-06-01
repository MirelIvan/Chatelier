'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { kidsClasses, team } from '@chatelier/shared';
import { AnimateIn } from '@/components/ui/AnimateIn';

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

const classIcons = [
  // Sparkle / first star
  <svg key="sparkle" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>,
  // Star
  <svg key="star" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>,
  // Trophy / medal
  <svg key="trophy" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>,
];

export default function KidsPage() {
  const t = useTranslations('kidsPage');
  const locale = useLocale() as 'ro' | 'en';
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#c5a05f12_0%,_transparent_60%)]" />
        <div className="container-custom relative">
          <AnimateIn className="max-w-3xl">
            <span className="section-label">{t('hero.label')}</span>
            <h1 className="section-title mb-3">{t('hero.title')}</h1>
            <p className="gold-gradient-text text-xl font-semibold mb-5">{t('hero.subtitle')}</p>
            <p className="text-white/60 text-lg leading-relaxed mb-8">{t('hero.description')}</p>
            <Link href={scheduleHref} className="btn-primary">{t('enroll')}</Link>
          </AnimateIn>
        </div>
      </section>

      {/* Classes */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">{locale === 'ro' ? 'Clasele Noastre' : 'Our Classes'}</span>
              <h2 className="section-title">{t('classes')}</h2>
            </div>
          </AnimateIn>
          <div className="space-y-6">
            {kidsClasses.map((cls, i) => (
              <AnimateIn key={cls.id} delay={`${i * 0.1}s`}>
                <div className="card-dark">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      {classIcons[i]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-white">{cls.name}</h3>
                        <span className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-0.5">
                          {cls.ageRange[locale]}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm leading-relaxed mb-3">{cls.description[locale]}</p>
                      <div className="flex items-center gap-2 text-sm text-white/40">
                        <svg className="w-4 h-4 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {cls.instructors.join(', ')}
                      </div>
                    </div>
                    <Link href={scheduleHref} className="btn-outline text-sm shrink-0">
                      {t('enroll')} →
                    </Link>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="section-padding bg-dark-secondary">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <h2 className="section-title">{t('instructors')}</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto gap-6">
            {team.slice(0, 2).map((member, i) => (
              <AnimateIn key={member.name} delay={`${i * 0.12}s`}>
                <div className="card-dark text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center font-bold text-primary text-lg mx-auto mb-4 select-none">
                    {getInitials(member.name)}
                  </div>
                  <h3 className="text-white font-bold mb-1">{member.name}</h3>
                  <p className="text-primary text-sm mb-3">{member.role[locale]}</p>
                  {member.bio && (
                    <p className="text-white/50 text-sm leading-relaxed">{member.bio[locale]}</p>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
