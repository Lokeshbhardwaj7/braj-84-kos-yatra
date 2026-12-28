import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Trees } from 'lucide-react';
import { TWELVE_VANS, YATRA_DAYS, YATRA_STOPS } from '@/data/route';
import { SITE } from '@/data/site';
import { LotusDivider } from '@/components/LotusDivider';

export const metadata: Metadata = {
  alternates: { canonical: '/route' },
  title: 'Complete Braj 84 Kos Parikrama Route, 58 Stops & 12 Vans List',
  description:
    'Geographically ordered 7-day Braj 84 Kos Yatra itinerary covering Chandra Sarovar, Govardhan, Radha Kund, Kamyavan (Kaman), Barsana, Nandgaon, Shergarh, Vrindavan, Bhandirvan, Gokul, Mahavan, Baldeo & Mathura.',
};

const tripJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristTrip',
  name: 'Braj 84 Kos Darshan Yatra (7-Day Complete Route)',
  description: 'Clockwise 252 km spiritual pilgrimage spanning Uttar Pradesh and Rajasthan across the 12 sacred forests of Braj.',
  touristType: 'Spiritual Pilgrims & Families',
  provider: { '@type': 'Organization', name: SITE.samitiEn, url: SITE.url },
  itinerary: {
    '@type': 'ItemList',
    itemListElement: YATRA_DAYS.map((d) => ({
      '@type': 'ListItem',
      position: d.day,
      name: `Day ${d.day}: ${d.titleEn}`,
      description: d.summaryEn,
    })),
  },
};

export default function RoutePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tripJsonLd) }} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
          Complete Sequenced Itinerary • ~252 km Loop
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-sindoor-800">
          Braj 84 Kos Parikrama Route &amp; 12 Sacred Vans
        </h1>
        <LotusDivider className="my-4" />
        <p className="text-sm sm:text-base text-ink-800/85 leading-relaxed">
          All <b>58 merged sacred stops</b> arranged clockwise from <b>Chandra Sarovar, Parasoli (Govardhan)</b> — combining every destination highlighted by Pujya Maharaj Ji (<span className="text-brass-600 font-bold" aria-label="star">★</span>) with revered 84 Kos heritage landmarks.
        </p>
      </div>

      {/* 12 Vans Grid */}
      <section className="space-y-5">
        <h2 className="font-serif text-3xl font-bold text-sindoor-800 flex items-center gap-2">
          <Trees className="w-6 h-6 text-peepal-700" />
          The 12 Sacred Forests (द्वादश वन) of Braj
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TWELVE_VANS.map((v) => (
            <div key={v.nameEn} className="patrika-card rounded-xl p-4">
              <div className="text-[10px] uppercase tracking-wider text-peepal-700 font-bold">{v.bank}</div>
              <div className="font-serif text-xl font-bold text-sindoor-800 mt-0.5">
                {v.nameEn} <span className="font-devanagari text-sm font-normal text-ink-800/75">({v.nameHi})</span>
              </div>
              <p className="text-xs text-ink-800/80 mt-1">{v.noteEn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Complete 58-Stop Sequenced Table */}
      <section className="space-y-5">
        <h2 className="font-serif text-3xl font-bold text-sindoor-800">
          Day-by-Day Ordered Stop Table (Stop 1 to 58)
        </h2>
        <div className="patrika-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-sindoor-800 text-parchment-50 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Day</th>
                  <th className="px-4 py-3">Sacred Place (EN / हिन्दी)</th>
                  <th className="px-4 py-3">Region / Van</th>
                  <th className="px-4 py-3">Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brass-500/25">
                {YATRA_STOPS.map((st) => (
                  <tr key={st.seq} className="hover:bg-parchment-200/40">
                    <td className="px-4 py-3 font-mono font-bold text-sindoor-800">{String(st.seq).padStart(2, '0')}</td>
                    <td className="px-4 py-3 whitespace-nowrap font-semibold text-peacock-700">Day {st.day}</td>
                    <td className="px-4 py-3">
                      <Link href={`/places/${st.placeSlug}`} className="font-semibold text-ink-900 hover:text-sindoor-800">
                        {st.nameEn}
                        {st.source === 'playlist' && <span className="ml-1 text-brass-600" title="In Maharaj Ji's Playlist">★</span>}
                      </Link>
                      <div className="font-devanagari text-xs text-ink-800/75">{st.nameHi}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-800/80">
                      {st.regionEn}
                      {st.vanTag && <div className="text-peepal-700 font-semibold">{st.vanTag}</div>}
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-800/80 max-w-md">{st.leelaEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          href="/book"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-sindoor-800 text-parchment-50 font-semibold hover:bg-sindoor-700 transition shadow-patrika"
        >
          Reserve Your Seat for 14–20 Feb 2027 (₹1,500)
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
