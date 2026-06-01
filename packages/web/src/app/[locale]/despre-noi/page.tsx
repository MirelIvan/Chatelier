'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { team } from '@chatelier/shared';
import { AnimateIn } from '@/components/ui/AnimateIn';

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

function InitialsAvatar({ name, size = 'lg' }: { name: string; size?: 'md' | 'lg' }) {
  const initials = getInitials(name);
  const cls = size === 'lg'
    ? 'w-20 h-20 text-xl'
    : 'w-16 h-16 text-lg';
  return (
    <div
      className={`${cls} rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center font-bold text-primary mx-auto mb-4 select-none`}
    >
      {initials}
    </div>
  );
}

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    ro: { title: 'Comunitate', desc: 'O familie unită de pasiunea pentru dans, unde fiecare se simte acasă.' },
    en: { title: 'Community', desc: 'A family united by the passion for dance, where everyone feels at home.' },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    ro: { title: 'Excelență', desc: 'Standarde înalte, instructori dedicați, progrese reale pentru fiecare elev.' },
    en: { title: 'Excellence', desc: 'High standards, dedicated instructors, real progress for every student.' },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    ro: { title: 'Pasiune', desc: 'Dansul nu e doar mișcare — e expresie, bucurie și conectare cu tine însuți.' },
    en: { title: 'Passion', desc: "Dance isn't just movement — it's expression, joy and connection with yourself." },
  },
];

export default function AboutPage() {
  const t = useTranslations('aboutPage');
  const locale = useLocale() as 'ro' | 'en';
  const scheduleHref = locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#c5a05f12_0%,_transparent_70%)]" />
        <AnimateIn className="container-custom relative text-center">
          <span className="section-label">{t('hero.label')}</span>
          <h1 className="section-title mb-3">{t('hero.title')}</h1>
          <p className="gold-gradient-text text-xl font-semibold mb-6">{t('hero.subtitle')}</p>
          <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">{t('hero.description')}</p>
        </AnimateIn>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <div>
                <span className="section-label">{locale === 'ro' ? 'Povestea Noastră' : 'Our Story'}</span>
                <h2 className="section-title mb-8">{t('story.title')}</h2>
                <div className="space-y-4 text-white/70 leading-relaxed">
                  <p>{t('story.p1')}</p>
                  <p>{t('story.p2')}</p>
                  <p>{t('story.p3')}</p>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay="0.15s">
              <div className="relative">
                {/* Monogram panel */}
                <div className="aspect-square rounded-3xl bg-dark-card border border-dark-border overflow-hidden flex items-center justify-center relative">
                  <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage: 'radial-gradient(#c5a05f 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#c5a05f08_0%,_transparent_70%)]" />
                  <div className="relative text-center select-none">
                    <div
                      className="font-black leading-none gold-gradient-text"
                      style={{ fontSize: 'clamp(80px, 12vw, 130px)', letterSpacing: '-0.04em' }}
                    >
                      CH
                    </div>
                    <div className="text-white/20 text-xs tracking-[0.4em] uppercase mt-2">Studio</div>
                  </div>
                </div>
                {/* Badge */}
                <div className="absolute -bottom-4 -right-4 card-dark p-5">
                  <div className="text-3xl font-black gold-gradient-text">500+</div>
                  <div className="text-white/50 text-xs mt-1">
                    {locale === 'ro' ? 'Membri fericiți' : 'Happy members'}
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark-secondary">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <h2 className="section-title">{t('values.title')}</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimateIn key={v.ro.title} delay={`${i * 0.12}s`}>
                <div className="card-dark text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-5">
                    {v.icon}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{v[locale].title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{v[locale].desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimateIn>
            <div className="text-center mb-12">
              <span className="section-label">{locale === 'ro' ? 'Echipa' : 'Team'}</span>
              <h2 className="section-title">{t('team.title')}</h2>
              <p className="section-subtitle mx-auto">{t('team.subtitle')}</p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto gap-6">
            {team.map((member, i) => (
              <AnimateIn key={member.name} delay={`${i * 0.12}s`}>
                <div className="card-dark text-center h-full">
                  <InitialsAvatar name={member.name} size="lg" />
                  <h3 className="text-white font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role[locale]}</p>
                  {member.bio && (
                    <p className="text-white/50 text-sm leading-relaxed">{member.bio[locale]}</p>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-y border-primary/20">
        <AnimateIn className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {locale === 'ro' ? 'Alătură-te Familiei Chatelier' : 'Join the Chatelier Family'}
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            {locale === 'ro'
              ? 'Fie că ești la prima clasă sau ești deja pasionat de dans, te așteptăm cu brațele deschise.'
              : "Whether it's your first class or you're already passionate about dance, we welcome you with open arms."}
          </p>
          <Link href={scheduleHref} className="btn-primary text-base px-8 py-4">
            {locale === 'ro' ? 'Rezervă Prima Clasă' : 'Book Your First Class'}
          </Link>
        </AnimateIn>
      </section>
    </>
  );
}
