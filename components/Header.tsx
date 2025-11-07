import {Link} from '@/i18n/routing';
import {getTranslations} from 'next-intl/server';
import Auth from './Auth';
import LanguageSwitcher from './LanguageSwitcher';

export default async function Header() {
  const t = await getTranslations();
  return (
    <header className="w-full border-b bg-white/70 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-blue-600">{t('app.name')}</Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/" className="hover:text-blue-600">{t('nav.home')}</Link>
          <Link href="/listings" className="hover:text-blue-600">{t('nav.listings')}</Link>
          <Link href="/post" className="hover:text-blue-600">{t('nav.post')}</Link>
          <Link href="/admin" className="hover:text-blue-600">{t('nav.admin')}</Link>
          <LanguageSwitcher />
          <div className="hidden sm:block">
            <Auth />
          </div>
          <Link
            href="/"
            target="_blank"
            className="rounded-md border px-3 py-1 hover:bg-zinc-50"
          >
            Open in new tab
          </Link>
        </nav>
      </div>
    </header>
  );
}
