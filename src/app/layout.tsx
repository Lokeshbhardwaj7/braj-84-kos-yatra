import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari, Tiro_Devanagari_Hindi } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/lib/i18n';
import { SITE } from '@/data/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileBottomBar } from '@/components/MobileBottomBar';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  variable: '--font-tiro-hindi',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Braj 84 Kos Darshan Yatra Feb 2027 | Mathura Vrindavan Heritage Pilgrimage',
    template: '%s | Braj 84 Kos Darshan Yatra',
  },
  description:
    'Join the 7-day Braj 84 Kos Darshan Yatra (14–20 February 2027, Magha Purnima) guided by Pujya Shri Pooran Prakash Kaushik Ji Maharaj from Adhyatm Peeth Chandra Sarovar, Parasoli (Govardhan, Mathura). Book seat with ₹1,500 advance.',
  keywords: [
    'Braj 84 Kos Yatra 2027',
    '84 Kos Yatra February 2027',
    'Braj 84 Kos Parikrama package',
    'Mathura Vrindavan heritage tour',
    'Chandra Sarovar Parasoli yatra',
    'Govardhan Barsana Nandgaon tour',
    'Shri Pooran Prakash Kaushik Ji Maharaj',
    'ब्रज चौरासी कोस यात्रा 2027',
    '84 कोस परिक्रमा फरवरी 2027',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.brandEn,
    title: 'Braj 84 Kos Darshan Yatra (14–20 Feb 2027) | Adhyatm Peeth Govardhan',
    description:
      '7-day guided spiritual pilgrimage across Govardhan, Kamyavan, Barsana, Nandgaon, Vrindavan, Gokul, Mahavan & Mathura. Reserve seat with ₹1,500 confirmation advance.',
    images: [{ url: '/images/maharaj-ji-portrait.jpg', width: 1024, height: 1024, alt: SITE.maharajJi.nameEn }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Braj 84 Kos Darshan Yatra — Feb 2027',
    description: 'Guided 7-day Braj heritage pilgrimage from Chandra Sarovar, Parasoli (Govardhan, Mathura).',
    images: ['/images/maharaj-ji-portrait.jpg'],
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.samitiEn,
  alternateName: SITE.samitiHi,
  url: SITE.url,
  telephone: SITE.phoneDisplay,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Adhyatm Peeth Chandra Sarovar, Village Parasoli, Govardhan',
    addressLocality: 'Mathura',
    addressRegion: 'Uttar Pradesh',
    postalCode: '281123',
    addressCountry: 'IN',
  },
  sameAs: [SITE.youtubeChannelUrl, SITE.youtubePlaylistUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${tiroHindi.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased text-ink-900 min-h-screen flex flex-col pb-16 md:pb-0">
        <LangProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomBar />
        </LangProvider>
      </body>
    </html>
  );
}
