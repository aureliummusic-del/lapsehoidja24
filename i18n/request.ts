import {getRequestConfig} from 'next-intl/server';
import type {AppLocale} from './routing';

export default getRequestConfig(async ({locale}) => {
  const l = (locale as AppLocale) ?? 'et';
  return {
    locale: l,
    messages: (await import(`../messages/${l}.json`)).default
  };
});
