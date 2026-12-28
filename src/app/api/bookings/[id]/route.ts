import { NextRequest, NextResponse } from 'next/server';
import { deleteBooking, PaymentStatus, updateBookingStatus } from '@/lib/bookings';

function isAuthorized(req: NextRequest) {
  const adminPin = req.headers.get('x-admin-pin') || req.nextUrl.searchParams.get('pin');
  const expected = process.env.ADMIN_ACCESS_KEY || process.env.ADMIN_DEMO_PIN || 'Braj@2027';
  return Boolean(adminPin && adminPin === expected);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const allowed: PaymentStatus[] = ['pending_payment', 'confirmed_demo', 'confirmed', 'cancelled'];
  if (!allowed.includes(body.paymentStatus)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }
  const updated = updateBookingStatus(id, body.paymentStatus);
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ booking: updated });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const ok = deleteBooking(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
