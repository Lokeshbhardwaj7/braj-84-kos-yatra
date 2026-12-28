'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, MapPin, Star, Trees } from 'lucide-react';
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

// Compute exact cumulative arc-length ratio (0..1) at the end of each Day 1..7 for zero-glitch stroke progression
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
  const dayRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const programmaticScrollRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fullPathD = useMemo(() => buildSmoothPath(YATRA_STOPS), []);
  const { ratios: dayRatios, segLengths, total: totalLen } = useMemo(() => computeDayProgressRatios(), []);

  // Exact smooth progress fraction (follows selected stop or active day cleanly with ZERO remounts!)
  const progressFraction = useMemo(() => {
    const selectedIdx = YATRA_STOPS.findIndex((s) => s.seq === selectedStop.seq);
    if (selectedIdx >= 0 && selectedStop.day === activeDay && totalLen > 0) {
      return Math.max(0.03, segLengths[selectedIdx] / totalLen);
    }
    return Math.max(0.04, dayRatios[activeDay] ?? 0.14);
  }, [activeDay, selectedStop, segLengths, totalLen, dayRatios]);

  // Smooth rAF scroll-spy — eliminates IntersectionObserver bounce/flicker
  const syncDayFromScroll = useCallback(() => {
    if (programmaticScrollRef.current !== null) return;
    const anchorY = window.innerHeight * 0.42;
    let bestDay = 1;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const d of YATRA_DAYS) {
      const el = dayRefs.current[d.day];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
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
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    unlockTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = null;
    }, 900);
  };

  return (
    <section id="route-map" className="py-20 sm:py-24 px-4 sm:px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            <Compass className="w-4 h-4 text-sindoor-800" />
            {t('Interactive Pilgrimage Scroll', 'संवादात्मक प्राचीन यात्रा मानचित्र')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800 leading-tight">
            {t('The 7-Day Braj 84 Kos Parikrama Map', '7-दिवसीय बृज चौरासी कोस परिक्रमा मानचित्र')}
          </h2>
          <LotusDivider className="my-4" />
          <p className="text-ink-800/85 text-sm sm:text-base leading-relaxed">
            {t(
              'Scroll smoothly through Day 1 to Day 7 — watch the sacred clockwise trail glide across Uttar Pradesh & Rajasthan. Hover or tap any pin to read its Leela.',
              'प्रथम दिवस से सप्तम दिवस तक आराम से स्क्रॉल करें — प्राचीन मानचित्र पर सुनहरा मार्ग बिना झटके आगे बढ़ेगा। किसी भी बिंदु पर होवर या क्लिक करके उस लीला स्थल को पढ़ें।'
            )}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all' as FilterMode, en: `All Stops (${YATRA_STOPS.length})`, hi: `सभी स्थल (${YATRA_STOPS.length})` },
              {
                id: 'playlist' as FilterMode,
                en: '★ Maharaj Ji’s Playlist Stops',
                hi: '★ महाराज जी के दर्शित स्थल',
              },
              { id: 'vans' as FilterMode, en: '12 Sacred Vans & Upvans', hi: 'प्रमुख वन व उपवन' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition ${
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
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-3 mb-6">
          {YATRA_DAYS.map((d) => {
            const isActive = d.day === activeDay;
            const isDone = d.day < activeDay;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => jumpToDay(d.day)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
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

        {/* Main Split Layout: Sticky Antique Scroll Map + Scrolling Day Chapters */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Sticky Antique Parchment Map */}
          <div className="lg:col-span-6 xl:col-span-7 lg:sticky lg:top-24">
            <div className="patrika-card rounded-2xl p-3 sm:p-4 relative">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] px-2 pb-2 border-b border-brass-500/30 mb-2">
                <div className="font-serif font-bold text-sindoor-800 text-sm sm:text-base flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-brass-600" />
                  {t('Braj Mandal — 84 Kos Scroll Map', 'बृज मंडल — चौरासी कोस प्राचीन मानचित्र')}
                </div>
                <div className="flex items-center gap-3 text-ink-800/80">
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
              </div>

              {/* SVG Hand-Crafted Antique Braj Map */}
              <svg
                viewBox="0 0 800 600"
                className="w-full h-auto rounded-xl border border-brass-500/45 bg-[#F2E5CB]"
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

                {/* Double Cartographic Border */}
                <rect x="10" y="10" width="780" height="580" rx="8" fill="none" stroke="#661016" strokeWidth="1.6" strokeOpacity="0.45" />
                <rect x="16" y="16" width="768" height="568" rx="6" fill="none" stroke="#B08436" strokeWidth="1" strokeDasharray="6 4" strokeOpacity="0.6" />

                {/* Faint State Divider (Rajasthan vs UP) */}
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

                {/* Sacred Yamuna River Ribbon */}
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

                {/* Delicate Heritage Tree / Grove Clusters for Major Vans */}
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

                {/* Illustrated Miniature Hill Ridges & Non-Overlapping Labels */}
                <g opacity="0.72">
                  {/* Giriraj Govardhan */}
                  <path d="M 262 496 Q 290 462, 316 446 Q 340 434, 358 424 Q 332 454, 304 476 Q 280 492, 262 496 Z" fill="#B08436" fillOpacity="0.3" stroke="#745218" strokeWidth="1" />
                  <text x="234" y="534" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Giriraj Govardhan</text>
                  <text x="242" y="547" fill="#745218" fontSize="8.5" fontFamily="serif">Start: Parasoli Mandir</text>

                  {/* Barsana & Nandgaon */}
                  <path d="M 206 242 Q 222 216, 240 242 Z" fill="#B08436" fillOpacity="0.32" stroke="#745218" strokeWidth="0.9" />
                  <text x="148" y="220" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Barsana</text>
                  <path d="M 294 190 Q 308 168, 322 190 Z" fill="#B08436" fillOpacity="0.32" stroke="#745218" strokeWidth="0.9" />
                  <text x="268" y="156" fill="#661016" fontSize="10" fontWeight="700" fontFamily="serif">Nandgaon</text>

                  {/* Core Hubs */}
                  <text x="588" y="276" fill="#13424B" fontSize="10.5" fontWeight="700" fontFamily="serif">Vrindavan</text>
                  <text x="615" y="188" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Bhandirvan</text>
                  <text x="646" y="502" fill="#661016" fontSize="9.5" fontWeight="600" fontFamily="serif">Baldeo (Dauji)</text>
                  <text x="415" y="370" fill="#661016" fontSize="10.5" fontWeight="700" fontFamily="serif">Mathura</text>
                  <text x="488" y="534" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Gokul–Mahavan</text>
                  <text x="58" y="294" fill="#2D5A43" fontSize="10" fontWeight="700" fontFamily="serif">Kamyavan</text>
                  <text x="364" y="88" fill="#2D5A43" fontSize="9.5" fontWeight="600" fontFamily="serif">Shergarh / Kosi</text>
                </g>

                {/* Antique Compass Rose */}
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

                {/* Outer Faint Base Trail */}
                <path
                  d={fullPathD}
                  fill="none"
                  stroke="#936B24"
                  strokeWidth="2"
                  strokeDasharray="5 6"
                  strokeOpacity="0.38"
                />

                {/* SINGLE PERSISTENT SMOOTH TRAIL — zero remount flicker! */}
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

                {/* Subtle Flowing Highlight Ring on Selected Pin */}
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

                {/* Interactive Stop Pins */}
                {visibleStops.map((stop) => {
                  const isSelected = selectedStop.seq === stop.seq;
                  const isActiveDay = stop.day === activeDay;
                  const isCompleted = stop.day < activeDay;
                  const isStart = stop.seq === 1;
                  const isEnd = stop.seq === YATRA_STOPS.length;

                  const fill = isSelected
                    ? '#661016'
                    : isStart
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

                {/* Title Cartouche */}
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

              {/* Selected Stop Patrika Detail Card */}
              <motion.div
                key={selectedStop.seq}
                initial={{ opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-3 rounded-xl bg-parchment-50 border border-brass-500/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="px-2 py-0.5 rounded-full bg-sindoor-800 text-parchment-50">
                      #{String(selectedStop.seq).padStart(2, '0')} • {t(`Day ${selectedStop.day}`, `दिवस ${selectedStop.day}`)}
                    </span>
                    <span className="text-brass-700">{t(selectedStop.regionEn, selectedStop.regionHi)}</span>
                    {selectedStop.vanTag && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-peepal-700/15 text-peepal-700">
                        <Trees className="w-3 h-3" /> {selectedStop.vanTag}
                      </span>
                    )}
                    {selectedStop.source === 'playlist' ? (
                      <span className="inline-flex items-center gap-0.5 text-sindoor-700">
                        <Star className="w-3 h-3 fill-brass-500 text-brass-600" />
                        {t('Playlist Stop', 'यात्रा सूची')}
                      </span>
                    ) : (
                      <span className="text-peacock-700">{t('• Heritage Stop', '• प्रमुख धरोहर')}</span>
                    )}
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-sindoor-800">
                    {lang === 'hi' ? selectedStop.nameHi : selectedStop.nameEn}
                    <span className="ml-2 text-sm font-devanagari font-normal text-ink-800/70">
                      {lang === 'hi' ? `(${selectedStop.nameEn})` : `(${selectedStop.nameHi})`}
                    </span>
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-800/85 leading-relaxed">
                    {t(selectedStop.leelaEn, selectedStop.leelaHi)}
                  </p>
                </div>
                <Link
                  href={`/places/${selectedStop.placeSlug}`}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-peacock-700 hover:text-sindoor-800 border border-peacock-700/30 rounded-full px-3.5 py-2 transition self-start sm:self-center"
                >
                  {t('Read Guide', 'विवरण पढ़ें')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* RIGHT: Scrollable Day-by-Day Ordered Sequence */}
          <div className="lg:col-span-6 xl:col-span-5 relative pl-5 sm:pl-6 border-l-2 border-dashed border-brass-500/55 space-y-6">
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
                  className={`relative rounded-2xl p-5 border transition-colors duration-300 ${
                    isActive
                      ? 'patrika-card border-sindoor-800/60'
                      : 'bg-parchment-50/75 border-brass-500/35 hover:border-brass-500/70'
                  }`}
                >
                  <span
                    className={`absolute -left-[31px] sm:-left-[35px] top-6 w-5 h-5 rounded-full border-2 border-parchment-100 flex items-center justify-center text-[10px] font-bold transition-colors ${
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
                    <div className="text-[11px] uppercase tracking-[0.16em] text-brass-700 font-semibold">
                      {t(`Day ${dayInfo.day} • ${dayInfo.sectorEn}`, `दिवस ${dayInfo.day} • ${dayInfo.sectorHi}`)}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-sindoor-800">
                      {t(dayInfo.titleEn, dayInfo.titleHi)}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-800/85 leading-relaxed mb-3.5">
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
