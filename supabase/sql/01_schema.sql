-- 01_schema.sql
-- Criação de estrutura principal e gatilhos

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  is_admin boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.devotionals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  verse text not null,
  reflection text not null,
  prayer text not null,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_devotionals_published on public.devotionals (published);
create index if not exists idx_devotionals_published_at on public.devotionals (published_at desc);
create index if not exists idx_devotionals_created_at on public.devotionals (created_at desc);
create index if not exists idx_profiles_is_admin on public.profiles (is_admin) where is_admin = true;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.sync_published_at()
returns trigger
language plpgsql
as $$
begin
  if new.published = true and old.published = false then
    new.published_at = timezone('utc', now());
  elsif new.published = false then
    new.published_at = null;
  end if;

  return new;
end;
$$;

create or replace function public.create_profile_for_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update
    set email = excluded.email,
        updated_at = timezone('utc', now());

  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

drop trigger if exists trg_devotionals_updated_at on public.devotionals;
create trigger trg_devotionals_updated_at
before update on public.devotionals
for each row
execute function public.set_updated_at();

drop trigger if exists trg_devotionals_published_at on public.devotionals;
create trigger trg_devotionals_published_at
before update on public.devotionals
for each row
execute function public.sync_published_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.create_profile_for_user();
