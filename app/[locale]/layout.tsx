import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getLocale} from 'next-intl/server';
import '../globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Lapsehoidja24',
  description: 'Find trusted babysitters near you – fast and easy. Lapsehoidja24 – where care meets trust.'
};

export default async function LocaleLayout({children}: {children: React.ReactNode}) {
  const locale = await getLocale();
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <body className="min-h-screen bg-white text-zinc-900">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Header />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
