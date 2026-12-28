'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';
import { Reveal } from './Reveal';

const PLACE_ART_CARDS = [
  {
    slug: 'govardhan-radha-kund',
    src: '/images/art/govardhan-kusum.jpg',
    tagEn: 'Day 1 • Govardhan',
    tagHi: 'दिवस 1 • गोवर्धन',
    titleEn: 'Giriraj Govardhan & Kusum Sarovar',
    titleHi: 'गिरिराज गोवर्धन व कुसुम सरोवर',
    descEn: 'Sacred hill, Gau Mata groves, dancing peacocks & sandstone pavilions.',
    descHi: 'पावन गिरिराज, गो-वन, मयूर एवं कुसुम सरोवर के झरोखे।',
  },
  {
    slug: 'kamyavan-kaman',
    src: '/images/art/kamyavan-kund.jpg',
    tagEn: 'Day 2 • Rajasthan',
    tagHi: 'दिवस 2 • राजस्थान',
    titleEn: 'Kamyavan & Vimal Kund',
    titleHi: 'काम्यवन व विमल कुण्ड',
    descEn: 'Largest of the 12 sacred forests with ancient chhatris & stepwells.',
    descHi: 'द्वादश वनों में विशालतम वन व प्राचीन छतरियाँ।',
  },
  {
    slug: 'barsana',
    src: '/images/art/barsana-nandgaon.jpg',
    tagEn: 'Day 3 • Radha–Krishna Hills',
    tagHi: 'दिवस 3 • बरसाना–नन्दगाँव',
    titleEn: 'Barsana & Nandgaon Hills',
    titleHi: 'बरसाना व नन्दगाँव धाम',
    descEn: 'Hilltop Shri Radha Rani palace, Mor Kuti & Prem Sarovar.',
    descHi: 'श्री लाड़ली जी मंदिर, मोर कुटी एवं प्रेम सरोवर।',
  },
  {
    slug: 'vrindavan',
    src: '/images/art/vrindavan-yamuna.jpg',
    tagEn: 'Day 5 • Heritage Vrindavan',
    tagHi: 'दिवस 5 • प्राचीन वृंदावन',
    titleEn: 'Vrindavan & Shri Yamuna Ji',
    titleHi: 'वृंदावन व श्री यमुना तट',
    descEn: 'Old sandstone temple shikharas, lotus banks & evening twilight diyas.',
    descHi: 'प्राचीन मंदिर शिखर, यमुना तट एवं संध्या दीप।',
  },
  {
    slug: 'gokul-mahavan-mathura',
    src: '/images/art/mathura-vishram-ghat.jpg',
    tagEn: 'Day 6–7 • Gokul & Mathura',
    tagHi: 'दिवस 6–7 • गोकुल व मथुरा',
    titleEn: 'Vishram Ghat, Mathura',
    titleHi: 'विश्राम घाट, मथुरा',
    descEn: 'Arched evening aarti pavilions where the 84 Kos circle concludes.',
    descHi: 'पावन यमुना आरती जहाँ चौरासी कोस यात्रा पूर्ण होती है।',
  },
];

