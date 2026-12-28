'use client';

import { Briefcase, CloudSun, Plane, Shirt, TrainFront, Car } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';
import { Reveal } from './Reveal';

export function TravelGuideStrip() {
  const { t } = useLang();

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 border-b border-brass-500/35">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
            {t('Pilgrim Travel Guide • February 2027', 'यात्री मार्गदर्शिका • फ़रवरी 2027')}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sindoor-800">
            {t('Weather, Packing & How to Reach', 'मौसम, आवश्यक सामग्री एवं पहुँच मार्ग')}
          </h2>
          <LotusDivider className="my-3.5" />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Weather */}
          <Reveal delay={0}>
            <div className="patrika-card rounded-2xl p-6 h-full space-y-3">
              <div className="w-10 h-10 rounded-lg bg-brass-500/15 border border-brass-500/45 flex items-center justify-center text-sindoor-800">
                <CloudSun className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-sindoor-800">
                {t('Mid-February Weather', 'मध्य फ़रवरी का मौसम')}
              </h3>
              <ul className="space-y-2 text-sm text-ink-800/85">
                <li><b>{t('Morning / Evening:', 'प्रातः / सायं:')}</b> 10°C – 13°C ({t('Crisp & pleasant', 'हल्की सुहावनी ठंड')})</li>
                <li><b>{t('Afternoon:', 'दोपहर:')}</b> 22°C – 26°C ({t('Warm gentle sun', 'मधुर गुनगुनी धूप')})</li>
                <li><b>{t('Crowd Level:', 'भीड़ स्थिति:')}</b> {t('Calm — well before March Holi rush (21–22 Mar 2027)', 'शांत — मार्च होली भीड़ (21–22 मार्च) से पहले')}</li>
              </ul>
            </div>
          </Reveal>

          {/* Packing Essentials */}
          <Reveal delay={0.07}>
            <div className="patrika-card rounded-2xl p-6 h-full space-y-3">
              <div className="w-10 h-10 rounded-lg bg-peepal-700/15 border border-peepal-700/40 flex items-center justify-center text-peepal-700">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-sindoor-800">
                {t('Recommended Packing', 'क्या साथ लाएं')}
              </h3>
              <ul className="space-y-2 text-sm text-ink-800/85">
                <li className="flex items-start gap-2"><Shirt className="w-4 h-4 text-brass-600 shrink-0 mt-0.5" /> {t('Light shawl / sweater for early morning Yamuna aarti', 'सुबह-शाम की आरती हेतु हल्की शॉल/स्वेटर')}</li>
                <li className="flex items-start gap-2"><Briefcase className="w-4 h-4 text-brass-600 shrink-0 mt-0.5" /> {t('Easy slip-on footwear, warm socks & reusable water bottle', 'आसान खुलने वाले चप्पल/जूते, मोज़े व पानी की बोतल')}</li>
                <li className="flex items-start gap-2"><Briefcase className="w-4 h-4 text-brass-600 shrink-0 mt-0.5" /> {t('Original govt ID (Passport + Visa for NRIs/foreigners) & personal meds', 'मूल सरकारी पहचान पत्र व नियमित दवाइयाँ')}</li>
              </ul>
            </div>
          </Reveal>

          {/* How to Reach */}
          <Reveal delay={0.14}>
            <div className="patrika-card rounded-2xl p-6 h-full space-y-3">
              <div className="w-10 h-10 rounded-lg bg-peacock-700/15 border border-peacock-700/35 flex items-center justify-center text-peacock-700">
                <TrainFront className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-sindoor-800">
                {t('How to Reach Parasoli', 'परासौली कैसे पहुँचें')}
              </h3>
              <ul className="space-y-2 text-sm text-ink-800/85">
                <li className="flex items-start gap-2"><TrainFront className="w-4 h-4 text-peacock-700 shrink-0 mt-0.5" /> {t('Mathura Jn (MTJ): 22–25 km (~50 min by cab/auto)', 'मथुरा जंक्शन: 22–25 किमी (~50 मिनट टैक्सी/ऑटो)')}</li>
                <li className="flex items-start gap-2"><Plane className="w-4 h-4 text-peacock-700 shrink-0 mt-0.5" /> {t('Agra Airport: ~75 km • Delhi IGI: ~165 km', 'आगरा एयरपोर्ट: ~75 किमी • दिल्ली IGI: ~165 किमी')}</li>
                <li className="flex items-start gap-2"><Car className="w-4 h-4 text-peacock-700 shrink-0 mt-0.5" /> {t('Direct road link via Yamuna Expressway → Mathura → Govardhan', 'यमुना एक्सप्रेसवे द्वारा मथुरा होते हुए गोवर्धन-परासौली')}</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
