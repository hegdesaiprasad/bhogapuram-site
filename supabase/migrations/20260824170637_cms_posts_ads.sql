-- Bhogaapuram.com CMS: posts + commercial ads + storage
-- Run in Supabase SQL Editor (or via CLI) after creating the project.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Posts
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  meta_title text,
  description text not null default '',
  excerpt text not null default '',
  category text not null default 'Business',
  tags text[] not null default '{}',
  keywords text[] not null default '{}',
  date_published timestamptz not null default now(),
  date_modified timestamptz,
  reading_minutes int not null default 5,
  featured boolean not null default false,
  quick_answer text not null default '',
  key_takeaways text[] not null default '{}',
  faqs jsonb not null default '[]'::jsonb,
  toc jsonb not null default '[]'::jsonb,
  sources jsonb not null default '[]'::jsonb,
  related_slugs text[] not null default '{}',
  tone text not null default 'azure',
  cover_image_url text,
  -- Structured body: [{id,type,text|url|alt|caption|level}]
  body_blocks jsonb not null default '[]'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_status_published_idx
  on public.posts (status, date_published desc);

create index if not exists posts_slug_idx on public.posts (slug);

-- ---------------------------------------------------------------------------
-- Homepage commercial / ad slots
-- ---------------------------------------------------------------------------
create table if not exists public.ad_slots (
  id uuid primary key default gen_random_uuid(),
  slot_key text not null unique,
  label text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.ads (
  id uuid primary key default gen_random_uuid(),
  slot_key text not null references public.ad_slots (slot_key) on delete cascade,
  title text not null,
  body text not null default '',
  image_url text,
  video_url text,
  youtube_url text,
  cta_label text not null default 'Learn more',
  cta_href text not null default '#',
  sponsor_name text not null default '',
  starts_at timestamptz,
  ends_at timestamptz,
  active boolean not null default true,
  priority int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists ads_slot_active_idx
  on public.ads (slot_key, active, priority desc);

insert into public.ad_slots (slot_key, label, description) values
  (
    'home_after_overview',
    'Home — after overview',
    'Full-width commercial band below the homepage overview strip.'
  ),
  (
    'home_before_guides',
    'Home — before guides',
    'Sponsored placement above the featured blog / property write-ups.'
  ),
  (
    'home_cta',
    'Home — near CTA',
    'Optional paid placement near the bottom call-to-action.'
  )
on conflict (slot_key) do nothing;

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

drop trigger if exists ads_set_updated_at on public.ads;
create trigger ads_set_updated_at
  before update on public.ads
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.posts enable row level security;
alter table public.ad_slots enable row level security;
alter table public.ads enable row level security;

-- Public read: published posts only
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts for select
  to anon, authenticated
  using (status = 'published');

-- Authenticated admins (role in app_metadata) full access to posts
drop policy if exists "Admins manage posts" on public.posts;
create policy "Admins manage posts"
  on public.posts for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read ad slots" on public.ad_slots;
create policy "Public can read ad slots"
  on public.ad_slots for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage ad slots" on public.ad_slots;
create policy "Admins manage ad slots"
  on public.ad_slots for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read active ads" on public.ads;
create policy "Public can read active ads"
  on public.ads for select
  to anon, authenticated
  using (
    active = true
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at >= now())
  );

drop policy if exists "Admins manage ads" on public.ads;
create policy "Admins manage ads"
  on public.ads for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- Storage buckets for media uploads
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('post-media', 'post-media', true),
  ('ad-media', 'ad-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read post media" on storage.objects;
create policy "Public read post media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'post-media');

drop policy if exists "Admins write post media" on storage.objects;
create policy "Admins write post media"
  on storage.objects for all
  to authenticated
  using (
    bucket_id = 'post-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'post-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Public read ad media" on storage.objects;
create policy "Public read ad media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'ad-media');

drop policy if exists "Admins write ad media" on storage.objects;
create policy "Admins write ad media"
  on storage.objects for all
  to authenticated
  using (
    bucket_id = 'ad-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'ad-media'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );
