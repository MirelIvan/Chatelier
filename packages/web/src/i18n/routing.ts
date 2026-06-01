import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ro', 'en'],
  defaultLocale: 'ro',
  pathnames: {
    '/': '/',
    '/about': {
      ro: '/despre-noi',
      en: '/about',
    },
    '/services/adults': {
      ro: '/servicii/adulti',
      en: '/services/adults',
    },
    '/services/kids': {
      ro: '/servicii/copii',
      en: '/services/kids',
    },
    '/wedding': {
      ro: '/dansul-mirilor',
      en: '/wedding',
    },
    '/pricing': {
      ro: '/preturi',
      en: '/pricing',
    },
    '/schedule': {
      ro: '/program',
      en: '/schedule',
    },
    '/contact': '/contact',
  },
});
