'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, MessageCircle } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLang } from '@/lib/i18n';

export function MobileBottomBar() {
  const pathname = usePathname();
  const { t } = useLang();

  // Hide on booking checkout and private admin portal
  if (pathname?.startsWith('/book') || pathname?.startsWith('/samiti-portal')) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 no-print bg-parchment-50/95 backdrop-blur-md border-t border-brass-500/50 shadow-[0_-6px_24px_rgba(76,11,16,0.12)] px-3 py-2">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href="/#route-map"
          className="flex flex-col items-center justify-center px-3 py-1.5 rounded-xl bg-parchment-100 border border-brass-500/40 text-sindoor-800 text-[10.5px] font-semibold shrink-0"
        >
          <Compass className="w-4 h-4 mb-0.5 text-peacock-700" />
          <span>{t('Map', 'नक्शा')}</span>
        </a>
        <a
          href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent('Radhe Radhe! I want details for the Braj 84 Kos Darshan Yatra Feb 2027.')}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center px-3 py-1.5 rounded-xl bg-peepal-700/10 border border-peepal-700/35 text-peepal-700 text-[10.5px] font-semibold shrink-0"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book"
          className="flex-1 text-center py-2.5 px-3 rounded-full bg-sindoor-800 text-parchment-50 text-xs font-bold border border-brass-400/50 shadow-sm active:scale-[0.98] transition"
        >
          {t('Book Seat — ₹1,500', 'सीट बुक करें — ₹1,500')}
        </Link>
      </div>
    </div>
  );
}
