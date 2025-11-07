import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';

export default async function HomePage() {
  const t = await getTranslations();
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <section className="rounded-2xl border bg-pink-50 text-zinc-900 p-8 sm:p-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-700">{t('intro.title')}</h1>
        <p className="mt-3 text-lg text-pink-800">{t('intro.subtitle')}</p>
        <div className="mt-8 flex gap-4">
          <Link href="/listings" className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">{t('nav.listings')}</Link>
          <Link href="/post" className="inline-flex items-center rounded-md bg-pink-500 px-4 py-2 text-white hover:bg-pink-600">{t('nav.post')}</Link>
        </div>
      </section>
    </main>
  );
}
