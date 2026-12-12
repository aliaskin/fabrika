import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Fraunces, Plus_Jakarta_Sans, Yesteryear } from 'next/font/google';

import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { FloatingActionBar } from '@/components/layout/floating-action-bar';
import { ScrollProgress } from '@/components/shared/scroll-progress';
import { AdminProvider } from '@/components/admin/admin-provider';
import { AdminToolbar } from '@/components/admin/admin-toolbar';
import { ScholarshipPopup } from '@/components/shared/scholarship-popup';

import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap'
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap'
});

const yesteryear = Yesteryear({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-yesteryear',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://fabrikaegitim.com'),
  title: {
    default: 'Fabrika Eğitim Akademi | Beşiktaş LGS ve YKS Hazırlık',
    template: '%s | Fabrika Eğitim Akademi'
  },
  description:
    'Fabrika Eğitim Akademi, Beşiktaş’ta LGS ve YKS hazırlık için butik eğitim, deneme takibi, özel ders ve koçluk desteği sunar.',
  keywords: [
    'Beşiktaş LGS kursu',
    'Beşiktaş YKS kursu',
    'Fabrika Eğitim Akademi',
    'özel ders Beşiktaş',
    'koçluk ve deneme takibi'
  ],
  openGraph: {
    title: 'Fabrika Eğitim Akademi',
    description:
      'Beşiktaş’ta LGS ve YKS hazırlık için butik eğitim, deneme takibi, özel ders ve koçluk desteği.',
    type: 'website',
    locale: 'tr_TR'
  },
  robots: {
    index: true,
    follow: true
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fabrika Eğitim Akademi',
    description:
      'Beşiktaş’ta LGS ve YKS hazırlık için butik eğitim, deneme takibi, özel ders ve koçluk desteği.'
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1679392766922784');
fbq('track', 'PageView');`}
        </Script>
      </head>
      <body
        className={`${jakarta.variable} ${fraunces.variable} ${yesteryear.variable} font-sans antialiased bg-white text-black`}
      >
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1679392766922784&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <AdminProvider>
          <ScholarshipPopup />
          <ScrollProgress />
          <SiteHeader />
          <FloatingActionBar />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
          <AdminToolbar />
        </AdminProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
