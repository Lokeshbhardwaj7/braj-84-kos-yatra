import { HomeClient } from '@/components/HomeClient';
import { FAQS, SITE } from '@/data/site';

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
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Chandra Sarovar, Village Parasoli, Govardhan',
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
      <HomeClient />
    </>
  );
}
