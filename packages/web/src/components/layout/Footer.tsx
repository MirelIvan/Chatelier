'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { brand } from '@chatelier/shared';

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/50 transition-all duration-200"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  const base = `/${locale}`;
  const aboutHref = locale === 'ro' ? `${base}/despre-noi` : `${base}/about`;
  const adultsHref = locale === 'ro' ? `${base}/servicii/adulti` : `${base}/services/adults`;
  const kidsHref = locale === 'ro' ? `${base}/servicii/copii` : `${base}/services/kids`;
  const weddingHref = locale === 'ro' ? `${base}/dansul-mirilor` : `${base}/wedding`;
  const pricingHref = locale === 'ro' ? `${base}/preturi` : `${base}/pricing`;
  const scheduleHref = locale === 'ro' ? `${base}/program` : `${base}/schedule`;

  return (
    <footer className="bg-dark-secondary border-t border-dark-border mt-0">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-dark font-black text-sm">C</div>
              <span className="font-bold text-lg text-white">Chatelier</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t('tagline')}
            </p>
            <div className="flex items-center gap-2">
              <SocialIcon href={brand.social.facebook} label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={brand.social.instagram} label="Instagram">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </SocialIcon>
              <SocialIcon href={brand.social.tiktok} label="TikTok">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.28 8.28 0 0 0 4.84 1.55V6.79a4.85 4.85 0 0 1-1.07-.1z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={brand.social.whatsapp} label="WhatsApp">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">{t('links')}</h3>
            <ul className="space-y-3">
              {[
                { label: tNav('home'), href: `/${locale}` },
                { label: tNav('about'), href: aboutHref },
                { label: tNav('wedding'), href: weddingHref },
                { label: tNav('pricing'), href: pricingHref },
                { label: tNav('schedule'), href: scheduleHref },
                { label: tNav('contact'), href: `/${locale}/contact` },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 hover:text-primary text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">{t('services')}</h3>
            <ul className="space-y-3">
              {[
                { label: tNav('servicesAdults'), href: adultsHref },
                { label: tNav('servicesKids'), href: kidsHref },
                { label: tNav('wedding'), href: weddingHref },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 hover:text-primary text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">{t('contact')}</h3>
            <ul className="space-y-4">
              <li>
                <a href={brand.contact.phoneHref} className="flex items-start gap-3 text-white/50 hover:text-primary transition-colors group">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary/60 group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm">{brand.contact.phone}</span>
                </a>
              </li>
              <li>
                <a href={brand.contact.emailHref} className="flex items-start gap-3 text-white/50 hover:text-primary transition-colors group">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary/60 group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">{brand.contact.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm leading-relaxed">{brand.contact.addressShort}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-border">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} {brand.company.name}. {t('rights')}.
          </p>
          <div className="flex items-center gap-5">
            <Link href="#" className="text-white/30 hover:text-primary text-xs transition-colors">{t('privacy')}</Link>
            <Link href="#" className="text-white/30 hover:text-primary text-xs transition-colors">{t('terms')}</Link>
            <Link href="#" className="text-white/30 hover:text-primary text-xs transition-colors">{t('cookies')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
