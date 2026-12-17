-- CropCare AI - Phase 1 Initial Schema
-- Creates profiles, scans, chat_sessions, chat_messages, indexes, RLS policies,
-- and the private crop-scans storage bucket with per-user access policies.

create extension if not exists "pgcrypto";

-- ============================================================================
-- Helper functions & triggers
-- ============================================================================

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ============================================================================
-- 1. Profiles
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'ur')),
  province text,
  district text,
  primary_crops text[] not null default '{}',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_profiles_preferred_language
  on public.profiles (preferred_language);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  initial_lang text;
begin
  initial_lang := coalesce(new.raw_user_meta_data ->> 'preferred_language', 'en');
  if initial_lang not in ('en', 'ur') then
    initial_lang := 'en';
  end if;

  insert into public.profiles (id, full_name, preferred_language)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''),
    initial_lang
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- ============================================================================
-- 2. Scans
-- ============================================================================

create table if not exists public.scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  crop_name text,
  crop_hint text,
  image_path text not null,
  language text not null default 'en' check (language in ('en', 'ur')),
  farmer_notes text,
  disease_name text,
  severity text check (severity in ('healthy', 'mild', 'moderate', 'severe', 'unknown')),
  confidence numeric(5, 4) check (confidence >= 0 and confidence <= 1),
  is_plant_image boolean not null default true,
  diagnosis_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_scans_user_created_at
  on public.scans (user_id, created_at desc);

create index if not exists idx_scans_user_crop_name
  on public.scans (user_id, crop_name);

create index if not exists idx_scans_user_severity
  on public.scans (user_id, severity);

drop trigger if exists trg_scans_updated_at on public.scans;
create trigger trg_scans_updated_at
  before update on public.scans
  for each row
  execute function public.handle_updated_at();

alter table public.scans enable row level security;

drop policy if exists "scans_select_own" on public.scans;
create policy "scans_select_own"
  on public.scans
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "scans_insert_own" on public.scans;
create policy "scans_insert_own"
  on public.scans
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "scans_update_own" on public.scans;
create policy "scans_update_own"
  on public.scans
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "scans_delete_own" on public.scans;
create policy "scans_delete_own"
  on public.scans
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 3. Chat Sessions
-- ============================================================================

create table if not exists public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  scan_id uuid references public.scans(id) on delete set null,
  title text not null default 'New Consultation',
  language text not null default 'en' check (language in ('en', 'ur')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_chat_sessions_user_updated_at
  on public.chat_sessions (user_id, updated_at desc);

create index if not exists idx_chat_sessions_scan_id
  on public.chat_sessions (scan_id)
  where scan_id is not null;

drop trigger if exists trg_chat_sessions_updated_at on public.chat_sessions;
create trigger trg_chat_sessions_updated_at
  before update on public.chat_sessions
  for each row
  execute function public.handle_updated_at();

alter table public.chat_sessions enable row level security;

drop policy if exists "chat_sessions_select_own" on public.chat_sessions;
create policy "chat_sessions_select_own"
  on public.chat_sessions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "chat_sessions_insert_own" on public.chat_sessions;
create policy "chat_sessions_insert_own"
  on public.chat_sessions
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      scan_id is null
      or exists (
        select 1
        from public.scans s
        where s.id = scan_id
          and s.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "chat_sessions_update_own" on public.chat_sessions;
create policy "chat_sessions_update_own"
  on public.chat_sessions
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      scan_id is null
      or exists (
        select 1
        from public.scans s
        where s.id = scan_id
          and s.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "chat_sessions_delete_own" on public.chat_sessions;
create policy "chat_sessions_delete_own"
  on public.chat_sessions
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 4. Chat Messages
-- ============================================================================

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_chat_messages_session_created_at
  on public.chat_messages (session_id, created_at asc);

create index if not exists idx_chat_messages_user_id
  on public.chat_messages (user_id);

alter table public.chat_messages enable row level security;

drop policy if exists "chat_messages_select_own" on public.chat_messages;
create policy "chat_messages_select_own"
  on public.chat_messages
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chat_sessions cs
      where cs.id = session_id
        and cs.user_id = (select auth.uid())
    )
  );

drop policy if exists "chat_messages_insert_own" on public.chat_messages;
create policy "chat_messages_insert_own"
  on public.chat_messages
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chat_sessions cs
      where cs.id = session_id
        and cs.user_id = (select auth.uid())
    )
  );

drop policy if exists "chat_messages_delete_own" on public.chat_messages;
create policy "chat_messages_delete_own"
  on public.chat_messages
  for delete
  to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.chat_sessions cs
      where cs.id = session_id
        and cs.user_id = (select auth.uid())
    )
  );

-- ============================================================================
-- 5. Private Storage Bucket: crop-scans
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'crop-scans',
  'crop-scans',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "crop_scans_select_own" on storage.objects;
create policy "crop_scans_select_own"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'crop-scans'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "crop_scans_insert_own" on storage.objects;
create policy "crop_scans_insert_own"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'crop-scans'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "crop_scans_update_own" on storage.objects;
create policy "crop_scans_update_own"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'crop-scans'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'crop-scans'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "crop_scans_delete_own" on storage.objects;
create policy "crop_scans_delete_own"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'crop-scans'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- ============================================================================
-- 6. Authenticated Role Table Privileges (enforced alongside RLS)
-- ============================================================================

grant usage on schema public to authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.scans to authenticated;
grant select, insert, update, delete on table public.chat_sessions to authenticated;
grant select, insert, delete on table public.chat_messages to authenticated;
