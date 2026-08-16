-- =============================================================================
-- Nepal Treks Himalayan — Supabase schema
-- =============================================================================
-- Run this once in the Supabase SQL Editor (or via `supabase db push` /
-- migrations) on a fresh project, BEFORE running seed.sql.
--
-- Auth model: there is no public sign-up flow for the admin dashboard —
-- admin users are created directly in the Supabase Auth dashboard (see
-- SETUP_GUIDE.md). Because of that, every policy below treats ANY
-- authenticated Supabase session as an admin. If you later add non-admin
-- authenticated users (e.g. trekker accounts), tighten these policies with
-- a role check instead of a bare `authenticated` grant.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- destinations
-- -----------------------------------------------------------------------------
create table if not exists public.destinations (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  region        text not null,
  description   text not null,
  highlights    text[] not null default '{}',
  difficulty    text not null check (difficulty in ('Easy', 'Moderate', 'Challenging', 'Strenuous')),
  best_season   text not null,
  max_altitude  integer not null check (max_altitude >= 0),
  duration_days integer not null check (duration_days > 0),
  images        text[] not null default '{}',
  created_at    timestamptz not null default now()
);

create index if not exists destinations_region_idx on public.destinations (region);

-- -----------------------------------------------------------------------------
-- packages
-- -----------------------------------------------------------------------------
create table if not exists public.packages (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  destination_id uuid not null references public.destinations (id) on delete restrict,
  title          text not null,
  description    text not null,
  price          numeric(10, 2) not null check (price >= 0),
  duration_days  integer not null check (duration_days > 0),
  difficulty     text not null check (difficulty in ('Easy', 'Moderate', 'Challenging', 'Strenuous')),
  group_size     text not null,
  itinerary      jsonb not null default '[]',
  inclusions     text[] not null default '{}',
  exclusions     text[] not null default '{}',
  images         text[] not null default '{}',
  created_at     timestamptz not null default now()
);

create index if not exists packages_destination_id_idx on public.packages (destination_id);

-- -----------------------------------------------------------------------------
-- bookings
-- -----------------------------------------------------------------------------
create table if not exists public.bookings (
  id               uuid primary key default gen_random_uuid(),
  package_id       uuid not null references public.packages (id) on delete cascade,
  full_name        text not null,
  email            text not null,
  phone            text not null,
  travelers_count  integer not null check (travelers_count > 0),
  trek_date        date not null,
  message          text,
  status           text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at       timestamptz not null default now()
);

create index if not exists bookings_package_id_idx on public.bookings (package_id);
create index if not exists bookings_status_idx on public.bookings (status);

-- -----------------------------------------------------------------------------
-- messages (contact form submissions)
-- -----------------------------------------------------------------------------
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  subject    text not null,
  message    text not null,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_is_read_idx on public.messages (is_read);

-- -----------------------------------------------------------------------------
-- testimonials
-- -----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  photo_url  text,
  rating     integer not null check (rating between 1 and 5),
  content    text not null,
  trek_name  text not null,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- team_members
-- -----------------------------------------------------------------------------
create table if not exists public.team_members (
  id        uuid primary key default gen_random_uuid(),
  name      text not null,
  role      text not null,
  photo_url text,
  bio       text not null
);

-- =============================================================================
-- Row Level Security
-- =============================================================================

alter table public.destinations  enable row level security;
alter table public.packages      enable row level security;
alter table public.bookings      enable row level security;
alter table public.messages      enable row level security;
alter table public.testimonials  enable row level security;
alter table public.team_members  enable row level security;

-- Content tables: anyone can read, only signed-in admins can write.
create policy "Public can read destinations" on public.destinations
  for select using (true);
create policy "Admins can manage destinations" on public.destinations
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Public can read packages" on public.packages
  for select using (true);
create policy "Admins can manage packages" on public.packages
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Public can read testimonials" on public.testimonials
  for select using (true);
create policy "Admins can manage testimonials" on public.testimonials
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Public can read team members" on public.team_members
  for select using (true);
create policy "Admins can manage team members" on public.team_members
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Bookings & messages: anyone can submit (insert), only admins can read/manage.
create policy "Public can submit bookings" on public.bookings
  for insert with check (true);
create policy "Admins can manage bookings" on public.bookings
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Public can submit messages" on public.messages
  for insert with check (true);
create policy "Admins can manage messages" on public.messages
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- =============================================================================
-- Storage bucket for admin-uploaded images
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('destination-images', 'destination-images', true)
on conflict (id) do nothing;

create policy "Public can view destination images" on storage.objects
  for select using (bucket_id = 'destination-images');
create policy "Admins can upload destination images" on storage.objects
  for insert with check (bucket_id = 'destination-images' and auth.role() = 'authenticated');
create policy "Admins can update destination images" on storage.objects
  for update using (bucket_id = 'destination-images' and auth.role() = 'authenticated');
create policy "Admins can delete destination images" on storage.objects
  for delete using (bucket_id = 'destination-images' and auth.role() = 'authenticated');
