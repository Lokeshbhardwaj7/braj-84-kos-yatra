'use client';

import { useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import { SITE, YOUTUBE_RECAPS } from '@/data/site';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';

export function YoutubeRecaps() {
  const { t } = useLang();
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section id="videos" className="py-20 px-4 sm:px-6 bg-parchment-200/45 border-y border-brass-500/35 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            <Youtube className="w-4 h-4 text-sindoor-800" />
            {t('Verified Past Pilgrimage Proof', 'पिछली वास्तविक यात्राओं की झलकियां')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800">
            {t('Watch Past Braj 84 Kos Yatra Recaps', 'पिछली बृज चौरासी कोस यात्रा के वीडियो')}
          </h2>
          <LotusDivider className="my-4" />
          <p className="text-sm sm:text-base text-ink-800/85">
            {t(
              'Real recordings from our official YouTube channel “Govind Ke Gun Gaiye”, neatly arranged Day 1 to Day 6 (click any thumbnail to play).',
              'आधिकारिक यूट्यूब चैनल “Govind Ke Gun Gaiye” से प्रथम दिवस से षष्ठ दिवस के क्रमबद्ध वास्तविक वीडियो दर्शन।'
            )}
          </p>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {YOUTUBE_RECAPS.map((vid) => {
            const isPlaying = playingId === vid.id;
            return (
              <div key={vid.id} className="patrika-card rounded-2xl overflow-hidden flex flex-col shrink-0 w-[82vw] max-w-[340px] sm:w-auto sm:max-w-none snap-start">
                <div className="relative aspect-video bg-gradient-to-br from-sindoor-900 via-sindoor-800 to-peacock-800">
                  {isPlaying ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${vid.id}?autoplay=1&rel=0`}
                      title={vid.titleEn}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(vid.id)}
                      className="group relative w-full h-full block"
                      aria-label={`Play ${vid.titleEn}`}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                        alt={vid.titleEn}
                        onError={(e) => {
                          const el = e.currentTarget;
                          if (!el.dataset.fallback) {
                            el.dataset.fallback = '1';
                            el.src = `https://i.ytimg.com/vi/${vid.id}/mqdefault.jpg`;
                          }
                        }}
                        className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/20 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-sindoor-800/95 text-parchment-50 text-[11px] font-semibold border border-brass-400/50">
                        {t(`Day ${vid.day}`, `दिवस ${vid.day}`)}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-ink-900/85 text-parchment-50 text-[11px] font-medium">
                        {vid.duration}
                      </span>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-sindoor-800/90 border-2 border-brass-400 text-parchment-50 flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                          <Play className="w-6 h-6 ml-0.5 fill-current" />
                        </div>
                      </div>
                    </button>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-serif font-bold text-lg text-sindoor-800 leading-snug">
                    {t(vid.titleEn, vid.titleHi)}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-ink-800/70 mt-3 pt-2 border-t border-brass-500/25">
                    <span>{vid.date} • {vid.views} {t('views', 'बार देखा गया')}</span>
                    <a
                      href={`https://www.youtube.com/watch?v=${vid.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-peacock-700 hover:text-sindoor-800 font-medium"
                    >
                      YouTube <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="sm:hidden text-center text-[11px] text-brass-700 font-medium mt-3">
          ← {t('Swipe to watch Day 1 to Day 6 recaps', 'दिवस 1 से 6 तक के वीडियो हेतु स्वाइप करें')} →
        </p>

        <div className="text-center mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE.youtubePlaylistUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sindoor-800 text-parchment-50 text-sm font-semibold hover:bg-sindoor-700 transition"
          >
            <Youtube className="w-4 h-4 text-brass-400" />
            {t('Open Official YouTube Playlist', 'आधिकारिक यूट्यूब प्लेलिस्ट खोलें')}
          </a>
          <a
            href={SITE.youtubeChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brass-600 text-sindoor-800 text-sm font-semibold hover:bg-parchment-100 transition"
          >
            {t('Visit Govind Ke Gun Gaiye (2,900+ Videos)', 'Govind Ke Gun Gaiye चैनल देखें')}
          </a>
        </div>
      </div>
    </section>
  );
}
