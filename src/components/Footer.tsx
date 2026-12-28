'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLang } from '@/lib/i18n';
import { SmallRosette } from './LotusDivider';

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-sindoor-900 text-parchment-100 border-t-2 border-brass-500/70 mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-brass-400 font-devanagari text-lg">
            <SmallRosette />
            <span>{SITE.invocation}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-parchment-50">
            {t(SITE.brandEn, SITE.brandHi)}
          </h3>
          <p className="text-sm text-parchment-200/85 max-w-md leading-relaxed">
            {t(
              `Organized under the sacred guidance of ${SITE.maharajJi.nameEn} and ${SITE.samitiEn}, ${SITE.seatEn}.`,
              `${SITE.maharajJi.nameHi} के पावन सानिध्य एवं ${SITE.samitiHi}, ${SITE.seatHi} द्वारा आयोजित वार्षिक बृज यात्रा।`
            )}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={SITE.youtubeChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs px-3.5 py-2 rounded-full border border-brass-400/50 bg-sindoor-800 hover:bg-sindoor-700 transition"
            >
              <Youtube className="w-4 h-4 text-brass-400" />
              {SITE.youtubeChannelName}
            </a>
            <a
              href={`https://wa.me/${SITE.phoneRaw}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs px-3.5 py-2 rounded-full border border-peepal-600 bg-peepal-700/80 hover:bg-peepal-600 transition"
            >
              WhatsApp: {SITE.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-serif text-lg font-semibold text-brass-400">
            {t('Explore Yatra', 'यात्रा जानकारी')}
          </h4>
          <ul className="space-y-2 text-sm text-parchment-200/85">
            <li><Link href="/route" className="hover:text-brass-400 transition">{t('Complete 7-Day Route & 12 Vans', 'संपूर्ण 7-दिवसीय मार्ग व 12 वन')}</Link></li>
            <li><Link href="/about" className="hover:text-brass-400 transition">{t('About Maharaj Ji & Samiti', 'महाराज जी व समिति परिचय')}</Link></li>
            <li><Link href="/book" className="hover:text-brass-400 transition">{t('Book Seat (₹1,500 Advance)', 'सीट बुक करें (₹1,500 एडवांस)')}</Link></li>
            <li><Link href="/policies" className="hover:text-brass-400 transition">{t('Refund, Privacy & ID Policy', 'रिफंड, गोपनीयता व ID नीति')}</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-serif text-lg font-semibold text-brass-400">
            {t('Official Contact', 'संपर्क सूत्र')}
          </h4>
          <div className="space-y-2.5 text-sm text-parchment-200/85">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
              <span>{t(SITE.addressEn, SITE.addressHi)}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brass-400 shrink-0" />
              <a href={`tel:+${SITE.phoneRaw}`} className="hover:text-brass-400">{SITE.phoneDisplay}</a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brass-400 shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-brass-400 break-all">{SITE.email}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-brass-500/25 py-4 px-4 text-center text-xs text-parchment-200/70">
        <span className="font-devanagari text-brass-400 text-sm mr-2">राधे राधे! जय श्री कृष्ण!</span>
        • © {new Date().getFullYear()} {SITE.samitiEn}. {t('Demo build for February 2027 review.', 'फ़रवरी 2027 समीक्षा हेतु डेमो संस्करण।')}
      </div>
    </footer>
  );
}
