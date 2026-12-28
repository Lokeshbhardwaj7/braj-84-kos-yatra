-- Braj 84 Kos Darshan Yatra — Production Supabase PostgreSQL Schema
-- Run this SQL inside Supabase SQL Editor when moving from Demo mode to Live production.

create extension if not exists "pgcrypto";

-- 1. Yatra Batches
create table if not exists public.yatra_batches (
  id text primary key,
  title text not null,
  start_date date not null,
  end_date date not null,
  total_price_inr integer not null,
  advance_per_person_inr integer not null default 1500,
  seat_limit integer not null default 60,
  status text not null default 'open' check (status in ('open', 'full', 'closed')),
  created_at timestamptz not null default now()
);

insert into public.yatra_batches (id, title, start_date, end_date, total_price_inr, advance_per_person_inr, seat_limit)
values ('feb-2027-magha-purnima', 'February 2027 Sacred Batch (Magha Purnima)', '2027-02-14', '2027-02-20', 11000, 1500, 60)
on conflict (id) do nothing;

-- 2. Bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text unique not null,
  batch_id text not null references public.yatra_batches(id),
  nationality_type text not null check (nationality_type in ('indian', 'foreigner')),
  primary_name text not null,
  phone text not null,
  email text not null,
  city text not null,
  country text not null default 'India',
  emergency_contact text,
  traveller_count integer not null check (traveller_count between 1 and 15),
  room_pref text not null check (room_pref in ('sharing', 'private_family')),
  total_amount_inr integer not null,
  advance_amount_inr integer not null,
  balance_amount_inr integer not null,
  payment_status text not null default 'pending_payment' check (payment_status in ('pending_payment', 'confirmed_demo', 'confirmed', 'cancelled')),
  payment_ref text,
  id_mode text not null check (id_mode in ('at_reporting', 'reference_provided', 'uploaded')),
  id_consent_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

-- 3. Individual Travellers
create table if not exists public.booking_travellers (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  full_name text not null,
  age integer not null check (age between 1 and 110),
  gender text not null check (gender in ('male', 'female', 'other')),
  id_type text,
  id_reference_masked text, -- Store ONLY masked/last-4 or passport number in private admin access
  visa_status text,
  id_file_path text, -- Private Supabase Storage path only (auto-delete 30 days after Yatra)
  special_need text
);

-- 4. Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: public CANNOT read bookings or IDs; only server service role / authenticated admin!
alter table public.yatra_batches enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_travellers enable row level security;
alter table public.inquiries enable row level security;

create policy "Public read open batches" on public.yatra_batches for select using (true);
create policy "Public insert bookings" on public.bookings for insert with check (true);
create policy "Public insert travellers" on public.booking_travellers for insert with check (true);
create policy "Public insert inquiries" on public.inquiries for insert with check (true);

-- Note: Create a PRIVATE bucket named 'pilgrim-ids' in Supabase Storage with public=false.
-- Never generate public URLs for ID documents; use short-lived signed URLs for authenticated admins only.
