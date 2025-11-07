import {createNavigation} from 'next-intl/navigation';
import {defineRouting} from 'next-intl/routing';

export const locales = ['et', 'en', 'ru'] as const;
export type AppLocale = typeof locales[number];

export const defaultLocale: AppLocale = 'et';
export const localePrefix = 'always';

// Define pathnames with proper typing for next-intl v4
export const pathnames = {
  '/': {
    et: '/',
    en: '/en',
    ru: '/ru'
  },
  '/listings': '/listings',
  '/post': '/post',
  '/admin': '/admin'
} as const;

const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix,
  pathnames
});

export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);

// Export the routing configuration for middleware
export default routing;
