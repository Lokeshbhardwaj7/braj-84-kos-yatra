'use client';

import { Car, Check, Eye, Leaf, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { LotusDivider } from './LotusDivider';
import { Reveal } from './Reveal';

const EXPERIENCE_PILLARS = [
  {
    icon: Car,
    accent: 'text-peacock-700 bg-peacock-700/10 border-peacock-700/30',
    titleEn: 'Dedicated AC Cars — Never Buses or Sumos',
    titleHi: 'आरामदायक AC कारें — बस या सूमो बिल्कुल नहीं',
    descEn:
      'We intentionally avoid economy buses, oversized luxury coaches, and cramped Sumo cabs. Comfortable AC cars keep elders rested and effortlessly slip into narrow, centuries-old Braj lanes that tour buses can never enter.',
    descHi:
      'हम भीड़ भरी इकोनॉमी बस, बड़ी लक्ज़री कोच अथवा असुविधाजनक सूमो की व्यवस्था नहीं देते। केवल आरामदायक AC कारें, जो वरिष्ठ नागरिकों के लिए सहज हों और उन संकरी प्राचीन बृज गलियों तक पहुँचें जहाँ बड़ी गाड़ियाँ नहीं जा पातीं।',
  },
  {
    icon: Eye,
    accent: 'text-sindoor-800 bg-sindoor-800/10 border-sindoor-800/30',
    titleEn: 'Hidden (Gupt) Darshans Only Locals Know',
    titleHi: 'बृज के गुप्त एवं दुर्लभ लीला स्थल दर्शन',
    descEn:
      'Because Adhyatm Peeth is our home in Parasoli, Govardhan, we don’t read routes off Google Maps. We guide you to untouched, secluded leela groves and sacred kunds where very few pilgrims ever set foot — unknown to commercial tour operators.',
    descHi:
      'हमारा अपना निवास ही श्रीधाम बृज (परासौली, गोवर्धन) है। इसलिए हम आपको उन अछूते, गुप्त व दुर्लभ लीला स्थलों का दर्शन कराते हैं जहाँ आज तक बहुत कम लोगों के कदम पहुँच पाए हैं — जिन्हें सामान्य टूर पैकेज वाले जानते तक नहीं।',
  },
  {
    icon: Leaf,
    accent: 'text-peepal-700 bg-peepal-700/10 border-peepal-700/30',
    titleEn: 'Organic Living & True Braj Bhav',
    titleHi: 'ऑर्गेनिक रहन-सहन और असली बृज भाव',
    descEn:
      'Forget artificial hotel itineraries. Experience premium yet deeply organic living rooted in authentic Braj culture — serene mornings, unhurried darshans, sattvik warmth, and genuine seva from the heart.',
    descHi:
      'बनावटी होटल-रश से दूर, प्रीमियम किंतु पूर्णतः ऑर्गेनिक, शांत एवं मूल भारतीय व बृज जीवन-शैली से जुड़ा आतिथ्य — जहाँ हर दिन भक्ति, सरलता और सच्चे बृज भाव में डूबता है।',
  },
  {
    icon: UtensilsCrossed,
    accent: 'text-brass-700 bg-brass-500/15 border-brass-500/45',
    titleEn: 'Shuddh Vaishnav Food & Explained Mahatva',
    titleHi: 'शुद्ध वैष्णव भोजन एवं हर स्थल की महत्ता',
    descEn:
      'Every meal is pure Vaishnav sattvik vegetarian (strictly no onion/garlic), served fresh like prasadam. At every single kund, van, and temple, its authentic spiritual significance (mahatva) and Leela story are explained lovingly.',
    descHi:
      'खान-पान पूर्णतः शुद्ध वैष्णव सात्विक (बिना प्याज-लहसुन) व प्रसाद रूप में रहता है। केवल फोटो खींचकर आगे बढ़ना नहीं — हर स्थान की शास्त्रीय महत्ता व लीला कथा का भावपूर्ण रसपान कराया जाता है।',
  },
];

export function BrajExperienceSection() {
  const { t } = useLang();

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-sindoor-900 text-parchment-50 relative overflow-x-clip border-y-2 border-brass-500/60">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <Reveal className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sindoor-800 border border-brass-400/50 text-brass-400 text-[11px] font-semibold uppercase tracking-[0.16em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {t('Our Sacred Promise • Not a Commercial Tour', 'हमारा पावन संकल्प • सामान्य टूर पैकेज नहीं')}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-parchment-50">
            {t('Because Braj Is Our Home', 'क्योंकि हमारा अपना निवास ही बृजधाम है')}
          </h2>
          <LotusDivider className="my-4" />
          <p className="text-sm sm:text-base text-parchment-200/88 leading-relaxed">
            {t(
              'Most trips rush you through crowded buses and checklists. Ours is an intimate, premium-yet-organic pilgrimage designed around authentic Braj bhav, AC car comfort, pure Vaishnav living, and rare hidden darshans.',
              'अन्य यात्राएं बस भीड़ भरी बसों और औपचारिकता तक सीमित रहती हैं। हमारी यात्रा प्रीमियम किंतु पूर्णतः ऑर्गेनिक, शुद्ध वैष्णव भाव, AC कार आराम और बृज के दुर्लभ गुप्त दर्शनों पर आधारित है।'
            )}
          </p>
        </Reveal>

        {/* 4 Core Difference Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {EXPERIENCE_PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-parchment-50 text-ink-900 p-5 border border-brass-400/65 shadow-lg flex flex-col gap-3">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-sindoor-800 leading-snug">
                    {t(item.titleEn, item.titleHi)}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-800/85 leading-relaxed">
                    {t(item.descEn, item.descHi)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Crisp Comparison Strip: Ordinary Tour vs Our Braj Yatra */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl bg-sindoor-800/90 border border-brass-400/45 p-4 sm:p-6 grid md:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-2.5 text-xs sm:text-sm text-parchment-200/80">
              <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-lotus-300">
                {t('What We Strictly Avoid', 'जो हम बिल्कुल नहीं करते')}
              </div>
              {[
                t('Economy buses, big luxury coaches, or cramped Sumos', 'भीड़ वाली इकोनॉमी बस, लक्ज़री कोच या सूमो वाहन'),
                t('Rushed 5-minute stops with zero spiritual story', 'जल्दबाज़ी में बिना महत्ता जाने औपचारिक दर्शन'),
                t('Generic tourist-only spots missing hidden heritage', 'केवल प्रसिद्ध भीड़ वाले स्थल — गुप्त बृज से वंचित'),
              ].map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-lotus-300 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-parchment-50 md:border-l md:border-brass-400/30 md:pl-6">
              <div className="text-[11px] uppercase tracking-[0.16em] font-bold text-brass-400">
                {t('What You Experience With Us', 'हमारे साथ आपको क्या मिलता है')}
              </div>
              {[
                t('Private comfortable AC cars reaching quiet inner groves', 'आरामदायक AC कारें — शांत व संकरी बृज गलियों तक पहुँच'),
                t('Deep Katha & mahatva explained at every sacred site', 'हर स्थल की शास्त्रीय महत्ता एवं लीला कथा का रसपान'),
                t('Organic Braj living, Shuddh Vaishnav meals & Gupt darshans', 'ऑर्गेनिक बृज भाव, शुद्ध वैष्णव भोजन व गुप्त दुर्लभ दर्शन'),
              ].map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