export function HeritageGallery() {
  const { t } = useLang();

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 border-b border-brass-500/35 paper-grain">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Heading */}
        <Reveal className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-sindoor-800" />
            {t('Hand-Painted Braj Heritage Collection', 'बृज धरोहर कला झलकियां')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sindoor-800 leading-tight">
            {t('Sacred Lands of Radha–Krishna', 'श्री राधा–कृष्ण की पावन लीला भूमि')}
          </h2>
          <LotusDivider className="my-3.5 sm:my-4" />
          <p className="text-sm sm:text-base text-ink-800/85">
            {t(
              'Experience the timeless spirit of Govardhan, Barsana, Nandgaon, Kamyavan, Vrindavan & Mathura — crafted in traditional Nathdwara Pichwai & Braj watercolor harmony.',
              'गोवर्धन, बरसाना, नन्दगाँव, काम्यवन, वृंदावन एवं मथुरा के दिव्य स्वरूप की अनुभूति — पारंपरिक नाथद्वारा पिछवाई एवं बृज कला शैली में।'
            )}
          </p>
        </Reveal>

        {/* Hero Feature Mural — Mobile stacks caption cleanly BELOW artwork so Radha-Krishna's faces are 100% unobstructed! */}
        <Reveal>
          <div className="patrika-card rounded-2xl p-2 sm:p-3.5 overflow-hidden group">
            <div className="relative rounded-xl overflow-hidden bg-parchment-200">
              <div className="aspect-[16/10] sm:aspect-[16/9] sm:max-h-[540px] w-full overflow-hidden">
                <motion.img
                  src="/images/art/radha-krishna-pichwai.jpg"
                  alt="Traditional Pichwai painting of Shri Radha Rani and Shri Krishna beneath a flowering Kadamba tree with cows, peacock and lotuses"
                  initial={{ scale: 1.03 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover object-[72%_28%] sm:object-center group-hover:scale-[1.02] transition duration-700"
                />
              </div>
              {/* Desktop overlay gradient only */}
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-ink-900/78 via-ink-900/15 to-transparent pointer-events-none" />

              {/* Mobile: solid maroon footer panel BELOW image; Desktop: clean bottom overlay */}
              <div className="bg-sindoor-900 sm:bg-transparent p-4 sm:p-8 sm:absolute sm:bottom-0 sm:left-0 sm:right-0 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 text-parchment-50">
                <div className="max-w-2xl">
                  <div className="font-devanagari text-brass-400 text-sm sm:text-lg mb-0.5 sm:mb-1">
                    ॥ जय श्री राधा वल्लभ लालजी की जय ॥
                  </div>
                  <h3 className="font-serif text-xl sm:text-4xl font-bold leading-tight">
                    {t('One Sacred Circle. 58 Timeless Leela Sites.', 'एक पावन परिक्रमा। 58 अनंत लीला स्थल।')}
                  </h3>
                  <p className="text-xs sm:text-sm text-parchment-100/85 mt-1 leading-relaxed">
                    {t(
                      'From Giriraj Govardhan & Barsana’s hills to Yamuna’s twilight ghats and the ancient kadamba groves.',
                      'गिरिराज गोवर्धन व बरसाना के शिखरों से यमुना के पावन घाटों और प्राचीन कदम्ब कुंजों तक।'
                    )}
                  </p>
                </div>
                <Link
                  href="/route"
                  className="shrink-0 self-start sm:self-end inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-parchment-50 text-sindoor-800 text-xs sm:text-sm font-bold hover:bg-parchment-200 transition shadow"
                >
                  {t('Explore All 58 Stops', 'सभी 58 स्थल देखें')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 5 Destination Artwork Cards — Smooth horizontal swipe strip on mobile, clean 2/3/5 grid on tablet/desktop */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {PLACE_ART_CARDS.map((card, idx) => (
            <Reveal key={card.slug} delay={idx * 0.05} className="shrink-0 w-[76vw] max-w-[290px] sm:w-auto sm:max-w-none snap-start">
              <Link
                href={`/places/${card.slug}`}
                className="patrika-card rounded-2xl overflow-hidden group flex flex-col h-full hover:-translate-y-1 transition duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-parchment-200">
                  <img
                    src={card.src}
                    alt={card.titleEn}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-sindoor-800/92 text-parchment-50 text-[10px] font-semibold border border-brass-400/50">
                    {t(card.tagEn, card.tagHi)}
                  </span>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-sindoor-800 leading-snug group-hover:text-peacock-700 transition">
                      {t(card.titleEn, card.titleHi)}
                    </h3>
                    <p className="text-xs text-ink-800/80 mt-1 leading-relaxed">
                      {t(card.descEn, card.descHi)}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold text-peacock-700 mt-2.5 inline-flex items-center gap-1">
                    {t('View guide', 'विवरण')} <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="sm:hidden text-center text-[11px] text-brass-700 font-medium -mt-4">
          ← {t('Swipe to explore all 5 sacred regions', 'सभी 5 पावन क्षेत्र देखने हेतु स्वाइप करें')} →
        </p>

        <p className="text-center text-[11px] text-ink-800/60">
          {t(
            'Note: Preview artworks represent Braj heritage in traditional Pichwai/watercolor style. Authentic group & temple photographs from past Samiti yatras will be added once shared by Maharaj Ji.',
            'नोट: ये कलाकृतियां पारंपरिक पिछवाई/वॉटरकलर शैली में बृज धरोहर को दर्शाती हैं। महाराज जी से प्राप्त वास्तविक यात्रा फ़ोटोज़ भी लाइव होने पर जोड़ी जाएंगी।'
          )}
        </p>
      </div>
    </section>
  );
}
