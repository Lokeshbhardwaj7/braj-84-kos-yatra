'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp, Compass, MapPin, Star, Trees } from 'lucide-react';
import { YATRA_DAYS, YATRA_STOPS, YatraStop } from '@/data/route';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';

type FilterMode = 'all' | 'playlist' | 'vans';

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

function computeDayProgressRatios() {
  const segLengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < YATRA_STOPS.length; i++) {
    const dx = YATRA_STOPS[i].x - YATRA_STOPS[i - 1].x;
    const dy = YATRA_STOPS[i].y - YATRA_STOPS[i - 1].y;
    total += Math.hypot(dx, dy);
    segLengths.push(total);
  }
  const ratios: Record<number, number> = {};
  for (let d = 1; d <= 7; d++) {
    const indices = YATRA_STOPS.map((s, idx) => (s.day <= d ? idx : -1)).filter((v) => v >= 0);
    const lastIdx = indices.length ? indices[indices.length - 1] : 0;
    ratios[d] = total > 0 ? segLengths[lastIdx] / total : 0;
  }
  return { ratios, segLengths, total };
}

export function HeritageMap() {
  const { t, lang } = useLang();
  const [activeDay, setActiveDay] = useState<number>(1);
  const [selectedStop, setSelectedStop] = useState<YatraStop>(YATRA_STOPS[0]);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [mobileMapCollapsed, setMobileMapCollapsed] = useState(false);
  const dayRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const programmaticScrollRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fullPathD = useMemo(() => buildSmoothPath(YATRA_STOPS), []);
  const { ratios: dayRatios, segLengths, total: totalLen } = useMemo(() => computeDayProgressRatios(), []);

  const progressFraction = useMemo(() => {
    const selectedIdx = YATRA_STOPS.findIndex((s) => s.seq === selectedStop.seq);
    if (selectedIdx >= 0 && selectedStop.day === activeDay && totalLen > 0) {
      return Math.max(0.03, segLengths[selectedIdx] / totalLen);
    }
    return Math.max(0.04, dayRatios[activeDay] ?? 0.14);
  }, [activeDay, selectedStop, segLengths, totalLen, dayRatios]);

  // Responsive rAF scroll-spy — on mobile (<1024px) anchor sits BELOW the sticky map card!
  const syncDayFromScroll = useCallback(() => {
    if (programmaticScrollRef.current !== null) return;
    const isMobile = window.innerWidth < 1024;
    const anchorY = isMobile ? window.innerHeight * 0.62 : window.innerHeight * 0.42;
    let bestDay = 1;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const d of YATRA_DAYS) {
      const el = dayRefs.current[d.day];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const center = rect.top + Math.min(rect.height / 2, 160);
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
      const offsetTop = isMobile ? (mobileMapCollapsed ? 155 : 345) : 110;
      const y = el.getBoundingClientRect().top + window.scrollY - offsetTop;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    unlockTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = null;
    }, 900);
  };

  return (
    <section id="route-map" className="py-14 sm:py-24 px-3.5 sm:px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            <Compass className="w-4 h-4 text-sindoor-800" />
            {t('Interactive Pilgrimage Scroll', 'संवादात्मक प्राचीन यात्रा मानचित्र')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800 leading-tight">
            {t('The 7-Day Braj 84 Kos Parikrama Map', '7-दिवसीय बृज चौरासी कोस परिक्रमा मानचित्र')}
          </h2>
          <LotusDivider className="my-3.5 sm:my-4" />
          <p className="text-ink-800/85 text-xs sm:text-base leading-relaxed">
            {t(
              'Scroll smoothly through Day 1 to Day 7 — the antique map stays pinned on both mobile & desktop while the golden route advances live beneath your eyes.',
              'प्रथम से सप्तम दिवस तक आराम से स्क्रॉल करें — मोबाइल और डेस्कटॉप दोनों पर मानचित्र ऊपर रुका रहेगा और नीचे यात्रा के साथ सुनहरा मार्ग आगे बढ़ेगा।'
            )}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            {[
              { id: 'all' as FilterMode, en: `All Stops (${YATRA_STOPS.length})`, hi: `सभी स्थल (${YATRA_STOPS.length})` },
              { id: 'playlist' as FilterMode, en: '★ Maharaj Ji’s Stops', hi: '★ महाराज जी सूची' },
              { id: 'vans' as FilterMode, en: '12 Sacred Vans', hi: '12 पावन वन' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition ${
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

        {/* Day Quick-Jump Ribbon */}
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-2.5 mb-4 sm:mb-6">
          {YATRA_DAYS.map((d) => {
            const isActive = d.day === activeDay;
            const isDone = d.day < activeDay;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => jumpToDay(d.day)}
                className={`shrink-0 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold border transition flex items-center gap-1 ${
                  isActive
                    ? 'bg-sindoor-800 text-parchment-50 border-brass-400 shadow'
                    : isDone
                    ? 'bg-peepal-700/15 text-peepal-700 border-peepal-700/40'
                    : 'bg-parchment-50 text-ink-800 border-brass-500/40 hover:bg-parchment-200'
                }`}
              >
                <span>{t(`Day ${d.day}`, `दिवस ${d.day}`)}</span>
                {isDone && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>

        {/* Main Split Layout: STICKY on BOTH Mobile (top) AND Desktop (left) */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* STICKY ANTIQUE MAP PANEL */}
          <div className="lg:col-span-6 xl:col-span-7 sticky top-[86px] sm:top-[96px] lg:top-24 z-30">
            <div className="patrika-card rounded-2xl p-2.5 sm:p-4 shadow-patrika-lg">
              {/* Top Header Bar with Mobile Collapse Button */}
              <div className="flex items-center justify-between gap-2 text-[11px] px-1.5 sm:px-2 pb-1.5 sm:pb-2 border-b border-brass-500/30 mb-1.5 sm:mb-2">
                <div className="font-serif font-bold text-sindoor-800 text-xs sm:text-base flex items-center gap-1.5 min-w-0 truncate">
                  <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brass-600 shrink-0" />
                  <span className="truncate">
                    {t(
                      `Braj 84 Kos Map • Day ${activeDay}/7`,
                      `चौरासी कोस मानचित्र • दिवस ${activeDay}/7`
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="hidden sm:flex items-center gap-3 text-ink-800/80">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-sindoor-800 inline-block" />
                      {t('Active', 'सक्रिय')}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-peepal-700 inline-block" />
                      {t('Completed', 'पूर्ण')}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-brass-500/75 inline-block" />
                      {t('Upcoming', 'आगामी')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMapCollapsed((v) => !v)}
                    className="lg:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-parchment-200 border border-brass-500/50 text-[10.5px] font-semibold text-sindoor-800"
                    aria-label="Toggle map height"
                  >
                    {mobileMapCollapsed ? (
                      <>
                        {t('Show', 'दिखाएं')} <ChevronDown className="w-3 h-3" />
                      </>
                    ) : (
                      <>
                        {t('Hide', 'छोटा करें')} <ChevronUp className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* SVG Hand-Crafted Antique Braj Map (smoothly collapsible on mobile!) */}
              <div
                className={`overflow-hidden transition-all duration-300 lg:max-h-none lg:opacity-100 ${
                  mobileMapCollapsed ? 'max-h-0 opacity-0' : 'max-h-[215px] sm:max-h-[340px] lg:max-h-none opacity-100'
                }`}
              >
                <svg
                  viewBox="0 0 800 600"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-[200px] sm:h-[310px] lg:h-auto rounded-xl border border-brass-500/45 bg-[#F2E5CB]"
                  role="img"
                  aria-label="Interactive antique treasure map of Braj 84 Kos Darshan Yatra"
                >
                  <defs>
                    <radialGradient id="parchmentVignette" cx="50%" cy="50%" r="65%">
                      <stop offset="0%" stopColor="#FCF5E6" />
                      <stop offset="72%" stopColor="#EFE0C2" />
                      <stop offset="100%" stopColor="#DAC092" />
                    </radialGradient>
                    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#4C0B10" floodOpacity="0.22" />
                    </filter>
                    <pattern id="mapGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#B08436" strokeOpacity="0.1" strokeWidth="0.8" />
                    </pattern>
                  </defs>

                  <rect x="0" y="0" width="800" height="600" fill="url(#parchmentVignette)" />
                  <rect x="0" y="0" width="800" height="600" fill="url(#mapGrid)" />

                  <rect x="10" y="10" width="780" height="580" rx="8" fill="none" stroke="#661016" strokeWidth="1.6" strokeOpacity="0.45" />
                  <rect x="16" y="16" width="768" height="568" rx="6" fill="none" stroke="#B08436" strokeWidth="1" strokeDasharray="6 4" strokeOpacity="0.6" />

                  {/* Rajasthan vs UP divider */}
                  <path
                    d="M 195 250 C 205 310, 198 370, 185 430 C 175 470, 165 510, 175 560"
                    fill="none"
                    stroke="#745218"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    strokeOpacity="0.45"
                  />
                  <text x="58" y="514" fill="#745218" fontSize="11" letterSpacing="3" opacity="0.58" fontFamily="serif">
                    RAJASTHAN
                  </text>
                  <text x="58" y="529" fill="#745218" fontSize="9.5" opacity="0.48" fontFamily="serif">
                    (Deeg &amp; Kaman)
                  </text>
                  <text x="615" y="562" fill="#745218" fontSize="11" letterSpacing="3" opacity="0.58" fontFamily="serif">
                    UTTAR PRADESH
                  </text>

                  {/* Yamuna River */}
                  <path
                    d="M 435 18 C 460 72, 488 118, 520 164 C 555 215, 586 244, 578 292 C 568 345, 522 372, 502 418 C 482 462, 525 508, 590 546 C 625 565, 650 578, 676 592"
                    fill="none"
                    stroke="#13424B"
                    strokeWidth="18"
                    strokeOpacity="0.14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 435 18 C 460 72, 488 118, 520 164 C 555 215, 586 244, 578 292 C 568 345, 522 372, 502 418 C 482 462, 525 508, 590 546 C 625 565, 650 578, 676 592"
                    fill="none"
                    stroke="#1D5C67"
                    strokeWidth="3.2"
                    strokeOpacity="0.5"
                    strokeLinecap="round"
                  />
                  <text x="530" y="348" fill="#13424B" fontSize="10.5" fontStyle="italic" opacity="0.78" fontFamily="serif" transform="rotate(-62 530 348)">
                    Shri Yamuna Ji
                  </text>

                  {/* Sacred Forest Grove Clusters */}
                  {[
                    { x: 100, y: 345 }, { x: 148, y: 295 }, { x: 632, y: 215 },
                    { x: 652, y: 265 }, { x: 620, y: 326 }, { x: 398, y: 98 }, { x: 484, y: 120 },
                  ].map((tr, i) => (
                    <g key={i} opacity="0.28" transform={`translate(${tr.x}, ${tr.y})`}>
                      <circle cx="0" cy="0" r="8" fill="#2D5A43" />
                      <circle cx="7" cy="4" r="6" fill="#3B7356" />
                      <circle cx="-6" cy="5" r="5.5" fill="#2D5A43" />
                    </g>
                  ))}

                  {/* Hill Ridges & Clear Labels */}
                  <g opacity="0.75">
                    <path d="M 262 496 Q 290 462, 316 446 Q 340 434, 358 424 Q 332 454, 304 476 Q 280 492, 262 496 Z" fill="#B08436" fillOpacity="0.3" stroke="#745218" strokeWidth="1" />
                    <text x="234" y="534" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Giriraj Govardhan</text>
                    <text x="242" y="547" fill="#745218" fontSize="8.5" fontFamily="serif">Start: Parasoli Mandir</text>

                    <path d="M 206 242 Q 222 216, 240 242 Z" fill="#B08436" fillOpacity="0.32" stroke="#745218" strokeWidth="0.9" />
                    <text x="148" y="220" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Barsana</text>
                    <path d="M 294 190 Q 308 168, 322 190 Z" fill="#B08436" fillOpacity="0.32" stroke="#745218" strokeWidth="0.9" />
                    <text x="268" y="156" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Nandgaon</text>

                    <text x="588" y="276" fill="#13424B" fontSize="10.5" fontWeight="700" fontFamily="serif">Vrindavan</text>
                    <text x="615" y="188" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Bhandirvan</text>
                    <text x="646" y="502" fill="#661016" fontSize="9.5" fontWeight="600" fontFamily="serif">Baldeo (Dauji)</text>
                    <text x="415" y="370" fill="#661016" fontSize="10.5" fontWeight="700" fontFamily="serif">Mathura</text>
                    <text x="488" y="534" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Gokul–Mahavan</text>
                    <text x="58" y="294" fill="#2D5A43" fontSize="10" fontWeight="700" fontFamily="serif">Kamyavan</text>
                    <text x="364" y="88" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Shergarh / Kosi</text>
                  </g>

                  {/* Compass Rose */}
                  <g transform="translate(724, 82)" opacity="0.76">
                    <circle r="30" fill="#FAF2E1" fillOpacity="0.72" stroke="#B08436" strokeWidth="1.2" />
                    <circle r="24" fill="none" stroke="#661016" strokeWidth="0.6" strokeDasharray="2 2" />
                    <path d="M0 -24 L5 -5 L24 0 L5 5 L0 24 L-5 5 L-24 0 L-5 -5 Z" fill="#B08436" stroke="#661016" strokeWidth="0.8" />
                    <path d="M0 -24 L4 -4 L0 0 Z" fill="#661016" />
                    <text x="-4" y="-33" fill="#661016" fontSize="10" fontWeight="bold" fontFamily="serif">N</text>
                    <text x="33" y="4" fill="#745218" fontSize="9" fontFamily="serif">E</text>
                    <text x="-3" y="42" fill="#745218" fontSize="9" fontFamily="serif">S</text>
                    <text x="-42" y="4" fill="#745218" fontSize="9" fontFamily="serif">W</text>
                  </g>

                  {/* Base Trail */}
                  <path
                    d={fullPathD}
                    fill="none"
                    stroke="#936B24"
                    strokeWidth="2"
                    strokeDasharray="5 6"
                    strokeOpacity="0.38"
                  />

                  {/* Persistent Smooth Progress Trail */}
                  <motion.path
                    d={fullPathD}
                    fill="none"
                    stroke="#661016"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    animate={{ strokeDashoffset: Math.max(0, 1 - progressFraction) }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    filter="url(#softShadow)"
                  />

                  {/* Pulsing Brass Ring on Selected Pin */}
                  <motion.circle
                    cx={selectedStop.x}
                    cy={selectedStop.y}
                    r={15}
                    fill="#661016"
                    fillOpacity={0.14}
                    stroke="#B08436"
                    strokeWidth={1.2}
                    animate={{
                      cx: selectedStop.x,
                      cy: selectedStop.y,
                      scale: [1, 1.18, 1],
                    }}
                    transition={{
                      cx: { duration: 0.35, ease: 'easeOut' },
                      cy: { duration: 0.35, ease: 'easeOut' },
                      scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                    }}
                  />

                  {visibleStops.map((stop) => {
                    const isSelected = selectedStop.seq === stop.seq;
                    const isActiveDay = stop.day === activeDay;
                    const isCompleted = stop.day < activeDay;
                    const isStart = stop.seq === 1;
                    const isEnd = stop.seq === YATRA_STOPS.length;

                    const fill = isSelected || isStart
                      ? '#661016'
                      : isActiveDay
                      ? '#8A1C24'
                      : isCompleted
                      ? '#2D5A43'
                      : '#B08436';

                    const radius = isSelected ? 7.8 : isStart || isEnd ? 6.5 : isActiveDay ? 5 : 3.8;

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
                        {(isStart || isEnd) && !isSelected && (
                          <circle cx={stop.x} cy={stop.y} r="10.5" fill="none" stroke="#661016" strokeWidth="1" strokeDasharray="2 2" />
                        )}
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={radius}
                          fill={fill}
                          stroke="#FCF7EC"
                          strokeWidth={isSelected ? '2' : '1.3'}
                          style={{ transition: 'r 0.2s ease, fill 0.2s ease' }}
                        />
                      </g>
                    );
                  })}

                  <g transform="translate(30, 30)">
                    <rect width="218" height="48" rx="6" fill="#FCF7EC" fillOpacity="0.92" stroke="#B08436" strokeWidth="1.2" />
                    <text x="12" y="21" fill="#661016" fontSize="11.5" fontWeight="bold" fontFamily="serif">
                      84 Kos Sacred Loop (~252 km)
                    </text>
                    <text x="12" y="37" fill="#745218" fontSize="9.5" fontFamily="serif">
                      Day {activeDay} of 7 • Stop #{String(selectedStop.seq).padStart(2, '0')} • {Math.round(progressFraction * 100)}%
                    </text>
                  </g>
                </svg>
              </div>

              {/* Progress Strip on Mobile + Detail Card */}
              <div className="mt-2 rounded-xl bg-parchment-50 border border-brass-500/45 p-2.5 sm:p-4 flex items-center justify-between gap-2 sm:gap-3">
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold">
                    <span className="px-2 py-0.5 rounded-full bg-sindoor-800 text-parchment-50">
                      #{String(selectedStop.seq).padStart(2, '0')} • {t(`Day ${selectedStop.day}`, `दिवस ${selectedStop.day}`)}
                    </span>
                    <span className="text-brass-700 truncate">{t(selectedStop.regionEn, selectedStop.regionHi)}</span>
                    {selectedStop.vanTag && (
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-peepal-700/15 text-peepal-700">
                        <Trees className="w-3 h-3" /> {selectedStop.vanTag}
                      </span>
                    )}
                    {selectedStop.source === 'playlist' && (
                      <span className="hidden sm:inline-flex items-center gap-0.5 text-sindoor-700">
                        <Star className="w-3 h-3 fill-brass-500 text-brass-600" />
                        {t('Playlist Stop', 'यात्रा सूची')}
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif text-sm sm:text-xl font-bold text-sindoor-800 truncate sm:whitespace-normal">
                    {lang === 'hi' ? selectedStop.nameHi : selectedStop.nameEn}
                  </h4>
                  <p className="hidden sm:block text-xs sm:text-sm text-ink-800/85 leading-relaxed">
                    {t(selectedStop.leelaEn, selectedStop.leelaHi)}
                  </p>
                </div>
                <Link
                  href={`/places/${selectedStop.placeSlug}`}
                  className="shrink-0 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-peacock-700 hover:text-sindoor-800 border border-peacock-700/30 rounded-full px-2.5 sm:px-3.5 py-1.5 sm:py-2 transition"
                >
                  {t('Guide', 'विवरण')}
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: Scrollable Day-by-Day Ordered Sequence (scrolls cleanly underneath the sticky mobile map!) */}
          <div className="lg:col-span-6 xl:col-span-5 relative pl-4 sm:pl-6 border-l-2 border-dashed border-brass-500/55 space-y-5 sm:space-y-6 pt-2 lg:pt-0">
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
                      ? 'patrika-card border-sindoor-800/60'
                      : 'bg-parchment-50/75 border-brass-500/35 hover:border-brass-500/70'
                  }`}
                >
                  <span
                    className={`absolute -left-[27px] sm:-left-[35px] top-5 sm:top-6 w-5 h-5 rounded-full border-2 border-parchment-100 flex items-center justify-center text-[10px] font-bold transition-colors ${
                      isActive
                        ? 'bg-sindoor-800 text-parchment-50 ring-4 ring-sindoor-800/15'
                        : isCompleted
                        ? 'bg-peepal-700 text-parchment-50'
                        : 'bg-brass-500 text-parchment-50'
                    }`}
                  >
                    {isCompleted ? '✓' : dayInfo.day}
                  </span>

                  <div className="mb-2">
                    <div className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-brass-700 font-semibold">
                      {t(`Day ${dayInfo.day} • ${dayInfo.sectorEn}`, `दिवस ${dayInfo.day} • ${dayInfo.sectorHi}`)}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-sindoor-800">
                      {t(dayInfo.titleEn, dayInfo.titleHi)}
                    </h3>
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
                    {stops.length === 0 && (
                      <span className="text-xs italic text-ink-800/60">
                        {t('No stops match current filter for this day.', 'इस फ़िल्टर के लिए कोई स्थल नहीं।')}
                      </span>
                    )}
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
                {t('View Complete 58-Stop Table & 12 Vans List', 'सभी 58 स्थलों की तालिका व 12 वन देखें')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
