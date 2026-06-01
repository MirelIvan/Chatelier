'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';

type NavChild = { label: string; href: string };
type NavLink = { label: string; href: string; children?: NavChild[] };

function getNavLinks(locale: string, t: (key: string) => string): NavLink[] {
  const base = `/${locale}`;
  const ro = locale === 'ro';
  return [
    { label: t('home'), href: base },
    { label: t('about'), href: ro ? `${base}/despre-noi` : `${base}/about` },
    {
      label: t('services'),
      href: '#',
      children: [
        { label: t('servicesAdults'), href: ro ? `${base}/servicii/adulti` : `${base}/services/adults` },
        { label: t('servicesKids'), href: ro ? `${base}/servicii/copii` : `${base}/services/kids` },
      ],
    },
    { label: t('wedding'), href: ro ? `${base}/dansul-mirilor` : `${base}/wedding` },
    { label: t('pricing'), href: ro ? `${base}/preturi` : `${base}/pricing` },
    { label: t('schedule'), href: ro ? `${base}/program` : `${base}/schedule` },
    { label: t('contact'), href: `${base}/contact` },
  ];
}

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const otherLocale = locale === 'ro' ? 'en' : 'ro';
  // Strip the current locale prefix and replace with the other locale
  const switchHref = `/${otherLocale}${pathname.replace(new RegExp(`^/${locale}`), '')}`;

  const navLinks = getNavLinks(locale, t);

  const isActive = (href: string) => {
    if (href === '#') return false;
    const base = `/${locale}`;
    if (href === base) return pathname === base || pathname === `${base}/`;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/95 backdrop-blur-md border-b border-dark-border shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-dark font-black text-sm group-hover:scale-110 transition-transform">
              C
            </div>
            <span className="font-bold text-lg tracking-wide text-white group-hover:text-primary transition-colors">
              Chatelier
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className="nav-link px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-white/5">
                    {link.label}
                    <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute top-full left-0 mt-1 w-44 bg-dark-card border border-dark-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className={`block px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${
                          isActive(child.href) ? 'text-primary' : 'text-white/70 hover:text-primary'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`nav-link px-3 py-2 rounded-lg hover:bg-white/5 ${
                    isActive(link.href) ? 'nav-link-active' : ''
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href={switchHref}
              className="hidden md:flex text-xs font-bold text-white/50 hover:text-primary transition-colors border border-white/20 hover:border-primary/50 rounded-full px-3 py-1"
            >
              {t('switchLang')}
            </Link>
            <Link
              href={locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`}
              className="hidden md:flex btn-primary text-xs px-5 py-2.5"
            >
              {t('book')}
            </Link>
            {/* Mobile Burger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-dark-secondary border-t border-dark-border`}
      >
        <div className="container-custom py-4 flex flex-col gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label}>
                <div className="text-white/40 text-xs uppercase tracking-wider px-3 py-2 mt-2">{link.label}</div>
                {link.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className={`block px-6 py-2.5 text-sm transition-colors ${
                      isActive(child.href) ? 'text-primary' : 'text-white/70 hover:text-primary'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`block px-3 py-2.5 text-sm rounded-lg transition-colors hover:bg-white/5 ${
                  isActive(link.href) ? 'text-primary' : 'text-white/80 hover:text-primary'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-dark-border px-3">
            <Link href={switchHref} className="btn-ghost text-xs px-4 py-2">
              {t('switchLang')}
            </Link>
            <Link
              href={locale === 'ro' ? `/${locale}/program` : `/${locale}/schedule`}
              className="btn-primary text-xs px-5 py-2.5 flex-1 text-center"
              onClick={() => setMobileOpen(false)}
            >
              {t('book')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
