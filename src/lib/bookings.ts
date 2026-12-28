import fs from 'fs';
import os from 'os';
import path from 'path';

export type NationalityType = 'indian' | 'foreigner';
export type PaymentStatus = 'pending_payment' | 'confirmed_demo' | 'confirmed' | 'cancelled';
export type IdMode = 'at_reporting' | 'reference_provided';

export interface TravellerRecord {
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  idType?: string;
  idReferenceMasked?: string;
  visaStatus?: string;
  specialNeed?: string;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  batchId: string;
  batchDates: string;
  nationalityType: NationalityType;
  primaryName: string;
  phone: string;
  email: string;
  city: string;
  country: string;
  emergencyContact: string;
  travellerCount: number;
  roomPref: 'sharing' | 'private_family';
  totalAmountInr: number;
  advanceAmountInr: number;
  balanceAmountInr: number;
  paymentStatus: PaymentStatus;
  paymentRef: string;
  idMode: IdMode;
  notes: string;
  travellers: TravellerRecord[];
  createdAt: string;
  isDemoSeed?: boolean;
}

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: 'seed-1',
    bookingCode: 'B84-2027-1001',
    batchId: 'feb-2027-magha-purnima',
    batchDates: '14–20 Feb 2027',
    nationalityType: 'indian',
    primaryName: 'Rajesh Sharma (Sample Demo)',
    phone: '9876543210',
    email: 'rajesh.demo@example.com',
    city: 'Jaipur, Rajasthan',
    country: 'India',
    emergencyContact: '9876500001',
    travellerCount: 2,
    roomPref: 'private_family',
    totalAmountInr: 22000,
    advanceAmountInr: 3000,
    balanceAmountInr: 19000,
    paymentStatus: 'confirmed_demo',
    paymentRef: 'DEMO-UPI-1001',
    idMode: 'at_reporting',
    notes: 'Senior couple — ground floor room preferred.',
    travellers: [
      { fullName: 'Rajesh Sharma', age: 62, gender: 'male', idType: 'Voter ID', specialNeed: 'Low stairs preferred' },
      { fullName: 'Sunita Sharma', age: 58, gender: 'female', idType: 'Masked Aadhaar', specialNeed: '' },
    ],
    createdAt: '2026-12-28T10:15:00.000Z',
    isDemoSeed: true,
  },
  {
    id: 'seed-2',
    bookingCode: 'B84-2027-1002',
    batchId: 'feb-2027-magha-purnima',
    batchDates: '14–20 Feb 2027',
    nationalityType: 'foreigner',
    primaryName: 'Ananya Patel (Sample Demo)',
    phone: '+44 7700 900123',
    email: 'ananya.demo@example.com',
    city: 'London',
    country: 'United Kingdom',
    emergencyContact: '+44 7700 900124',
    travellerCount: 1,
    roomPref: 'sharing',
    totalAmountInr: 11000,
    advanceAmountInr: 1500,
    balanceAmountInr: 9500,
    paymentStatus: 'confirmed_demo',
    paymentRef: 'DEMO-CARD-1002',
    idMode: 'reference_provided',
    notes: 'Arriving at Delhi IGI on 13 Feb 2027.',
    travellers: [
      {
        fullName: 'Ananya Patel',
        age: 34,
        gender: 'female',
        idType: 'Passport',
        idReferenceMasked: 'UK-****7821',
        visaStatus: 'Valid e-Tourist Visa (Till Aug 2027)',
        specialNeed: '',
      },
    ],
    createdAt: '2026-12-28T14:40:00.000Z',
    isDemoSeed: true,
  },
];

// Choose writable storage directory (local ./data in dev/local server, /tmp on Vercel serverless)
function getDataFilePath(): string {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless) {
    return path.join(os.tmpdir(), 'braj-demo-bookings.json');
  }
  return path.join(process.cwd(), 'data', 'demo-bookings.json');
}

// Module-level fallback cache in case filesystem is fully read-only
let memoryCache: BookingRecord[] | null = null;

function readStore(): BookingRecord[] {
  const filePath = getDataFilePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as BookingRecord[];
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // Fallback to memoryCache or seed
  }
  if (memoryCache) return memoryCache;
  memoryCache = [...SEED_BOOKINGS];
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(memoryCache, null, 2), 'utf8');
  } catch {
    // ignore read-only FS
  }
  return memoryCache;
}

function writeStore(rows: BookingRecord[]) {
  memoryCache = rows;
  const filePath = getDataFilePath();
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(rows, null, 2), 'utf8');
  } catch {
    // kept in memoryCache for warm instance
  }
}

export function listBookings(): BookingRecord[] {
  return [...readStore()].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function createBooking(input: Omit<BookingRecord, 'id' | 'bookingCode' | 'createdAt'>): BookingRecord {
  const existing = readStore();
  const nextNum = 1001 + existing.length + Math.floor(Math.random() * 5);
  const booking: BookingRecord = {
    ...input,
    id: `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    bookingCode: `B84-2027-${nextNum}`,
    createdAt: new Date().toISOString(),
  };
  writeStore([booking, ...existing]);
  return booking;
}

export function updateBookingStatus(id: string, status: PaymentStatus): BookingRecord | null {
  const existing = readStore();
  let updatedRow: BookingRecord | null = null;
  const next = existing.map((b) => {
    if (b.id === id) {
      updatedRow = { ...b, paymentStatus: status };
      return updatedRow;
    }
    return b;
  });
  if (updatedRow) writeStore(next);
  return updatedRow;
}

export function deleteBooking(id: string): boolean {
  const existing = readStore();
  const filtered = existing.filter((b) => b.id !== id);
  if (filtered.length === existing.length) return false;
  writeStore(filtered);
  return true;
}

export function maskIdRef(raw?: string): string | undefined {
  if (!raw) return undefined;
  const clean = raw.trim();
  if (clean.length <= 4) return '****';
  return `${'*'.repeat(Math.min(clean.length - 4, 6))}${clean.slice(-4)}`;
}
