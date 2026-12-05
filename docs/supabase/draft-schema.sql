-- DRAFT ONLY. Not applied to any database.
-- Proposed public-facing schema for the DAIDAITO platform (Prompt 2 to review).
-- Portal-only tables (students, guardians, enrolments, households, applications,
-- attendance) are deliberately omitted here and must never receive anon policies.

create type content_status as enum ('draft', 'in_review', 'published', 'archived');
create type programme_status as enum ('active', 'designed', 'emerging', 'planned');
create type relationship_type as enum (
  'in_kind_donor', 'learning_environment_support', 'regulator',
  'programme_placement', 'prospective', 'funder', 'implementing_partner'
);
create type enquiry_type as enum (
  'general', 'partnership', 'volunteer', 'academy', 'technical_assistance', 'in_kind'
);
create type staff_role as enum (
  'editor', 'publisher', 'programme_officer', 'meal_officer', 'admin'
);

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  role staff_role not null default 'editor',
  created_at timestamptz not null default now()
);

create or replace function public.has_role(roles staff_role[])
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = any(roles));
$$;

create table organisation_settings (
  id int primary key default 1 check (id = 1),
  legal_name text not null,
  cac_it_number text not null,
  registered_on date not null,
  address text not null,
  email text not null,
  phone text not null,
  motto text not null,
  updated_at timestamptz not null default now()
);

create table programmes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  area text not null,
  status programme_status not null,
  summary text not null,
  body_md text,
  sort_order int not null default 0,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table institutional_relationships (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  relationship_type relationship_type not null,
  relationship_label text not null,
  description text not null,
  evidence_note text,
  website_url text,
  logo_path text,
  documented_on date,
  needs_confirmation boolean not null default false,
  is_public boolean not null default false,
  sort_order int not null default 0
);

create table news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  body_md text not null,
  cover_path text,
  published_at timestamptz,
  status content_status not null default 'draft',
  author_id uuid references profiles(id),
  updated_at timestamptz not null default now()
);

create table events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  body_md text,
  status content_status not null default 'draft'
);

create table publications (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null, -- profile, annual_report, programme_brief, concept_note, research, newsletter
  summary text,
  file_path text not null, -- Storage bucket: public-docs
  file_size_kb int,
  published_on date,
  status content_status not null default 'draft'
);

create table impact_updates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  period text,
  body_md text not null,
  evidence_note text,
  verified_by uuid references profiles(id),
  status content_status not null default 'draft'
);

create table media_assets (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  alt text not null,
  consent_reference text, -- required before is_public can be true
  is_public boolean not null default false,
  constraint consent_before_public check (not is_public or consent_reference is not null)
);

create table enquiries (
  id uuid primary key default gen_random_uuid(),
  type enquiry_type not null,
  full_name text not null,
  email text not null,
  phone text,
  organisation text,
  subject text,
  message text not null,
  consent_at timestamptz not null,
  source_page text,
  ip_hash text,
  status text not null default 'new' check (status in ('new','in_progress','closed','spam')),
  created_at timestamptz not null default now()
);

create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  consent_at timestamptz not null,
  confirm_token uuid not null default gen_random_uuid(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz
);

-- Row Level Security
alter table organisation_settings enable row level security;
alter table programmes enable row level security;
alter table institutional_relationships enable row level security;
alter table news_posts enable row level security;
alter table events enable row level security;
alter table publications enable row level security;
alter table impact_updates enable row level security;
alter table media_assets enable row level security;
alter table enquiries enable row level security;
alter table newsletter_subscribers enable row level security;
alter table profiles enable row level security;

create policy "public read settings" on organisation_settings for select using (true);
create policy "public read programmes" on programmes for select using (is_public);
create policy "public read relationships" on institutional_relationships for select using (is_public);
create policy "public read news" on news_posts for select using (status = 'published');
create policy "public read events" on events for select using (status = 'published');
create policy "public read publications" on publications for select using (status = 'published');
create policy "public read impact" on impact_updates for select using (status = 'published');
create policy "public read media" on media_assets for select using (is_public);

-- Staff policies (examples; Prompt 2 to complete)
create policy "editors manage news" on news_posts for all
  using (has_role(array['editor','publisher','admin']::staff_role[]))
  with check (has_role(array['editor','publisher','admin']::staff_role[]));
create policy "staff read enquiries" on enquiries for select
  using (has_role(array['admin','programme_officer','meal_officer']::staff_role[]));
create policy "admins update enquiries" on enquiries for update
  using (has_role(array['admin']::staff_role[]));
-- No anon insert policy on enquiries or newsletter_subscribers:
-- inserts arrive only through the Netlify Function using the service role key.
