'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MinusCircle,
  Navigation,
  ScrollText,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Utensils,
} from 'lucide-react';
import { EXCLUSIONS, INCLUSIONS, SITE, TRUST_PILLARS } from '@/data/site';
import { useLang } from '@/lib/i18n';
import { HeritageMap } from './HeritageMap';
import { HeritageGallery } from './HeritageGallery';
import { BrajExperienceSection } from './BrajExperienceSection';
import { TravelGuideStrip } from './TravelGuideStrip';
import { YoutubeRecaps } from './YoutubeRecaps';
import { FaqSection } from './FaqSection';
import { LotusDivider } from './LotusDivider';
import { Reveal } from './Reveal';

const PILLAR_ICONS = {
  car: Car,
  shield: ShieldCheck,
  scroll: ScrollText,
  utensils: Utensils,
  heart: HeartHandshake,
};

export function HomeClient() {
  const { t, lang } = useLang();

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION — Mobile puts Maharaj Ji Jharokha portrait FIRST for instant emotional connection! */}
      <section className="relative paper-grain pt-5 pb-12 sm:pt-12 sm:pb-24 px-4 sm:px-6 border-b border-brass-500/40">
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* LEFT on Desktop / SECOND on Mobile: Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parchment-50 border border-brass-500/60 text-sindoor-800 text-[11px] sm:text-xs font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brass-600 shrink-0" />
                <span>{t('AC Cars Only • Feb 2027 • Magha Purnima', 'केवल AC कारें • फ़रवरी 2027 • माघ पूर्णिमा')}</span>
              </div>

              <h1 className="font-serif text-[38px] sm:text-6xl xl:text-[66px] font-bold text-sindoor-800 leading-[1.06] tracking-tight">
                {t('Braj 84 Kos', 'बृज चौरासी कोस')}
                <span className="block text-peacock-700 mt-0.5 sm:mt-1">
                  {t('Darshan Yatra 2027', 'दर्शन यात्रा 2027')}
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-ink-800/88 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t(
                  `An intimate, organic 7-day pilgrimage by comfortable AC cars — exploring rare hidden (Gupt) darshans across Braj with Shuddh Vaishnav food, guided by ${SITE.maharajJi.nameEn}.`,
                  `${SITE.maharajJi.nameHi} के पावन सानिध्य में आरामदायक AC कारों से बृज के गुप्त व दुर्लभ लीला स्थलों की ऑर्गेनिक, शुद्ध वैष्णव 7-दिवसीय यात्रा।`
                )}
              </p>

              {/* Compact 3-Fact Patrika Strip */}
              <div className="patrika-card rounded-2xl p-3.5 sm:p-5 grid grid-cols-3 gap-2 sm:gap-4 text-center sm:text-left max-w-2xl mx-auto lg:mx-0">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-2.5">
                  <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-sindoor-800 shrink-0" />
                  <div>
                    <div className="text-[9.5px] sm:text-[11px] uppercase tracking-wider text-brass-700 font-semibold">
                      {t('Dates', 'दिनांक')}
                    </div>
                    <div className="font-bold text-[11.5px] sm:text-sm text-ink-900 leading-tight">
                      {t('14–20 Feb 2027', '14–20 फ़र 2027')}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-2.5 border-x border-brass-500/35 px-1 sm:px-4">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-sindoor-800 shrink-0" />
                  <div>
                    <div className="text-[9.5px] sm:text-[11px] uppercase tracking-wider text-brass-700 font-semibold">
                      {t('Seat Lock', 'बुकिंग राशि')}
                    </div>
                    <div className="font-bold text-[11.5px] sm:text-sm text-peacock-700 leading-tight">
                      ₹1,500 <span className="hidden sm:inline font-normal text-ink-800/75">{t('/ person', '/ व्यक्ति')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-2.5 sm:pl-2">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-sindoor-800 shrink-0" />
                  <div>
                    <div className="text-[9.5px] sm:text-[11px] uppercase tracking-wider text-brass-700 font-semibold">
                      {t('Start Pin', 'शुभारंभ')}
                    </div>
                    <div className="font-bold text-[11.5px] sm:text-sm text-ink-900 leading-tight">
                      {t('Parasoli', 'परासौली')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary CTAs — Full-width thumb-friendly on mobile */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sindoor-800 text-parchment-50 font-semibold text-sm sm:text-base border border-brass-400/60 hover:bg-sindoor-700 transition shadow-patrika"
                >
                  {t('Reserve Seat with ₹1,500', '₹1,500 में सीट आरक्षित करें')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#route-map"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-parchment-50 text-sindoor-800 font-semibold text-sm sm:text-base border border-brass-500 hover:bg-parchment-200 transition"
                >
                  {t('Explore 7-Day Route Map', '7-दिवसीय मार्ग मानचित्र देखें')}
                </a>
              </div>

              <p className="text-[11.5px] sm:text-xs text-ink-800/70">
                {t(
                  `No economy buses / Sumos • Pure Vaishnav food • Balance payable at Parasoli`,
                  `बस या सूमो नहीं, केवल AC कारें • शुद्ध वैष्णव भोजन • शेष राशि परासौली में`
                )}
              </p>
            </motion.div>

            {/* RIGHT on Desktop / FIRST on Mobile: Maharaj Ji Clean Portrait in Jharokha Arch */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-[235px] sm:max-w-[330px] lg:max-w-[390px] aspect-[4/4.6] flex items-end justify-center">
                {/* Custom Bespoke Vector Arch Frame (no reused poster plate!) */}
                <svg
                  viewBox="0 0 400 460"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="archGlow" cx="50%" cy="42%" r="52%">
                      <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.95" />
                      <stop offset="68%" stopColor="#F1E1C2" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#E6CE9E" stopOpacity="0.25" />
                    </radialGradient>
                  </defs>
                  {/* Outer arch silhouette */}
                  <path
                    d="M 28 432 L 28 210 Q 28 112 128 84 Q 178 68 200 32 Q 222 68 272 84 Q 372 112 372 210 L 372 432 Z"
                    fill="url(#archGlow)"
                    stroke="#661016"
                    strokeWidth="2.4"
                  />
                  {/* Inner antique gold arch line */}
                  <path
                    d="M 38 424 L 38 212 Q 38 122 132 95 Q 180 80 200 48 Q 220 80 268 95 Q 362 122 362 212 L 362 424 Z"
                    fill="none"
                    stroke="#B08436"
                    strokeWidth="1.5"
                    strokeDasharray="6 3"
                  />
                  {/* Top decorative lotus finial */}
                  <circle cx="200" cy="22" r="5" fill="#B08436" stroke="#661016" strokeWidth="1.2" />
                  <path d="M 192 22 L 200 10 L 208 22" fill="none" stroke="#661016" strokeWidth="1.5" />
                  {/* Base sandstone plinth */}
                  <rect x="16" y="428" width="368" height="16" rx="4" fill="#EFE1C6" stroke="#661016" strokeWidth="1.8" />
                  <rect x="28" y="433" width="344" height="6" rx="2" fill="none" stroke="#B08436" strokeWidth="1" />
                </svg>

                {/* Only Maharaj Ji's Clean Restored Cutout Portrait */}
                <img
                  src="/images/maharaj-ji-cutout.png"
                  alt={SITE.maharajJi.nameEn}
                  className="relative z-10 w-[86%] h-auto object-contain mb-[30px] drop-shadow-[0_10px_18px_rgba(76,11,16,0.16)]"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 92%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 0%, black 92%, transparent 100%)',
                  }}
                />
              </div>

              <div className="mt-3 text-center">
                <div className="text-[11px] uppercase tracking-[0.18em] text-brass-700 font-semibold">
                  {t(SITE.maharajJi.titleEn, SITE.maharajJi.titleHi)}
                </div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-peacock-700">
                  {t(SITE.maharajJi.nameEn, SITE.maharajJi.nameHi)}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS STRIP */}
      <section className="py-14 px-4 sm:px-6 bg-parchment-50 border-b border-brass-500/35">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((p, idx) => {
              const Icon = PILLAR_ICONS[p.icon as keyof typeof PILLAR_ICONS];
              return (
                <Reveal key={idx} delay={idx * 0.06}>
                  <div className="rounded-xl p-5 bg-parchment-100/75 border border-brass-500/40 flex flex-col gap-2.5 h-full">
                    <div className="w-10 h-10 rounded-lg bg-sindoor-800/10 border border-brass-500/50 flex items-center justify-center text-sindoor-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-sindoor-800">
                      {t(p.titleEn, p.titleHi)}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-800/80 leading-relaxed">
                      {t(p.descEn, p.descHi)}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEDICATED PHILOSOPHY: NO BUS / NO SUMO — AC CARS, ORGANIC BRAJ BHAV & GUPT DARSHANS */}
      <BrajExperienceSection />

      {/* HERITAGE ART GALLERY — Radha Krishna, Cow, Peacock, Govardhan, Barsana, Vrindavan, Mathura */}
      <HeritageGallery />

      {/* STAR FEATURE: INTERACTIVE ANTIQUE BRAJ 84 KOS TREASURE MAP */}
      <HeritageMap />

      {/* ORDERED PAST YATRA YOUTUBE RECAPS */}
      <YoutubeRecaps />

      {/* PACKAGE PRICING, INCLUSIONS & TRANSPARENCY */}
      <section id="package" className="py-20 px-4 sm:px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
              {t('Clear & Transparent Seva Fee', 'स्पष्ट एवं पारदर्शी यात्रा शुल्क')}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800">
              {t('7-Day Yatra Package & Inclusions', '7-दिवसीय यात्रा पैकेज विवरण')}
            </h2>
            <LotusDivider className="my-4" />
          </div>

          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            {/* Fee Summary Card */}
            <div className="lg:col-span-5 patrika-card rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-peacock-700/10 text-peacock-700 text-xs font-semibold border border-peacock-700/25 mb-4">
                  {t(SITE.batch.durationEn, SITE.batch.durationHi)} • {t('Fixed Group Batch', 'निश्चित समूह यात्रा')}
                </div>
                <div className="text-xs text-ink-800/70 mb-1">
                  {t('Estimated Full Package Fee (2023 Ref.)*', 'अनुमानित कुल यात्रा राशि (2023 संदर्भ)*')}
                </div>
                <div className="font-serif text-5xl font-bold text-sindoor-800">
                  ₹{SITE.batch.totalPriceInr.toLocaleString('en-IN')}
                  <span className="text-base font-sans font-normal text-ink-800/70">
                    {' '}{t('/ person', '/ व्यक्ति')}
                  </span>
                </div>

                <div className="mt-6 rounded-xl bg-parchment-200/70 border border-brass-500/50 p-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between font-semibold text-peacock-700">
                    <span>{t('Pay Now to Confirm Seat', 'सीट सुरक्षित करने हेतु अभी')}</span>
                    <span className="text-lg">₹1,500 / {t('person', 'व्यक्ति')}</span>
                  </div>
                  <div className="flex items-center justify-between text-ink-800/85 border-t border-brass-500/30 pt-2">
                    <span>{t('Pay Face-to-Face at Parasoli', 'शेष राशि परासौली में सामने')}</span>
                    <span className="font-semibold">₹{SITE.batch.balancePerPersonInr.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <p className="text-[11px] text-ink-800/65 mt-3 leading-relaxed">
                  {t(
                    '*Demo pricing based on Samiti’s 2023 published yatra fee (₹11,000). Final Feb 2027 dates & room-upgrade rates will be confirmed by Samiti prior to going live.',
                    '*यह डेमो शुल्क समिति की 2023 यात्रा (₹11,000) पर आधारित है। अंतिम फ़रवरी 2027 तिथि व शुल्क लाइव होने से पूर्व समिति द्वारा पुष्ट किए जाएंगे।'
                  )}
                </p>
              </div>

              <div className="pt-6 space-y-2.5">
                <Link
                  href="/book"
                  className="block w-full text-center px-6 py-3.5 rounded-full bg-sindoor-800 text-parchment-50 font-semibold hover:bg-sindoor-700 transition border border-brass-400/50 shadow-sm"
                >
                  {t('Proceed to Booking Form', 'बुकिंग फॉर्म खोलें')}
                </Link>
                <a
                  href={`https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent('Radhe Radhe! I want details for the Braj 84 Kos Darshan Yatra Feb 2027.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-center px-6 py-2.5 rounded-full border border-peepal-700 text-peepal-700 text-sm font-semibold hover:bg-peepal-700/10 transition"
                >
                  {t('Ask Samiti on WhatsApp', 'समिति से व्हाट्सऐप पर पूछें')}
                </a>
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="patrika-card rounded-2xl p-6">
                <h3 className="font-serif text-2xl font-bold text-peepal-700 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  {t('Included in Seva', 'यात्रा में सम्मिलित')}
                </h3>
                <ul className="space-y-3 text-sm text-ink-800/85">
                  {(lang === 'hi' ? INCLUSIONS.hi : INCLUSIONS.en).map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-peepal-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="patrika-card rounded-2xl p-6">
                <h3 className="font-serif text-2xl font-bold text-sindoor-800 mb-4 flex items-center gap-2">
                  <MinusCircle className="w-5 h-5" />
                  {t('Not Included', 'सम्मिलित नहीं')}
                </h3>
                <ul className="space-y-3 text-sm text-ink-800/85">
                  {(lang === 'hi' ? EXCLUSIONS.hi : EXCLUSIONS.en).map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <MinusCircle className="w-4 h-4 text-sindoor-700/80 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STARTING POINT & GOOGLE MAPS SECTION */}
      <section id="location" className="py-20 px-4 sm:px-6 bg-parchment-200/45 border-y border-brass-500/35">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold">
              {t('Yatra Starting Point & Reporting', 'यात्रा शुभारंभ एवं पहुँच मार्ग')}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sindoor-800 leading-tight">
              {t('Thakur Shri BrajVallabh Lalji Mandir', 'ठाकुर श्री बृज वल्लभ लालजी मंदिर')}
            </h2>
            <p className="text-sm sm:text-base text-ink-800/85 leading-relaxed">
              {t(SITE.addressEn, SITE.addressHi)}
            </p>
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 border border-brass-500/40 text-sm">
                <TrainFront className="w-5 h-5 text-peacock-700 shrink-0" />
                <span>{t('Mathura Junction Railway Station: 22–25 km (~45–55 min)', 'मथुरा जंक्शन रेलवे स्टेशन: 22–25 किमी (~45–55 मिनट)')}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 border border-brass-500/40 text-sm">
                <Navigation className="w-5 h-5 text-peacock-700 shrink-0" />
                <span>{t('Govardhan Daan Ghati: ~1.5–2 km • Vrindavan: ~26 km', 'गोवर्धन दान घाटी: ~1.5–2 किमी • वृंदावन: ~26 किमी')}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 border border-brass-500/40 text-sm">
                <Clock className="w-5 h-5 text-peacock-700 shrink-0" />
                <span>{t(SITE.batch.reportingTimeEn, SITE.batch.reportingTimeHi)}</span>
              </div>
            </div>
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-peacock-700 text-parchment-50 text-sm font-semibold hover:bg-peacock-800 transition mt-2"
            >
              {t('Open Starting Pin in Google Maps', 'गूगल मैप्स में लोकेशन खोलें')}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 patrika-card rounded-2xl p-2 overflow-hidden">
            <iframe
              src={SITE.googleMapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="rounded-xl border border-brass-500/35"
              title="Thakur Shri BrajVallabh Lalji Mandir — Starting Pin"
            />
          </div>
        </div>
      </section>

      {/* TRAVEL GUIDE: WEATHER, PACKING & HOW TO REACH */}
      <TravelGuideStrip />

      {/* FAQ SECTION */}
      <FaqSection />

      {/* CLOSING INVITATION BANNER */}
      <section className="px-4 sm:px-6 pb-4">
        <div className="max-w-5xl mx-auto patrika-border-frame bg-sindoor-800 text-parchment-50 rounded-2xl p-8 sm:p-12 text-center space-y-4">
          <div className="font-devanagari text-brass-400 text-xl sm:text-2xl">
            ॥ राधे राधे! जय श्री कृष्ण! ॥
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            {t('Walk the Sacred Land of Radha–Krishna With Family', 'सपरिवार पावन बृजधाम की यात्रा में सहभागी बनें')}
          </h2>
          <p className="text-sm sm:text-base text-parchment-200/90 max-w-2xl mx-auto">
            {t(
              `Limited seats for the ${SITE.batch.dateLabelEn} batch. Confirm today with ₹1,500 per person — settle the rest face-to-face at Parasoli.`,
              `${SITE.batch.dateLabelHi} की यात्रा हेतु सीमित स्थान। अभी मात्र ₹1,500/व्यक्ति के साथ सीट सुरक्षित करें।`
            )}
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-parchment-50 text-sindoor-800 font-bold hover:bg-parchment-200 transition shadow-lg"
            >
              {t('Book Your Yatra Seat Now', 'अभी अपनी यात्रा सीट बुक करें')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
