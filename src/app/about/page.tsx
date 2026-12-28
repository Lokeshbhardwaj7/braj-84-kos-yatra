import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, ShieldCheck, Youtube } from 'lucide-react';
import { SITE } from '@/data/site';
import { LotusDivider } from '@/components/LotusDivider';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Pujya Shri Pooran Prakash Kaushik Ji Maharaj & Adhyatm Peeth',
  description:
    'Learn about Adhyatm Peethadheeshwar Pujya Shri Pooran Prakash Kaushik Ji Maharaj, Adhyatm Peeth Chandra Sarovar (Parasoli, Govardhan), and Shri Radha Krishna Sewa Samiti.',
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <div className="text-center space-y-2">
        <div className="font-devanagari text-brass-700 text-lg">{SITE.invocation}</div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-sindoor-800">
          {SITE.maharajJi.nameEn}
        </h1>
        <p className="text-peacock-700 font-semibold text-sm uppercase tracking-[0.15em]">
          {SITE.maharajJi.titleEn}
        </p>
        <LotusDivider className="my-4" />
      </div>

      <div className="patrika-card rounded-2xl p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="w-full max-w-[300px] rounded-2xl overflow-hidden border-2 border-brass-500/70 shadow-patrika bg-parchment-100">
            <img
              src="/images/maharaj-ji-portrait.jpg"
              alt={SITE.maharajJi.nameEn}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-7 space-y-4 text-ink-800/90 leading-relaxed">
          <p className="text-base">{SITE.maharajJi.bioEn}</p>
          <p className="font-devanagari text-base text-ink-800/85 border-t border-brass-500/30 pt-4">
            {SITE.maharajJi.bioHi}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SITE.youtubeChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sindoor-800 text-parchment-50 text-xs font-semibold hover:bg-sindoor-700 transition"
            >
              <Youtube className="w-4 h-4 text-brass-400" />
              Official YouTube (7.45K+ • 2,900+ Videos)
            </a>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-peacock-700 text-peacock-700 text-xs font-semibold hover:bg-peacock-700/10 transition"
            >
              Join Feb 2027 Yatra <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="patrika-card rounded-2xl p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-sindoor-800 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-peepal-700" />
            {SITE.samitiEn}
          </h2>
          <p className="text-sm text-ink-800/85 leading-relaxed">
            A community and spiritual service society based in Govardhan, Mathura dedicated to organizing Shrimad Bhagwat Kathas, Gau Seva initiatives, sattvik community meals, and annual guided Braj 84 Kos pilgrimages.
          </p>
          <p className="text-xs text-ink-800/70">
            Email: {SITE.samitiEmail} / {SITE.email} • Phone: {SITE.phoneDisplay}
          </p>
        </div>

        <div className="patrika-card rounded-2xl p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-sindoor-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-peacock-700" />
            Adhyatm Peeth, Parasoli
          </h2>
          <p className="text-sm text-ink-800/85 leading-relaxed">
            {SITE.addressEn}
          </p>
          <a
            href={SITE.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-xs font-semibold text-peacock-700 underline hover:text-sindoor-800"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  );
}
