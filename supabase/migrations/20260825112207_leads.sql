-- Bhogaapuram.com public enquiries and listing/advertising leads.
-- Public submissions go through a validated Server Action using service role;
-- browsers never receive the service key and have no direct table access.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 320),
  phone text not null default '' check (char_length(phone) <= 40),
  city text not null default '' check (char_length(city) <= 120),
  enquiry_type text not null
    check (enquiry_type in ('property', 'hotel', 'advertising', 'news-tip', 'general')),
  message text not null check (char_length(message) between 10 and 5000),
  source text not null default '/contact' check (char_length(source) <= 240),
  user_agent text check (user_agent is null or char_length(user_agent) <= 500),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

create index if not exists leads_type_created_at_idx
  on public.leads (enquiry_type, created_at desc);

create index if not exists leads_unread_created_at_idx
  on public.leads (is_read, created_at desc);

alter table public.leads enable row level security;

-- No anon/authenticated INSERT policy: public form writes are validated,
-- honeypot-checked and rate-limited in the Server Action before service-role insert.
drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
  on public.leads for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
  on public.leads for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete leads" on public.leads;
create policy "Admins can delete leads"
  on public.leads for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

comment on table public.leads is
  'Contact, property, hotel, advertising and news-tip enquiries submitted on Bhogaapuram.com.';
