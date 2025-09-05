import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Noto_Sans_Arabic } from 'next/font/google';
import Head from 'next/head';
import { notFound } from 'next/navigation';

import './globals.css';
const notoSansArabic = Noto_Sans_Arabic({
  variable: '--font-notoSansArabic',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata = {
  keywords: siteConfig.keywords.join(', '),
  icons: {
    icon: '/icon.png',
  },
};
export const viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

export default async function RootLayout({ children, params }) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${notoSansArabic.variable} font-notoSansArabic antialiased`}
      >
        <Head>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
