'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLang } from '@/lib/i18n';
import { SmallRosette } from './LotusDivider';

export function Header() {
  const { lang, toggle, t } = useLang();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '/#route-map', en: '84 Kos Map', hi: '84 कोस मानचित्र' },
    { href: '/route', en: 'Full Route & 12 Vans', hi: 'संपूर्ण मार्ग व 12 वन' },
    { href: '/#videos', en: 'Past Yatras', hi: 'पिछली यात्राएं' },
    { href: '/about', en: 'Maharaj Ji', hi: 'महाराज जी परिचय' },
    { href: '/#faq', en: 'FAQ', hi: 'सामान्य प्रश्न' },
  ];

  return (
    <header className="sticky top-0 z-50 no-print">
      {/* Slim Sacred Top Ribbon */}
      <div className="bg-sindoor-800 text-parchment-50 text-[10.5px] sm:text-xs py-1.5 px-3 sm:px-4 border-b border-brass-500/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 font-devanagari tracking-wide min-w-0">
            <SmallRosette />
            <span className="truncate">{SITE.invocation}</span>
            <span className="hidden md:inline text-brass-400/90">•</span>
            <span className="hidden md:inline font-sans text-parchment-200/90">
              {t(`${SITE.batch.dateLabelEn} • Parasoli, Govardhan`, `${SITE.batch.dateLabelHi} • परासौली, गोवर्धन`)}
            </span>
          </div>
          <a
            href={`tel:+${SITE.phoneRaw}`}
            className="flex items-center gap-1 text-parchment-100 hover:text-brass-400 transition whitespace-nowrap shrink-0"
          >
            <Phone className="w-3 h-3" />
            <span className="hidden xs:inline sm:inline">{SITE.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="bg-parchment-50/95 backdrop-blur-md border-b border-brass-500/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-brass-500 bg-sindoor-800 text-parchment-50 flex items-center justify-center shadow-sm shrink-0">
              <span className="font-devanagari text-base sm:text-lg leading-none pt-0.5">श्री</span>
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-serif font-bold text-sindoor-800 text-base sm:text-xl tracking-tight group-hover:text-peacock-700 transition truncate">
                {t('Braj 84 Kos Yatra', 'बृज चौरासी कोस यात्रा')}
              </div>
              <div className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-brass-700 font-medium truncate">
                {t('Adhyatm Peeth • Govardhan', 'अध्यात्म पीठ • गोवर्धन')}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-800 hover:text-sindoor-800 transition"
              >
                {t(item.en, item.hi)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggle}
              type="button"
              aria-label="Toggle language"
              className="px-2.5 py-1.5 rounded-full border border-brass-500/70 bg-parchment-100 text-sindoor-800 text-xs font-semibold hover:bg-parchment-200 transition"
            >
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>
            <Link
              href="/book"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sindoor-800 text-parchment-50 text-sm font-semibold border border-brass-400/50 hover:bg-sindoor-700 transition shadow-sm"
            >
              {t('Book Seat — ₹1,500', 'सीट बुक करें — ₹1,500')}
            </Link>
            <button
              type="button"
              className="lg:hidden p-2 rounded-md border border-brass-500/40 text-sindoor-800"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="lg:hidden border-t border-brass-500/30 bg-parchment-50 px-4 py-4 space-y-2.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-ink-800 border-b border-brass-500/20"
              >
                {t(item.en, item.hi)}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="block text-center mt-3 px-4 py-2.5 rounded-full bg-sindoor-800 text-parchment-50 text-sm font-semibold"
            >
              {t('Book Your Seat — ₹1,500 Advance', 'अपनी सीट बुक करें — ₹1,500 एडवांस')}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
