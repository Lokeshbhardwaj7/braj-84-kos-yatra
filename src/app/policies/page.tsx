import type { Metadata } from 'next';
import { LotusDivider } from '@/components/LotusDivider';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  alternates: { canonical: '/policies' },
  title: 'Refund, Cancellation, Privacy & ID Proof Policy',
  description:
    'Transparent booking terms, ₹1,500 seat confirmation advance rules, cancellation & refund guidance, and pilgrim ID privacy policy for Braj 84 Kos Darshan Yatra.',
};

export default function PoliciesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-sindoor-800">
          Policies &amp; Pilgrim Protection
        </h1>
        <LotusDivider className="my-4" />
        <p className="text-sm text-ink-800/75">
          Draft transparency policy for the February 2027 demo — to be finalized and stamped by {SITE.samitiEn} before live payment activation.
        </p>
      </div>

      <section className="patrika-card rounded-2xl p-6 sm:p-8 space-y-3 text-sm text-ink-800/85 leading-relaxed">
        <h2 className="font-serif text-2xl font-bold text-sindoor-800">1. Booking &amp; ₹1,500 Confirmation Advance</h2>
        <p>
          Seats for the 7-day fixed batch are confirmed upon receipt of ₹1,500 per person as a confirmation advance (demo mode simulates this without charging any card or UPI account). The remaining balance is payable face-to-face at Adhyatm Peeth Chandra Sarovar, Parasoli on reporting day.
        </p>
      </section>

      <section className="patrika-card rounded-2xl p-6 sm:p-8 space-y-3 text-sm text-ink-800/85 leading-relaxed">
        <h2 className="font-serif text-2xl font-bold text-sindoor-800">2. Cancellation &amp; Refund Policy (Proposed)</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>15+ days before departure:</b> Full refund of ₹1,500 advance (minus any payment gateway charges) or free transfer to the next annual batch.</li>
          <li><b>7–14 days before departure:</b> 50% refund or full credit adjustment toward a family member / future Samiti yatra.</li>
          <li><b>Less than 7 days before departure:</b> Advance is non-refundable due to pre-booked vehicle and accommodation commitments, though seat substitution may be approved upon call.</li>
        </ul>
      </section>

      <section className="patrika-card rounded-2xl p-6 sm:p-8 space-y-3 text-sm text-ink-800/85 leading-relaxed">
        <h2 className="font-serif text-2xl font-bold text-sindoor-800">3. Pilgrim ID Proof &amp; Privacy Protection</h2>
        <p>
          Indian nationals are encouraged to simply show an original government photo ID (Voter ID, Driving Licence, Passport, or Masked Aadhaar) physically at reporting rather than uploading raw scans online. Foreign nationals must carry an original Passport and valid Indian Visa for mandatory guesthouse C-Form registration.
        </p>
        <p>
          Any optional reference numbers entered in the form are automatically masked before database storage and are never shared with third-party marketers. In live deployment, optional documents reside strictly inside encrypted private storage and are deleted within 30 days after yatra completion.
        </p>
      </section>

      <section className="patrika-card rounded-2xl p-6 sm:p-8 space-y-2 text-sm text-ink-800/85">
        <h2 className="font-serif text-2xl font-bold text-sindoor-800">4. Grievance &amp; Contact</h2>
        <p>
          {SITE.samitiEn} • {SITE.addressEn}<br />
          Phone / WhatsApp: <b>{SITE.phoneDisplay}</b> • Email: <b>{SITE.email}</b>
        </p>
      </section>
    </div>
  );
}
