-- KHM Client Management: initial schema
-- Safe to keep in source control: contains no project URL, API key, or password.
-- Run this in the Supabase SQL Editor after creating the project.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  company text check (company is null or char_length(company) <= 160),
  service text not null check (service in (
    'النمو الرقمي',
    'أتمتة الأعمال',
    'البرمجيات والمواقع',
    'الإعلام الرقمي',
    'خدمات متعددة'
  )),
  message text not null check (char_length(trim(message)) between 5 and 5000),
  requirements text check (requirements is null or char_length(requirements) <= 5000),
  timeline text check (timeline is null or char_length(timeline) <= 100),
  status text not null default 'new'
    check (status in ('new','reviewing','quoted','approved','in_progress','completed','cancelled')),
  internal_notes text,
  updated_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.admin_users enable row level security;
alter table public.leads enable row level security;

drop policy if exists "admins can read own admin record" on public.admin_users;
create policy "admins can read own admin record"
on public.admin_users for select
to authenticated
using (user_id = auth.uid());

drop policy if exists "public can submit a lead" on public.leads;
create policy "public can submit a lead"
on public.leads for insert
to anon, authenticated
with check (
  char_length(trim(name)) between 2 and 120
  and char_length(trim(email)) between 5 and 254
  and char_length(trim(message)) between 5 and 5000
);

drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads"
on public.leads for select
to authenticated
using (exists (
  select 1 from public.admin_users
  where admin_users.user_id = auth.uid()
));

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads"
on public.leads for update
to authenticated
using (exists (
  select 1 from public.admin_users
  where admin_users.user_id = auth.uid()
))
with check (exists (
  select 1 from public.admin_users
  where admin_users.user_id = auth.uid()
));

drop policy if exists "admins can delete leads" on public.leads;
create policy "admins can delete leads"
on public.leads for delete
to authenticated
using (exists (
  select 1 from public.admin_users
  where admin_users.user_id = auth.uid()
));

-- After creating your own Supabase Auth user, grant admin access by running:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'YOUR_LOGIN_EMAIL';
--
-- Do not expose a service_role key in the website. Use only the publishable/anon
-- key in the browser; Row Level Security above restricts public users to inserts.
