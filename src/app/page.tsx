import { HomeClient } from '@/components/HomeClient';
import { FAQS, SITE, YOUTUBE_RECAPS } from '@/data/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: `${SITE.brandEn} — February 2027`,
  startDate: '2027-02-14T07:00:00+05:30',
  endDate: '2027-02-20T19:00:00+05:30',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: SITE.seatEn,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.47939,
      longitude: 77.46983,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Thakur Shri BrajVallabh Lalji Mandir, Chandra Sarovar, Parasoli, Govardhan',
      addressLocality: 'Mathura',
      addressRegion: 'UP',
      postalCode: '281123',
      addressCountry: 'IN',
    },
  },
  image: [`${SITE.url}/images/maharaj-ji-portrait.jpg`],
  description:
    '7-day vehicle-supported Braj 84 Kos Darshan Yatra covering Govardhan, Kamyavan, Barsana, Nandgaon, Shergarh, Vrindavan, Bhandirvan, Gokul, Mahavan & Mathura.',
  offers: {
    '@type': 'Offer',
    price: SITE.batch.advancePerPersonInr,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${SITE.url}/book`,
  },
  organizer: {
    '@type': 'Organization',
    name: SITE.samitiEn,
    url: SITE.url,
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.qEn,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.aEn,
    },
  })),
};

const videosJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: YOUTUBE_RECAPS.map((v, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'VideoObject',
      name: v.titleEn,
      description: `${v.titleEn} — Braj 84 Kos Darshan Yatra recap from Govind Ke Gun Gaiye.`,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      uploadDate: '2022-03-11T00:00:00+05:30',
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videosJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
