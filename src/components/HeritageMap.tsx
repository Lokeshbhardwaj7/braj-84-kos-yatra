'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Compass, MapPin, Maximize2, Minimize2, Star, Trees } from 'lucide-react';
import { YATRA_DAYS, YATRA_STOPS, YatraStop } from '@/data/route';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';

type FilterMode = 'all' | 'playlist' | 'vans';

// Dynamic cinematic camera viewBoxes for each Day (auto-zooms onto active Braj sector, pulls back on Day 7!)
const DAY_CAMERAS: Record<number, { x: number; y: number; w: number; h: number }> = {
  1: { x: 145, y: 345, w: 320, h: 240 }, // Govardhan & Parasoli
  2: { x: 40, y: 240, w: 300, h: 225 },  // Kamyavan (Deeg & Kaman)
  3: { x: 120, y: 80, w: 320, h: 240 },  // Barsana & Nandgaon
  4: { x: 300, y: 45, w: 320, h: 240 },  // Kosi, Shergarh & Yamuna North
  5: { x: 430, y: 160, w: 300, h: 225 }, // Vrindavan & Bhandirvan
  6: { x: 425, y: 345, w: 310, h: 232 }, // Raval, Dauji & Gokul-Mahavan
  7: { x: 0, y: 0, w: 800, h: 600 },     // Grand pull-back: full 252 km sacred circle!
};
const FULL_CAMERA = { x: 0, y: 0, w: 800, h: 600 };

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const mx = (prev.x + curr.x) / 2;
    const my = (prev.y + curr.y) / 2;
    d += ` Q ${prev.x} ${prev.y}, ${mx} ${my}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

export function HeritageMap() {
  const { t, lang } = useLang();
  const [activeDay, setActiveDay] = useState<number>(1);
  const [selectedStop, setSelectedStop] = useState<YatraStop>(YATRA_STOPS[0]);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [autoZoom, setAutoZoom] = useState<boolean>(true);
  const [scrollPct, setScrollPct] = useState<number>(14);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const dayRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const programmaticScrollRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Continuous pixel-accurate scroll progress along the Day 1..7 chapter track!
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 62%', 'end 78%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Sync numeric % + active day smoothly from the continuous scroll position
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      const clamped = Math.max(0.02, Math.min(1, val));
      setScrollPct(Math.round(clamped * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const fullPathD = useMemo(() => buildSmoothPath(YATRA_STOPS), []);

  // Animate SVG viewBox smoothly using requestAnimationFrame interpolation
  const targetCam = autoZoom ? DAY_CAMERAS[activeDay] || FULL_CAMERA : FULL_CAMERA;
  const [cam, setCam] = useState(FULL_CAMERA);
  const camRef = useRef(FULL_CAMERA);

  useEffect(() => {
    let raf = 0;
    const animate = () => {
      const cur = camRef.current;
      const nx = cur.x + (targetCam.x - cur.x) * 0.12;
      const ny = cur.y + (targetCam.y - cur.y) * 0.12;
      const nw = cur.w + (targetCam.w - cur.w) * 0.12;
      const nh = cur.h + (targetCam.h - cur.h) * 0.12;
      const done =
        Math.abs(targetCam.x - nx) < 0.4 &&
        Math.abs(targetCam.y - ny) < 0.4 &&
        Math.abs(targetCam.w - nw) < 0.4;
      const next = done ? targetCam : { x: nx, y: ny, w: nw, h: nh };
      camRef.current = next;
      setCam(next);
      if (!done) raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(raf);
  }, [targetCam.x, targetCam.y, targetCam.w, targetCam.h]);

  // Responsive scroll spy for Day card activation (accounts for mobile sticky map height!)
  const syncDayFromScroll = useCallback(() => {
    if (programmaticScrollRef.current !== null) return;
    const isMobile = window.innerWidth < 1024;
    const anchorY = isMobile ? window.innerHeight * 0.66 : window.innerHeight * 0.45;
    let bestDay = 1;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const d of YATRA_DAYS) {
      const el = dayRefs.current[d.day];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const center = rect.top + Math.min(rect.height / 2, 140);
      const dist = Math.abs(center - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestDay = d.day;
      }
    }
    setActiveDay((prev) => {
      if (prev === bestDay) return prev;
      const firstOfDay = YATRA_STOPS.find((s) => s.day === bestDay);
      if (firstOfDay) setSelectedStop(firstOfDay);
      return bestDay;
    });
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          syncDayFromScroll();
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, [syncDayFromScroll]);

  const visibleStops = useMemo(() => {
    if (filter === 'playlist') return YATRA_STOPS.filter((s) => s.source === 'playlist');
    if (filter === 'vans') return YATRA_STOPS.filter((s) => Boolean(s.vanTag));
    return YATRA_STOPS;
  }, [filter]);

  const jumpToDay = (day: number) => {
    programmaticScrollRef.current = day;
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    setActiveDay(day);
    const first = YATRA_STOPS.find((s) => s.day === day);
    if (first) setSelectedStop(first);
    const el = dayRefs.current[day];
    if (el) {
      const isMobile = window.innerWidth < 1024;
      const offsetTop = isMobile ? 390 : 120;
      const y = el.getBoundingClientRect().top + window.scrollY - offsetTop;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    unlockTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = null;
    }, 900);
  };

  return (
    <section id="route-map" className="py-14 sm:py-24 px-0 sm:px-6 scroll-mt-20 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 px-4">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            <Compass className="w-4 h-4 text-sindoor-800" />
            {t('Cinematic Pilgrimage Scroll Map', 'सिनेमैटिक प्राचीन यात्रा मानचित्र')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800 leading-tight">
            {t('7-Day Braj 84 Kos Parikrama', '7-दिवसीय बृज चौरासी कोस परिक्रमा')}
          </h2>
          <LotusDivider className="my-3.5" />
          <p className="text-ink-800/85 text-xs sm:text-base leading-relaxed">
            {t(
              'Watch the map glide & zoom across every sacred region as you scroll — then pull back to reveal the complete 252 km circle at Purnahuti.',
              'जैसे-जैसे आप नीचे स्क्रॉल करेंगे, यह मानचित्र ऊपर रुका रहकर हर क्षेत्र पर ज़ूम व आगे बढ़ता जाएगा — और पूर्णाहुति पर पूरी 252 किमी परिक्रमा एक साथ दिखाएगा!'
            )}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-4">
            {[
              { id: 'all' as FilterMode, en: `All (${YATRA_STOPS.length})`, hi: `सभी (${YATRA_STOPS.length})` },
              { id: 'playlist' as FilterMode, en: '★ Maharaj Ji’s Stops', hi: '★ महाराज जी सूची' },
              { id: 'vans' as FilterMode, en: '12 Sacred Vans', hi: '12 पावन वन' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  filter === pill.id
                    ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800 shadow-sm'
                    : 'bg-parchment-50 text-ink-800 border-brass-500/50 hover:border-sindoor-700'
                }`}
              >
                {t(pill.en, pill.hi)}
              </button>
            ))}
          </div>
        </div>

        {/* SCROLL STAGE: IMPORTANT — ZERO overflow-hidden here so sticky works 100% natively! */}
        <div ref={trackRef} className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* PINNED SCROLL MAP — Edge-to-edge royal sticky card on mobile, sticky left column on desktop */}
          <div className="lg:col-span-6 xl:col-span-7 sticky top-[82px] sm:top-[92px] lg:top-24 z-30">
            <div className="bg-parchment-50/98 backdrop-blur-md lg:patrika-card rounded-b-2xl lg:rounded-2xl border-y lg:border border-brass-500/70 shadow-[0_14px_30px_-10px_rgba(76,11,16,0.28)] overflow-hidden">
              {/* Live Continuous Progress Bar along top edge */}
              <div className="h-1 w-full bg-parchment-200 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brass-500 via-sindoor-700 to-peepal-700 origin-left"
                  style={{ scaleX: smoothProgress }}
                />
              </div>

              <div className="p-2.5 sm:p-4">
                {/* Compact Header + Zoom / Overview Toggle */}
                <div className="flex items-center justify-between gap-2 pb-1.5 px-1">
                  <div className="font-serif font-bold text-sindoor-800 text-xs sm:text-base flex items-center gap-1.5 min-w-0 truncate">
                    <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brass-600 shrink-0" />
                    <span className="truncate">
                      {t(
                        `Day ${activeDay} • ${YATRA_DAYS[activeDay - 1]?.titleEn}`,
                        `दिवस ${activeDay} • ${YATRA_DAYS[activeDay - 1]?.titleHi}`
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10.5px] font-bold text-peacock-700 bg-peacock-700/10 px-2 py-0.5 rounded-full">
                      {scrollPct}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setAutoZoom((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-parchment-200/90 border border-brass-500/55 text-[10.5px] font-semibold text-sindoor-800 hover:bg-parchment-300/60 transition"
                    >
                      {autoZoom ? (
                        <>
                          <Minimize2 className="w-3 h-3" /> {t('Full Map', 'पूरा नक्शा')}
                        </>
                      ) : (
                        <>
                          <Maximize2 className="w-3 h-3" /> {t('Auto-Zoom', 'ज़ूम')}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Dynamic Zooming SVG Antique Treasure Map */}
                <svg
                  viewBox={`${cam.x} ${cam.y} ${cam.w} ${cam.h}`}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-[185px] sm:h-[260px] lg:h-[420px] rounded-xl border border-brass-500/50 bg-[#F2E5CB]"
                  role="img"
                  aria-label="Interactive antique treasure map of Braj 84 Kos Darshan Yatra"
                >
                  <defs>
                    <radialGradient id="parchmentVignette3" cx="50%" cy="50%" r="65%">
                      <stop offset="0%" stopColor="#FCF5E6" />
                      <stop offset="72%" stopColor="#EFE0C2" />
                      <stop offset="100%" stopColor="#DAC092" />
                    </radialGradient>
                    <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="1" stdDeviation="1.6" floodColor="#4C0B10" floodOpacity="0.28" />
                    </filter>
                    <pattern id="mapGrid3" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#B08436" strokeOpacity="0.1" strokeWidth="0.8" />
                    </pattern>
                  </defs>

                  <rect x="0" y="0" width="800" height="600" fill="url(#parchmentVignette3)" />
                  <rect x="0" y="0" width="800" height="600" fill="url(#mapGrid3)" />

                  <rect x="10" y="10" width="780" height="580" rx="8" fill="none" stroke="#661016" strokeWidth="1.6" strokeOpacity="0.4" />
                  <rect x="16" y="16" width="768" height="568" rx="6" fill="none" stroke="#B08436" strokeWidth="1" strokeDasharray="6 4" strokeOpacity="0.55" />

                  {/* Rajasthan vs UP divider */}
                  <path
                    d="M 195 250 C 205 310, 198 370, 185 430 C 175 470, 165 510, 175 560"
                    fill="none"
                    stroke="#745218"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    strokeOpacity="0.45"
                  />
                  <text x="64" y="458" fill="#745218" fontSize="11" letterSpacing="3" opacity="0.58" fontFamily="serif">RAJASTHAN</text>
                  <text x="615" y="562" fill="#745218" fontSize="11" letterSpacing="3" opacity="0.58" fontFamily="serif">UTTAR PRADESH</text>

                  {/* Yamuna River */}
                  <path
                    d="M 435 18 C 460 72, 488 118, 520 164 C 555 215, 586 244, 578 292 C 568 345, 522 372, 502 418 C 482 462, 525 508, 590 546 C 625 565, 650 578, 676 592"
                    fill="none"
                    stroke="#13424B"
                    strokeWidth="18"
                    strokeOpacity="0.16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 435 18 C 460 72, 488 118, 520 164 C 555 215, 586 244, 578 292 C 568 345, 522 372, 502 418 C 482 462, 525 508, 590 546 C 625 565, 650 578, 676 592"
                    fill="none"
                    stroke="#1D5C67"
                    strokeWidth="3.2"
                    strokeOpacity="0.55"
                    strokeLinecap="round"
                  />
                  <text x="530" y="348" fill="#13424B" fontSize="10.5" fontStyle="italic" opacity="0.8" fontFamily="serif" transform="rotate(-62 530 348)">
                    Shri Yamuna Ji
                  </text>

                  {/* Miniature Van Grove Clusters */}
                  {[
                    { x: 100, y: 345 }, { x: 148, y: 295 }, { x: 632, y: 215 },
                    { x: 652, y: 265 }, { x: 620, y: 326 }, { x: 398, y: 98 }, { x: 484, y: 120 },
                  ].map((tr, i) => (
                    <g key={i} opacity="0.32" transform={`translate(${tr.x}, ${tr.y})`}>
                      <circle cx="0" cy="0" r="8" fill="#2D5A43" />
                      <circle cx="7" cy="4" r="6" fill="#3B7356" />
                      <circle cx="-6" cy="5" r="5.5" fill="#2D5A43" />
                    </g>
                  ))}

                  {/* Hills & Major Regional Labels */}
                  <g opacity="0.82">
                    <path d="M 262 496 Q 290 462, 316 446 Q 340 434, 358 424 Q 332 454, 304 476 Q 280 492, 262 496 Z" fill="#B08436" fillOpacity="0.34" stroke="#745218" strokeWidth="1" />
                    <text x="234" y="534" fill="#661016" fontSize="11" fontWeight="700" fontFamily="serif">Giriraj Govardhan</text>
                    <text x="242" y="547" fill="#745218" fontSize="8.8" fontFamily="serif">Start: Parasoli Mandir</text>

                    <path d="M 206 242 Q 222 216, 240 242 Z" fill="#B08436" fillOpacity="0.36" stroke="#745218" strokeWidth="0.9" />
                    <text x="150" y="218" fill="#661016" fontSize="11" fontWeight="700" fontFamily="serif">Barsana</text>
                    <path d="M 294 190 Q 308 168, 322 190 Z" fill="#B08436" fillOpacity="0.36" stroke="#745218" strokeWidth="0.9" />
                    <text x="268" y="156" fill="#661016" fontSize="11" fontWeight="700" fontFamily="serif">Nandgaon</text>

                    <text x="588" y="276" fill="#13424B" fontSize="11.5" fontWeight="700" fontFamily="serif">Vrindavan</text>
                    <text x="615" y="188" fill="#2D5A43" fontSize="10" fontWeight="600" fontFamily="serif">Bhandirvan</text>
                    <text x="640" y="498" fill="#661016" fontSize="10" fontWeight="600" fontFamily="serif">Baldeo (Dauji)</text>
                    <text x="415" y="370" fill="#661016" fontSize="11.5" fontWeight="700" fontFamily="serif">Mathura</text>
                    <text x="488" y="534" fill="#2D5A43" fontSize="10" fontWeight="600" fontFamily="serif">Gokul–Mahavan</text>
                    <text x="64" y="294" fill="#2D5A43" fontSize="10.5" fontWeight="700" fontFamily="serif">Kamyavan</text>
                    <text x="364" y="88" fill="#2D5A43" fontSize="10" fontWeight="600" fontFamily="serif">Shergarh / Kosi</text>
                  </g>

                  {/* Compass Rose */}
                  <g transform="translate(724, 82)" opacity="0.76">
                    <circle r="30" fill="#FAF2E1" fillOpacity="0.78" stroke="#B08436" strokeWidth="1.2" />
                    <path d="M0 -24 L5 -5 L24 0 L5 5 L0 24 L-5 5 L-24 0 L-5 -5 Z" fill="#B08436" stroke="#661016" strokeWidth="0.8" />
                    <path d="M0 -24 L4 -4 L0 0 Z" fill="#661016" />
                    <text x="-4" y="-33" fill="#661016" fontSize="10" fontWeight="bold" fontFamily="serif">N</text>
                  </g>

                  {/* Base Dashed Trail */}
                  <path
                    d={fullPathD}
                    fill="none"
                    stroke="#936B24"
                    strokeWidth="2"
                    strokeDasharray="5 6"
                    strokeOpacity="0.4"
                  />

                  {/* CONTINUOUS SCROLL-LOCKED GOLDEN/MAROON TRAIL */}
                  <motion.path
                    d={fullPathD}
                    fill="none"
                    stroke="#661016"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                    filter="url(#trailGlow)"
                  />

                  {/* Active Pulsing Ring */}
                  <motion.circle
                    cx={selectedStop.x}
                    cy={selectedStop.y}
                    r={14}
                    fill="#661016"
                    fillOpacity={0.18}
                    stroke="#B08436"
                    strokeWidth={1.6}
                    animate={{
                      cx: selectedStop.x,
                      cy: selectedStop.y,
                      scale: [1, 1.25, 1],
                    }}
                    transition={{
                      cx: { duration: 0.35, ease: 'easeOut' },
                      cy: { duration: 0.35, ease: 'easeOut' },
                      scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                    }}
                  />

                  {/* Stops */}
                  {visibleStops.map((stop) => {
                    const isSelected = selectedStop.seq === stop.seq;
                    const isActiveDay = stop.day === activeDay;
                    const isCompleted = stop.day < activeDay;
                    const isStart = stop.seq === 1;
                    const fill = isSelected || isStart
                      ? '#661016'
                      : isActiveDay
                      ? '#8A1C24'
                      : isCompleted
                      ? '#2D5A43'
                      : '#B08436';
                    const radius = isSelected ? 7.6 : isStart ? 6.6 : isActiveDay ? 5 : 3.8;

                    return (
                      <g
                        key={stop.seq}
                        className="cursor-pointer"
                        onMouseEnter={() => setSelectedStop(stop)}
                        onClick={() => {
                          setSelectedStop(stop);
                          setActiveDay(stop.day);
                        }}
                      >
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={radius}
                          fill={fill}
                          stroke="#FCF7EC"
                          strokeWidth={isSelected ? '2.2' : '1.4'}
                        />
                        {autoZoom && isActiveDay && (
                          <text
                            x={stop.x}
                            y={stop.y - 10}
                            textAnchor="middle"
                            fill="#4C0B10"
                            fontSize="7.4"
                            fontWeight="700"
                            fontFamily="serif"
                          >
                            {stop.seq}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Tactile Day 1-7 Scrubber Strip */}
                <div className="flex items-center justify-between gap-1 mt-2">
                  {YATRA_DAYS.map((d) => {
                    const isActive = d.day === activeDay;
                    const isDone = d.day < activeDay;
                    return (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => jumpToDay(d.day)}
                        className={`flex-1 py-1 rounded-full text-[10.5px] sm:text-xs font-bold border transition ${
                          isActive
                            ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800 shadow-sm'
                            : isDone
                            ? 'bg-peepal-700/15 text-peepal-700 border-peepal-700/35'
                            : 'bg-parchment-100 text-ink-800/80 border-brass-500/35'
                        }`}
                      >
                        D{d.day}
                      </button>
                    );
                  })}
                </div>

                {/* Compact Active Stop Lip */}
                <div className="mt-2 rounded-xl bg-parchment-100/90 border border-brass-500/45 px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                      <span className="px-1.5 py-0.5 rounded bg-sindoor-800 text-parchment-50">
                        #{String(selectedStop.seq).padStart(2, '0')}
                      </span>
                      <span className="text-brass-700 truncate">{t(selectedStop.regionEn, selectedStop.regionHi)}</span>
                      {selectedStop.vanTag && (
                        <span className="hidden sm:inline-flex items-center gap-0.5 text-peepal-700">
                          <Trees className="w-3 h-3" /> {selectedStop.vanTag}
                        </span>
                      )}
                      {selectedStop.source === 'playlist' && (
                        <Star className="w-3 h-3 fill-brass-500 text-brass-600 shrink-0" />
                      )}
                    </div>
                    <div className="font-serif font-bold text-sm sm:text-lg text-sindoor-800 truncate">
                      {lang === 'hi' ? selectedStop.nameHi : selectedStop.nameEn}
                    </div>
                    <p className="hidden lg:block text-xs text-ink-800/85 mt-0.5 leading-snug">
                      {t(selectedStop.leelaEn, selectedStop.leelaHi)}
                    </p>
                  </div>
                  <Link
                    href={`/places/${selectedStop.placeSlug}`}
                    className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-peacock-700 border border-peacock-700/35 rounded-full px-2.5 py-1.5 bg-parchment-50 hover:text-sindoor-800 transition"
                  >
                    {t('Guide', 'विवरण')} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Scrollable Day-by-Day Story Deck (glides cleanly underneath sticky mobile map!) */}
          <div className="lg:col-span-6 xl:col-span-5 relative px-3.5 sm:px-0 lg:pl-6 border-l-0 lg:border-l-2 border-dashed border-brass-500/55 space-y-4 sm:space-y-6 pt-1 lg:pt-0">
            {YATRA_DAYS.map((dayInfo) => {
              const stops = visibleStops.filter((s) => s.day === dayInfo.day);
              const isActive = dayInfo.day === activeDay;
              const isCompleted = dayInfo.day < activeDay;

              return (
                <div
                  key={dayInfo.day}
                  data-day={dayInfo.day}
                  ref={(el) => {
                    dayRefs.current[dayInfo.day] = el;
                  }}
                  className={`relative rounded-2xl p-4 sm:p-5 border transition-colors duration-300 ${
                    isActive
                      ? 'patrika-card border-sindoor-800/65'
                      : 'bg-parchment-50/80 border-brass-500/35'
                  }`}
                >
                  {/* Step indicator dot */}
                  <span
                    className={`hidden lg:flex absolute -left-[35px] top-6 w-5 h-5 rounded-full border-2 border-parchment-100 items-center justify-center text-[10px] font-bold transition-colors ${
                      isActive
                        ? 'bg-sindoor-800 text-parchment-50 ring-4 ring-sindoor-800/15'
                        : isCompleted
                        ? 'bg-peepal-700 text-parchment-50'
                        : 'bg-brass-500 text-parchment-50'
                    }`}
                  >
                    {isCompleted ? '✓' : dayInfo.day}
                  </span>

                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-brass-700 font-semibold">
                        {t(`Day ${dayInfo.day} • ${dayInfo.sectorEn}`, `दिवस ${dayInfo.day} • ${dayInfo.sectorHi}`)}
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-sindoor-800">
                        {t(dayInfo.titleEn, dayInfo.titleHi)}
                      </h3>
                    </div>
                    <span
                      className={`lg:hidden shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        isActive ? 'bg-sindoor-800 text-parchment-50' : isCompleted ? 'bg-peepal-700 text-parchment-50' : 'bg-brass-500/25 text-sindoor-800'
                      }`}
                    >
                      {isCompleted ? '✓' : dayInfo.day}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-800/85 leading-relaxed mb-3">
                    {t(dayInfo.summaryEn, dayInfo.summaryHi)}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {stops.map((st) => {
                      const active = selectedStop.seq === st.seq;
                      return (
                        <button
                          key={st.seq}
                          type="button"
                          onMouseEnter={() => {
                            setSelectedStop(st);
                            setActiveDay(dayInfo.day);
                          }}
                          onClick={() => {
                            setSelectedStop(st);
                            setActiveDay(dayInfo.day);
                          }}
                          className={`text-left text-[11px] px-2.5 py-1 rounded-full border transition ${
                            active
                              ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800'
                              : 'bg-parchment-100 text-ink-800 border-brass-500/35 hover:border-sindoor-700'
                          }`}
                        >
                          <span className="font-semibold opacity-75 mr-1">{st.seq}.</span>
                          {lang === 'hi' ? st.nameHi : st.nameEn}
                          {st.source === 'playlist' && <span className="ml-1 text-brass-500">★</span>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-brass-500/25 text-[11px] text-peacock-700 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {t(`Night Halt: ${dayInfo.nightHaltEn}`, `रात्रि विश्राम: ${dayInfo.nightHaltHi}`)}
                    </span>
                    <Link href={`/places/${dayInfo.placeSlug}`} className="underline hover:text-sindoor-800">
                      {t('Detailed guide →', 'विस्तृत मार्गदर्शिका →')}
                    </Link>
                  </div>
                </div>
              );
            })}

            <div className="text-center pt-2">
              <Link
                href="/route"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-sindoor-800 text-sindoor-800 font-semibold text-sm hover:bg-sindoor-800 hover:text-parchment-50 transition"
              >
                {t('Complete 58-Stop Table & 12 Vans', 'सभी 58 स्थलों की तालिका व 12 वन')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
