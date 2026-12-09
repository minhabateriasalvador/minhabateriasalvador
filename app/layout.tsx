import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { MobileContact } from './mobile-contact';
import { SiteHeader, SiteFooter, SiteGtm, SiteSchema } from './site-shell';
import { ContactEvents } from './contact-events';
import { GoogleAdsAttribution } from './google-ads-attribution';
import { ScrollReveal } from './scroll-reveal';
import { indexable, site, social } from './site';
import './globals.css';

const metropolis = localFont({
  src: [
    { path: './fonts/metropolis-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/metropolis-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/metropolis-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/metropolis-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-metropolis',
  display: 'swap',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Bateria Salvador | Disk Bateria Moura, Heliar e Zetta', template: '%s' },
  description: 'Disk Bateria Salvador com entrega rápida e instalação grátis. Bateria Moura, Heliar e Zetta com teste elétrico no local. Peça seu orçamento pelo WhatsApp!',
  robots: {
    index: indexable,
    follow: true,
    googleBot: {
      index: indexable,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: social,
  twitter: { card: 'summary_large_image', images: ['/images/compartilhar.webp'] },
  icons: {
    icon: [
      { url: '/images/icon-48-v7.png', type: 'image/png', sizes: '48x48' },
      { url: '/images/icon-192-v7.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/icon-480-v7.png', type: 'image/png', sizes: '480x480' },
      { url: '/favicon.ico?v=7', sizes: 'any' },
    ],
    apple: [
      { url: '/images/apple-icon.png?v=7', sizes: '180x180' },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="pt-BR" className={metropolis.variable}>
      <head>
        <SiteGtm />
      </head>
      <body suppressHydrationWarning>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileContact />
        <ContactEvents />
        <GoogleAdsAttribution />
        <ScrollReveal />
        <SiteSchema />
      </body>
    </html>
  );
}


