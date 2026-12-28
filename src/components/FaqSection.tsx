'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '@/data/site';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';

export function FaqSection() {
  const { t } = useLang();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            {t('Honest Answers for Pilgrims', 'श्रद्धालुओं के सामान्य प्रश्न')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800">
            {t('Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न')}
          </h2>
          <LotusDivider className="my-4" />
        </div>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} className="patrika-card rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-sindoor-800">
                    {t(item.qEn, item.qHi)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-brass-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-ink-800/85 leading-relaxed border-t border-brass-500/25">
                        {t(item.aEn, item.aHi)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
