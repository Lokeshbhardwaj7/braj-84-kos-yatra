import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';
import { LotusDivider } from '@/components/LotusDivider';

export const metadata: Metadata = {
  alternates: { canonical: '/book' },
  title: 'Book Braj 84 Kos Yatra (Feb 2027) — ₹1,500 Confirmation Seat',
  description:
    'Reserve your seat for the 7-day Braj 84 Kos Darshan Yatra (14–20 February 2027). Indian & Foreign pilgrims welcome. Pay ₹1,500/person advance, balance on arrival.',
};

export default function BookPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="text-xs uppercase tracking-[0.2em] text-brass-700 font-semibold mb-2">
          14–20 February 2027 • Fixed 7-Day Batch
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-sindoor-800">
          Reserve Your Yatra Seat
        </h1>
        <LotusDivider className="my-4" />
        <p className="text-sm sm:text-base text-ink-800/85">
          Confirm with just <b>₹1,500 per person</b> advance — settle the balance face-to-face at Adhyatm Peeth Chandra Sarovar, Parasoli.
        </p>
      </div>
      <BookingForm />
    </div>
  );
}
