import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { PLACE_GUIDES } from '@/data/places';
import { YATRA_STOPS } from '@/data/route';
import { SITE } from '@/data/site';
import { LotusDivider } from '@/components/LotusDivider';

export function generateStaticParams() {
  return PLACE_GUIDES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const place = PLACE_GUIDES.find((p) => p.slug === slug);
  if (!place) return {};
  return {
    alternates: { canonical: `/places/${place.slug}` },
    title: place.titleEn,
    description: place.seoDescription,
    openGraph: {
      title: place.titleEn,
      description: place.seoDescription,
      url: `${SITE.url}/places/${place.slug}`,
      images: [{ url: place.image, width: 1200, height: 900, alt: place.titleEn }],
    },
  };
}

export default async function PlaceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = PLACE_GUIDES.find((p) => p.slug === slug);
  if (!place) notFound();

  const relatedStops = YATRA_STOPS.filter((s) => s.placeSlug === place.slug);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: '84 Kos Route', item: `${SITE.url}/route` },
      { '@type': 'ListItem', position: 3, name: place.titleEn, item: `${SITE.url}/places/${place.slug}` },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <Link href="/route" className="inline-flex items-center gap-1.5 text-sm text-peacock-700 hover:text-sindoor-800 font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to Complete 84 Kos Route
      </Link>

      <header className="space-y-3">
        <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold">
          {place.subtitleEn} • {place.subtitleHi}
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800 leading-tight">
          {place.titleEn}
        </h1>
        <p className="font-devanagari text-xl text-peacock-700">{place.titleHi}</p>
        <LotusDivider className="mx-0 w-44 pt-2" />
      </header>

      <div className="patrika-card rounded-2xl p-2.5 overflow-hidden">
        <img
          src={place.image}
          alt={place.titleEn}
          className="w-full h-auto max-h-[460px] object-cover rounded-xl"
        />
      </div>

      <div className="patrika-card rounded-2xl p-6 sm:p-8 space-y-4 text-ink-800/90 leading-relaxed text-[15px]">
        {place.bodyEn.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="border-t border-brass-500/30 pt-4 font-devanagari text-ink-800/85 space-y-2">
          {place.bodyHi.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="patrika-card rounded-2xl p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-sindoor-800">Key Darshan Highlights</h2>
          <ul className="space-y-2 text-sm text-ink-800/85">
            {place.highlightsEn.map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-peepal-700 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="patrika-card rounded-2xl p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-sindoor-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-peacock-700" /> Access &amp; Distances
          </h2>
          <p className="text-sm text-ink-800/85 leading-relaxed">{place.distanceTipEn}</p>
          <p className="font-devanagari text-sm text-ink-800/75">{place.distanceTipHi}</p>
        </div>
      </div>

      {relatedStops.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-sindoor-800">Stops Covered in This Cluster</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedStops.map((s) => (
              <div key={s.seq} className="rounded-xl bg-parchment-50 border border-brass-500/40 p-4">
                <div className="text-xs font-bold text-peacock-700">Stop #{s.seq} • Day {s.day}</div>
                <div className="font-serif font-bold text-lg text-sindoor-800">{s.nameEn}</div>
                <div className="font-devanagari text-xs text-ink-800/70 mb-1">{s.nameHi}</div>
                <p className="text-xs text-ink-800/80">{s.leelaEn}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="patrika-border-frame bg-sindoor-800 text-parchment-50 rounded-2xl p-7 text-center space-y-3">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold">Visit With Pujya Maharaj Ji — Feb 2027</h3>
        <p className="text-sm text-parchment-200/90">14–20 February 2027 • Confirm your seat with ₹1,500 advance, remaining on arrival.</p>
        <Link href="/book" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-parchment-50 text-sindoor-800 font-bold text-sm hover:bg-parchment-200 transition">
          Reserve Seat Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
