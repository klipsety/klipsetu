-- Run this entire file in Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'Other',
  asset_path text not null,
  thumbnail_url text,
  is_free boolean not null default true,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.resources enable row level security;

create or replace function public.is_klipsetu_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and is_admin = true); $$;

drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_klipsetu_admin());

drop policy if exists "public read published resources" on public.resources;
create policy "public read published resources" on public.resources for select to anon, authenticated
using (is_published = true);

drop policy if exists "admin read all resources" on public.resources;
create policy "admin read all resources" on public.resources for select to authenticated
using (public.is_klipsetu_admin());

drop policy if exists "admin insert resources" on public.resources;
create policy "admin insert resources" on public.resources for insert to authenticated
with check (public.is_klipsetu_admin());

drop policy if exists "admin update resources" on public.resources;
create policy "admin update resources" on public.resources for update to authenticated
using (public.is_klipsetu_admin()) with check (public.is_klipsetu_admin());

drop policy if exists "admin delete resources" on public.resources;
create policy "admin delete resources" on public.resources for delete to authenticated
using (public.is_klipsetu_admin());

insert into storage.buckets (id, name, public) values ('creator-assets','creator-assets',false)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('creator-thumbnails','creator-thumbnails',true)
on conflict (id) do nothing;

drop policy if exists "admin upload creator assets" on storage.objects;
create policy "admin upload creator assets" on storage.objects for insert to authenticated
with check (bucket_id in ('creator-assets','creator-thumbnails') and public.is_klipsetu_admin());

drop policy if exists "admin read creator assets" on storage.objects;
create policy "admin read creator assets" on storage.objects for select to authenticated
using (bucket_id = 'creator-assets' and public.is_klipsetu_admin());

drop policy if exists "admin delete creator assets" on storage.objects;
create policy "admin delete creator assets" on storage.objects for delete to authenticated
using (bucket_id in ('creator-assets','creator-thumbnails') and public.is_klipsetu_admin());

-- IMPORTANT: after creating your first user in Supabase Auth, run:
-- update public.profiles set is_admin = true where email = 'YOUR-LOGIN-EMAIL';
-- If no profile row exists yet, create it using the SQL below, replacing email:
-- insert into public.profiles (id,email,is_admin)
-- select id,email,true from auth.users where email='YOUR-LOGIN-EMAIL'
-- on conflict (id) do update set is_admin=true;
