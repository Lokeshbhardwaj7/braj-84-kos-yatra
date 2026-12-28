'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Lock, Minus, Plus, Printer, ShieldCheck, Smartphone, CreditCard, Landmark, ArrowLeft } from 'lucide-react';
import { SITE } from '@/data/site';
import { useLang } from '@/lib/i18n';
import type { BookingRecord, IdMode, NationalityType } from '@/lib/bookings';

interface TravellerDraft {
  fullName: string;
  age: string;
  gender: 'male' | 'female' | 'other';
  idType: string;
  idReference: string;
  visaStatus: string;
  specialNeed: string;
}

const emptyTraveller = (isForeign: boolean): TravellerDraft => ({
  fullName: '',
  age: '',
  gender: 'male',
  idType: isForeign ? 'Passport' : 'Masked Aadhaar',
  idReference: '',
  visaStatus: isForeign ? '' : '',
  specialNeed: '',
});

export function BookingForm() {
  const { t } = useLang();
  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [nationalityType, setNationalityType] = useState<NationalityType>('indian');
  const [idMode, setIdMode] = useState<IdMode>('at_reporting');
  const [roomPref, setRoomPref] = useState<'sharing' | 'private_family'>('sharing');
  const [travellerCount, setTravellerCount] = useState(2);
  const [primaryName, setPrimaryName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [notes, setNotes] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [demoPayMethod, setDemoPayMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [travellers, setTravellers] = useState<TravellerDraft[]>([emptyTraveller(false), emptyTraveller(false)]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  const advanceTotal = travellerCount * SITE.batch.advancePerPersonInr;
  const fullTotal = travellerCount * SITE.batch.totalPriceInr;
  const balanceTotal = fullTotal - advanceTotal;

  const updateCount = (next: number) => {
    const clamped = Math.max(1, Math.min(15, next));
    setTravellerCount(clamped);
    setTravellers((prev) => {
      if (clamped > prev.length) {
        return [...prev, ...Array.from({ length: clamped - prev.length }, () => emptyTraveller(nationalityType === 'foreigner'))];
      }
      return prev.slice(0, clamped);
    });
  };

  const handleNationalitySwitch = (type: NationalityType) => {
    setNationalityType(type);
    if (type === 'foreigner') {
      setIdMode('reference_provided');
    } else {
      setIdMode('at_reporting');
    }
    setTravellers((prev) =>
      prev.map((tr) => ({ ...tr, idType: type === 'foreigner' ? 'Passport' : 'Masked Aadhaar' }))
    );
  };

  const updateTraveller = (idx: number, key: keyof TravellerDraft, val: string) => {
    setTravellers((prev) => prev.map((tr, i) => (i === idx ? { ...tr, [key]: val } : tr)));
  };

  const goToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!primaryName.trim() || !phone.trim() || !email.trim() || !city.trim()) {
      setError(t('Please fill all required primary contact fields.', 'कृपया सभी आवश्यक संपर्क विवरण भरें।'));
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (nationalityType === 'indian' ? digits.length < 10 : digits.length < 7) {
      setError(t('Please enter a valid mobile / WhatsApp number.', 'कृपया एक मान्य मोबाइल / व्हाट्सऐप नंबर दर्ज करें।'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t('Please enter a valid email address.', 'कृपया एक मान्य ईमेल पता दर्ज करें।'));
      return;
    }
    if (nationalityType === 'foreigner' && !travellers[0]?.visaStatus.trim()) {
      setError(t('Please enter Indian visa status for foreign national booking.', 'विदेशी यात्रियों हेतु भारतीय वीज़ा स्थिति दर्ज करना आवश्यक है।'));
      return;
    }
    if (!acceptedTerms) {
      setError(t('Please accept the booking & ID proof policy to continue.', 'कृपया आगे बढ़ने से पहले बुकिंग एवं ID नीति स्वीकार करें।'));
      return;
    }
    setTravellers((prev) =>
      prev.map((tr, i) => (i === 0 && !tr.fullName.trim() ? { ...tr, fullName: primaryName } : tr))
    );
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitDemoBooking = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nationalityType,
          idMode,
          roomPref,
          travellerCount,
          primaryName,
          phone,
          email,
          city,
          country: nationalityType === 'indian' ? 'India' : country,
          emergencyContact,
          notes,
          demoPayMethod,
          travellers: travellers.map((tr, i) => ({
            fullName: tr.fullName.trim() || (i === 0 ? primaryName : `Pilgrim ${i + 1}`),
            age: Number(tr.age) || 35,
            gender: tr.gender,
            idType: tr.idType,
            idReference: idMode === 'reference_provided' ? tr.idReference : '',
            visaStatus: nationalityType === 'foreigner' ? tr.visaStatus : '',
            specialNeed: tr.specialNeed,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');
      setConfirmed(data.booking);
      setStep('confirmed');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'confirmed' && confirmed) {
    const waMessage = encodeURIComponent(
      `Radhe Radhe! My Braj 84 Kos Yatra Demo Booking is submitted.\nBooking Code: ${confirmed.bookingCode}\nName: ${confirmed.primaryName}\nBatch: ${confirmed.batchDates}\nPilgrims: ${confirmed.travellerCount}\nAdvance (Demo): ₹${confirmed.advanceAmountInr.toLocaleString('en-IN')}\nBalance at Reporting: ₹${confirmed.balanceAmountInr.toLocaleString('en-IN')}`
    );

    return (
      <div className="max-w-3xl mx-auto">
        <div className="patrika-card print-pass rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="text-center space-y-2 border-b border-brass-500/40 pb-6">
            <div className="w-14 h-14 mx-auto rounded-full bg-peepal-700 text-parchment-50 flex items-center justify-center shadow">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="font-devanagari text-brass-700 text-lg">॥ श्री बृज वल्लभ लालजी की जय! ॥</div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sindoor-800">
              {t('Demo Seat Reservation Confirmed', 'डेमो सीट आरक्षण सफल')}
            </h2>
            <p className="text-xs sm:text-sm text-ink-800/75">
              {t('Booking Code:', 'बुकिंग संख्या:')}{' '}
              <span className="font-mono font-bold text-sindoor-800 text-base">{confirmed.bookingCode}</span>
              {' '}• <span className="text-peepal-700 font-semibold">{confirmed.paymentRef}</span>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-parchment-100/80 border border-brass-500/35 space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-brass-700 font-semibold">{t('Pilgrim & Batch', 'यात्री व बैच')}</div>
              <div className="font-bold text-ink-900">{confirmed.primaryName}</div>
              <div>{confirmed.phone} • {confirmed.email}</div>
              <div>{confirmed.city}, {confirmed.country} ({confirmed.nationalityType === 'foreigner' ? 'Foreign National' : 'Indian'})</div>
              <div className="text-peacock-700 font-semibold pt-1">{confirmed.batchDates}</div>
            </div>
            <div className="p-4 rounded-xl bg-parchment-100/80 border border-brass-500/35 space-y-1.5">
              <div className="text-[11px] uppercase tracking-wider text-brass-700 font-semibold">{t('Payment Summary (Demo)', 'भुगतान सारांश (डेमो)')}</div>
              <div className="flex justify-between"><span>{t('Pilgrims', 'यात्री संख्या')}:</span><b>{confirmed.travellerCount}</b></div>
              <div className="flex justify-between text-peepal-700"><span>{t('Advance (Simulated)', 'अग्रिम राशि (डेमो)')}:</span><b>₹{confirmed.advanceAmountInr.toLocaleString('en-IN')}</b></div>
              <div className="flex justify-between"><span>{t('Balance at Parasoli', 'शेष राशि परासौली में')}:</span><b>₹{confirmed.balanceAmountInr.toLocaleString('en-IN')}</b></div>
              <div className="flex justify-between border-t border-brass-500/30 pt-1 text-sindoor-800"><span>{t('Total Package', 'कुल अनुमानित राशि')}:</span><b>₹{confirmed.totalAmountInr.toLocaleString('en-IN')}</b></div>
            </div>
          </div>

          <div className="text-xs sm:text-sm bg-parchment-200/60 border border-brass-500/40 rounded-xl p-4">
            <div className="font-semibold text-sindoor-800 mb-1.5">{t('Reporting & ID Reminder', 'रिपोर्टिंग व पहचान पत्र निर्देश')}</div>
            <p className="text-ink-800/85">
              {t(
                `Please report at ${SITE.batch.reportingTimeEn}. Carry original government photo ID (or passport & valid Indian visa for foreign nationals). Our coordinator will contact you shortly.`,
                `कृपया ${SITE.batch.reportingTimeHi} पर पधारें। मूल सरकारी फोटो पहचान पत्र (विदेशी यात्रियों हेतु मूल पासपोर्ट व वैध वीज़ा) अवश्य साथ लाएं। समिति समन्वयक शीघ्र ही आपसे संपर्क करेंगे।`
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-sindoor-800 text-sindoor-800 text-sm font-semibold hover:bg-parchment-200 transition"
            >
              <Printer className="w-4 h-4" />
              {t('Print Confirmation Pass', 'पुष्टि पत्र प्रिंट करें')}
            </button>
            <a
              href={`https://wa.me/${SITE.phoneRaw}?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-peepal-700 text-parchment-50 text-sm font-semibold hover:bg-peepal-600 transition"
            >
              {t('Send Summary on WhatsApp', 'व्हाट्सऐप पर भेजें')}
            </a>
            <Link
              href="/route"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-peacock-700 text-parchment-50 text-sm font-semibold hover:bg-peacock-800 transition"
            >
              {t('Explore 7-Day Route →', '7-दिवसीय मार्ग देखें →')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: Main Form */}
      <div className="lg:col-span-8">
        {step === 'details' ? (
          <form onSubmit={goToPayment} className="patrika-card rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Demo Notice Banner */}
            <div className="rounded-xl bg-peacock-700/10 border border-peacock-700/30 px-4 py-3 text-xs sm:text-sm text-peacock-800">
              <b>{t('Preview Booking Mode:', 'प्रीव्यू बुकिंग मोड:')}</b>{' '}
              {t(
                'Your seat reservation is saved for Samiti review. No real payment is charged during this preview.',
                'आपका सीट आरक्षण समिति की समीक्षा हेतु सुरक्षित हो जाएगा। इस प्रीव्यू में कोई वास्तविक भुगतान नहीं काटा जाएगा।'
              )}
            </div>

            {/* 1. Nationality Switch & Traveller Count */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sindoor-800 mb-2">
                  {t('Pilgrim Nationality', 'यात्री की राष्ट्रीयता')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'indian' as NationalityType, en: 'Indian National', hi: 'भारतीय यात्री' },
                    { id: 'foreigner' as NationalityType, en: 'Foreign / NRI', hi: 'विदेशी / NRI' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleNationalitySwitch(opt.id)}
                      className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                        nationalityType === opt.id
                          ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800'
                          : 'bg-parchment-50 text-ink-800 border-brass-500/45 hover:border-sindoor-700'
                      }`}
                    >
                      {t(opt.en, opt.hi)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sindoor-800 mb-2">
                  {t('Number of Pilgrims', 'यात्रियों की संख्या')}
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateCount(travellerCount - 1)}
                    className="w-10 h-10 rounded-full border border-brass-500 flex items-center justify-center text-sindoor-800 hover:bg-parchment-200"
                    aria-label="Decrease pilgrims"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-serif text-2xl font-bold w-10 text-center text-sindoor-800">{travellerCount}</span>
                  <button
                    type="button"
                    onClick={() => updateCount(travellerCount + 1)}
                    className="w-10 h-10 rounded-full border border-brass-500 flex items-center justify-center text-sindoor-800 hover:bg-parchment-200"
                    aria-label="Increase pilgrims"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-ink-800/70">
                    {t('(Max 15 per booking)', '(अधिकतम 15 प्रति बुकिंग)')}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Primary Contact */}
            <div className="border-t border-brass-500/30 pt-5 space-y-4">
              <h3 className="font-serif text-2xl font-bold text-sindoor-800">
                {t('Primary Contact Details', 'मुख्य संपर्क विवरण')}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Full Name *', 'पूरा नाम *')}</label>
                  <input required autoComplete="name" value={primaryName} onChange={(e) => setPrimaryName(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" placeholder="e.g., Ramesh Agarwal" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Mobile / WhatsApp *', 'मोबाइल / व्हाट्सऐप *')}</label>
                  <input required type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" placeholder="+91 98XXXXXXXX" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Email Address *', 'ईमेल पता *')}</label>
                  <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" placeholder="name@email.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-800 mb-1">{t('City / State *', 'शहर / राज्य *')}</label>
                  <input required value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" placeholder="e.g., Delhi / Jaipur" />
                </div>
                {nationalityType === 'foreigner' && (
                  <div>
                    <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Country *', 'देश *')}</label>
                    <input required value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Emergency Contact', 'आपातकालीन संपर्क')}</label>
                  <input value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-sindoor-800" placeholder="Family contact number" />
                </div>
              </div>
            </div>

            {/* 3. Room Preference & ID Proof Option */}
            <div className="border-t border-brass-500/30 pt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-sindoor-800 mb-2">
                    {t('Stay Preference', 'आवास विकल्प')}
                  </label>
                  <select value={roomPref} onChange={(e) => setRoomPref(e.target.value as 'sharing' | 'private_family')} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm">
                    <option value="sharing">{t('Sharing Basis (Included in Base Fee)', 'शेयरिंग आवास (मूल शुल्क में शामिल)')}</option>
                    <option value="private_family">{t('Private Family Room (Request on Arrival)', 'निजी पारिवारिक कक्ष (अनुरोध पर)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-sindoor-800 mb-2">
                    {t('ID Verification Preference', 'पहचान पत्र सत्यापन')}
                  </label>
                  <select value={idMode} onChange={(e) => setIdMode(e.target.value as IdMode)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2.5 text-sm">
                    {nationalityType === 'indian' && (
                      <option value="at_reporting">{t('Show Original ID at Yatra Reporting (Recommended)', 'यात्रा के दिन मूल ID दिखाएं (सुझावित)')}</option>
                    )}
                    <option value="reference_provided">
                      {nationalityType === 'foreigner'
                        ? t('Enter Passport / Visa Reference Now', 'पासपोर्ट व वीज़ा विवरण अभी दर्ज करें')
                        : t('Enter Masked ID Reference Now (Optional)', 'ID संदर्भ संख्या अभी दर्ज करें (वैकल्पिक)')}
                    </option>
                  </select>
                </div>
              </div>

              <p className="text-[11px] text-ink-800/70 flex items-start gap-1.5 bg-parchment-100 rounded-lg p-2.5 border border-brass-500/30">
                <Lock className="w-3.5 h-3.5 text-peepal-700 shrink-0 mt-0.5" />
                <span>
                  {t(
                    'Privacy First: ID references are automatically masked before saving. For full safety, we never ask for unmasked Aadhaar uploads in public forms.',
                    'गोपनीयता सुरक्षा: पहचान संख्याएं स्वतः मास्क करके सहेजी जाती हैं। पूर्ण सुरक्षा हेतु बिना मास्क वाले आधार की अपलोड आवश्यकता नहीं है।'
                  )}
                </span>
              </p>
            </div>

            {/* 4. Individual Travellers */}
            <div className="border-t border-brass-500/30 pt-5 space-y-3">
              <h3 className="font-serif text-2xl font-bold text-sindoor-800">
                {t('Traveller Details', 'यात्रियों का विवरण')}
              </h3>
              {travellers.map((tr, idx) => (
                <div key={idx} className="rounded-xl bg-parchment-100/75 border border-brass-500/35 p-4 space-y-3">
                  <div className="text-xs font-bold text-peacock-700 uppercase tracking-wider">
                    {t(`Pilgrim #${idx + 1}`, `यात्री #${idx + 1}`)}
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input value={tr.fullName} onChange={(e) => updateTraveller(idx, 'fullName', e.target.value)} placeholder={idx === 0 && primaryName ? primaryName : t('Full Name', 'पूरा नाम')} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm" />
                    <input type="number" min={1} max={110} value={tr.age} onChange={(e) => updateTraveller(idx, 'age', e.target.value)} placeholder={t('Age', 'आयु')} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm" />
                    <select value={tr.gender} onChange={(e) => updateTraveller(idx, 'gender', e.target.value)} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm">
                      <option value="male">{t('Male', 'पुरुष')}</option>
                      <option value="female">{t('Female', 'महिला')}</option>
                      <option value="other">{t('Other', 'अन्य')}</option>
                    </select>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {idMode === 'reference_provided' && (
                      <>
                        <select value={tr.idType} onChange={(e) => updateTraveller(idx, 'idType', e.target.value)} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm">
                          {nationalityType === 'foreigner' ? (
                            <option value="Passport">Passport</option>
                          ) : (
                            <>
                              <option value="Masked Aadhaar">Masked Aadhaar (Last 4)</option>
                              <option value="Voter ID">Voter ID</option>
                              <option value="Driving Licence">Driving Licence</option>
                              <option value="Passport">Passport</option>
                            </>
                          )}
                        </select>
                        <input value={tr.idReference} onChange={(e) => updateTraveller(idx, 'idReference', e.target.value)} placeholder={nationalityType === 'foreigner' ? 'Passport No. (stored masked)' : 'ID last 4 digits / reference'} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm" />
                      </>
                    )}
                    {nationalityType === 'foreigner' && (
                      <input value={tr.visaStatus} onChange={(e) => updateTraveller(idx, 'visaStatus', e.target.value)} placeholder="Valid Indian Visa type & expiry" className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm sm:col-span-2" />
                    )}
                    <input value={tr.specialNeed} onChange={(e) => updateTraveller(idx, 'specialNeed', e.target.value)} placeholder={t('Senior assistance / dietary note (optional)', 'वरिष्ठ नागरिक सहायता / विशेष टिप्पणी (वैकल्पिक)')} className="rounded-lg border border-brass-500/45 bg-parchment-50 px-3 py-2 text-sm sm:col-span-2" />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-800 mb-1">{t('Additional Notes (Optional)', 'अतिरिक्त संदेश (वैकल्पिक)')}</label>
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-lg border border-brass-500/50 bg-parchment-50 px-3.5 py-2 text-sm" placeholder={t('Arrival train timing, elderly requirements, etc.', 'आगमन समय या अन्य अनुरोध...')} />
            </div>

            {/* Terms & Privacy Consent */}
            <label className="flex items-start gap-2.5 text-xs text-ink-800/85 bg-parchment-100/80 border border-brass-500/35 rounded-xl p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 accent-sindoor-800 w-4 h-4 shrink-0"
              />
              <span>
                {t(
                  'I agree to the ',
                  'मैं '
                )}
                <Link href="/policies" target="_blank" className="underline font-semibold text-peacock-700 hover:text-sindoor-800">
                  {t('Refund, Cancellation & ID Privacy Policy', 'रिफंड, रद्दीकरण एवं ID गोपनीयता नीति')}
                </Link>
                {t(
                  ' and confirm original ID will be carried at Yatra reporting.',
                  ' से सहमत हूँ और यात्रा के दिन मूल पहचान पत्र साथ लाने की पुष्टि करता/करती हूँ।'
                )}
              </span>
            </label>

            {/* Compact Mobile Fee Bar */}
            <div className="lg:hidden rounded-xl bg-parchment-200/70 border border-brass-500/50 px-4 py-3 flex items-center justify-between text-xs">
              <div>
                <div className="text-ink-800/75">{t(`${travellerCount} Pilgrim(s) • Balance ₹${balanceTotal.toLocaleString('en-IN')}`, `${travellerCount} यात्री • शेष ₹${balanceTotal.toLocaleString('en-IN')}`)}</div>
                <div className="font-bold text-peacock-700 text-sm">{t('Advance Now:', 'अभी अग्रिम:')} ₹{advanceTotal.toLocaleString('en-IN')}</div>
              </div>
              <span className="text-[11px] font-semibold text-sindoor-800">14–20 Feb</span>
            </div>

            {error && <div className="text-sm text-sindoor-800 font-medium bg-sindoor-800/10 rounded-lg px-4 py-2">{error}</div>}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-sindoor-800 text-parchment-50 font-semibold text-base border border-brass-400/50 hover:bg-sindoor-700 transition shadow-patrika"
            >
              {t(`Continue to ₹${advanceTotal.toLocaleString('en-IN')} Demo Confirmation →`, `₹${advanceTotal.toLocaleString('en-IN')} डेमो पुष्टि पर आगे बढ़ें →`)}
            </button>
          </form>
        ) : (
          <div className="patrika-card rounded-2xl p-6 sm:p-8 space-y-6">
            <button type="button" onClick={() => setStep('details')} className="inline-flex items-center gap-1.5 text-sm text-peacock-700 hover:text-sindoor-800 font-medium">
              <ArrowLeft className="w-4 h-4" />
              {t('Back to Details', 'विवरण में वापस जाएं')}
            </button>
            <div>
              <h3 className="font-serif text-3xl font-bold text-sindoor-800">
                {t('Confirmation Advance (Demo Checkout)', 'बुकिंग कन्फर्मेशन (डेमो चेकआउट)')}
              </h3>
              <p className="text-sm text-ink-800/80 mt-1">
                {t(
                  'In production, Razorpay opens here for UPI / Card / NetBanking directly to Shri Radha Krishna Sewa Samiti’s verified bank account. For this demo, no real money is deducted.',
                  'लाइव वेबसाइट पर यहाँ Razorpay द्वारा सीधे श्री राधा कृष्ण सेवा समिति के खाते में भुगतान होगा। इस डेमो में कोई वास्तविक राशि नहीं काटी जाएगी।'
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { id: 'UPI' as const, icon: Smartphone, label: 'UPI (GPay / PhonePe)' },
                { id: 'CARD' as const, icon: CreditCard, label: 'Credit / Debit Card' },
                { id: 'NETBANKING' as const, icon: Landmark, label: 'NetBanking' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDemoPayMethod(m.id)}
                  className={`p-4 rounded-xl border text-center space-y-2 transition ${
                    demoPayMethod === m.id
                      ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800'
                      : 'bg-parchment-50 text-ink-800 border-brass-500/45 hover:border-sindoor-700'
                  }`}
                >
                  <m.icon className="w-6 h-6 mx-auto" />
                  <div className="text-xs font-semibold">{m.label}</div>
                </button>
              ))}
            </div>

            {/* Terms & Privacy Consent */}
            <label className="flex items-start gap-2.5 text-xs text-ink-800/85 bg-parchment-100/80 border border-brass-500/35 rounded-xl p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 accent-sindoor-800 w-4 h-4 shrink-0"
              />
              <span>
                {t(
                  'I agree to the ',
                  'मैं '
                )}
                <Link href="/policies" target="_blank" className="underline font-semibold text-peacock-700 hover:text-sindoor-800">
                  {t('Refund, Cancellation & ID Privacy Policy', 'रिफंड, रद्दीकरण एवं ID गोपनीयता नीति')}
                </Link>
                {t(
                  ' and confirm original ID will be carried at Yatra reporting.',
                  ' से सहमत हूँ और यात्रा के दिन मूल पहचान पत्र साथ लाने की पुष्टि करता/करती हूँ।'
                )}
              </span>
            </label>

            {/* Compact Mobile Fee Bar */}
            <div className="lg:hidden rounded-xl bg-parchment-200/70 border border-brass-500/50 px-4 py-3 flex items-center justify-between text-xs">
              <div>
                <div className="text-ink-800/75">{t(`${travellerCount} Pilgrim(s) • Balance ₹${balanceTotal.toLocaleString('en-IN')}`, `${travellerCount} यात्री • शेष ₹${balanceTotal.toLocaleString('en-IN')}`)}</div>
                <div className="font-bold text-peacock-700 text-sm">{t('Advance Now:', 'अभी अग्रिम:')} ₹{advanceTotal.toLocaleString('en-IN')}</div>
              </div>
              <span className="text-[11px] font-semibold text-sindoor-800">14–20 Feb</span>
            </div>

            {error && <div className="text-sm text-sindoor-800 font-medium bg-sindoor-800/10 rounded-lg px-4 py-2">{error}</div>}

            <button
              type="button"
              disabled={submitting}
              onClick={submitDemoBooking}
              className="w-full py-4 rounded-full bg-peepal-700 text-parchment-50 font-bold text-base hover:bg-peepal-600 transition disabled:opacity-60 shadow-lg"
            >
              {submitting
                ? t('Confirming Seat...', 'सीट सुरक्षित की जा रही है...')
                : t(`Complete Demo Booking (₹${advanceTotal.toLocaleString('en-IN')})`, `डेमो बुकिंग पूर्ण करें (₹${advanceTotal.toLocaleString('en-IN')})`)}
            </button>
          </div>
        )}
      </div>

      {/* RIGHT: Sticky Summary Card */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24">
        <div className="patrika-card rounded-2xl p-6 space-y-4">
          <div className="text-xs uppercase tracking-[0.16em] text-brass-700 font-semibold">
            {t('Booking Summary', 'बुकिंग सारांश')}
          </div>
          <h3 className="font-serif text-2xl font-bold text-sindoor-800 leading-tight">
            {t(SITE.brandEn, SITE.brandHi)}
          </h3>
          <div className="text-xs text-ink-800/80 space-y-1 border-y border-brass-500/30 py-3">
            <div className="flex justify-between"><span>{t('Batch Dates', 'यात्रा दिनांक')}</span><b>{SITE.batch.dateLabelEn}</b></div>
            <div className="flex justify-between"><span>{t('Duration', 'अवधि')}</span><b>{SITE.batch.durationEn}</b></div>
            <div className="flex justify-between"><span>{t('Start Point', 'शुभारंभ')}</span><b>Parasoli, Govardhan</b></div>
            <div className="flex justify-between"><span>{t('Pilgrims', 'यात्री संख्या')}</span><b>{travellerCount}</b></div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-ink-800/85">
              <span>₹{SITE.batch.totalPriceInr.toLocaleString('en-IN')} × {travellerCount}</span>
              <span>₹{fullTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-peacock-700 font-bold text-base pt-2 border-t border-brass-500/30">
              <span>{t('Advance Now', 'अभी देय अग्रिम')}</span>
              <span>₹{advanceTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-ink-800/75">
              <span>{t('Balance on Arrival', 'शेष राशि यात्रा पर')}</span>
              <span>₹{balanceTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="pt-2 text-[11px] text-peepal-700 flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t('Safe Masked IDs • Zero Hidden Charges', 'सुरक्षित ID गोपनीयता • कोई छिपा शुल्क नहीं')}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
