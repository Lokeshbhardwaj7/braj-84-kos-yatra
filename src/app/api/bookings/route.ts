import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/data/site';
import { createBooking, listBookings, maskIdRef, NationalityType, IdMode, TravellerRecord } from '@/lib/bookings';

export async function GET(req: NextRequest) {
  const adminPin = req.headers.get('x-admin-pin') || req.nextUrl.searchParams.get('pin');
  const expected = process.env.ADMIN_ACCESS_KEY || process.env.ADMIN_DEMO_PIN || 'Braj@2027';
  if (!adminPin || adminPin !== expected) {
    return NextResponse.json({ error: 'Unauthorized — Invalid Access Key' }, { status: 401 });
  }
  const rows = listBookings();
  return NextResponse.json({ bookings: rows });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const primaryName = String(body.primaryName || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();
    const city = String(body.city || '').trim();
    const country = String(body.country || 'India').trim();
    const emergencyContact = String(body.emergencyContact || '').trim();
    const nationalityType: NationalityType = body.nationalityType === 'foreigner' ? 'foreigner' : 'indian';
    const roomPref: 'sharing' | 'private_family' = body.roomPref === 'private_family' ? 'private_family' : 'sharing';
    const idMode: IdMode = body.idMode === 'reference_provided' ? 'reference_provided' : 'at_reporting';
    const notes = String(body.notes || '').trim();

    if (!primaryName || !phone || !email || !city) {
      return NextResponse.json({ error: 'Please complete all required primary contact fields.' }, { status: 400 });
    }

    const rawTravellers = Array.isArray(body.travellers) ? body.travellers : [];
    const travellerCount = Math.min(15, Math.max(1, Number(body.travellerCount || rawTravellers.length || 1)));

    const travellers: TravellerRecord[] = rawTravellers.slice(0, 15).map((tr: Record<string, unknown>) => ({
      fullName: String(tr.fullName || primaryName).trim(),
      age: Math.min(110, Math.max(1, Number(tr.age || 30))),
      gender: tr.gender === 'female' || tr.gender === 'other' ? tr.gender : 'male',
      idType: tr.idType ? String(tr.idType).trim() : undefined,
      idReferenceMasked: maskIdRef(tr.idReference ? String(tr.idReference) : undefined),
      visaStatus: tr.visaStatus ? String(tr.visaStatus).trim() : undefined,
      specialNeed: tr.specialNeed ? String(tr.specialNeed).trim() : undefined,
    }));

    const totalAmountInr = travellerCount * SITE.batch.totalPriceInr;
    const advanceAmountInr = travellerCount * SITE.batch.advancePerPersonInr;
    const balanceAmountInr = totalAmountInr - advanceAmountInr;

    const paymentRef = `DEMO-${body.demoPayMethod || 'UPI'}-${String(Date.now()).slice(-5)}`;

    const booking = createBooking({
      batchId: SITE.batch.id,
      batchDates: SITE.batch.dateLabelEn,
      nationalityType,
      primaryName,
      phone,
      email,
      city,
      country: nationalityType === 'indian' ? 'India' : country,
      emergencyContact,
      travellerCount,
      roomPref,
      totalAmountInr,
      advanceAmountInr,
      balanceAmountInr,
      paymentStatus: 'confirmed_demo',
      paymentRef,
      idMode,
      notes,
      travellers: travellers.length
        ? travellers
        : [{ fullName: primaryName, age: 35, gender: 'male', idType: 'To show at reporting' }],
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid booking payload.' }, { status: 400 });
  }
}
