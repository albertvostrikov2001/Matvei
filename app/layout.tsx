import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StickyCtaBanner from '@/components/layout/StickyCtaBanner';
import { siteConfig } from '@/content/config/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: '#F97316',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Матвей Денисов — тренер по биомеханике и специалист по здоровью тела',
    template: '%s | Матвей Денисов',
  },
  description: siteConfig.siteDescription,
  keywords: ['тренер по биомеханике', 'онлайн тренер', 'Матвей Денисов', 'архитектура тела', 'нутрициолог', 'персональный тренер'],
  authors: [{ name: 'Матвей Денисов' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: siteConfig.siteName,
    title: 'Матвей Денисов — тренер по биомеханике',
    description: siteConfig.siteDescription,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Матвей Денисов — Архитектура Тела' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0F172A] text-white antialiased">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCtaBanner />
      </body>
    </html>
  );
}
