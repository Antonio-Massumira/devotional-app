-- 02_rls_policies.sql
-- Habilita RLS e cria policies para leitura pública e administração autenticada

alter table public.devotionals enable row level security;
alter table public.profiles enable row level security;

create or replace function public.is_admin_user()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_admin = true
  );
$$;

-- PROFILES

drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read"
on public.profiles
for select
to authenticated
using (id = auth.uid());

drop policy if exists "profiles_admin_manage" on public.profiles;
create policy "profiles_admin_manage"
on public.profiles
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

-- DEVOTIONALS

drop policy if exists "devotionals_public_read" on public.devotionals;
create policy "devotionals_public_read"
on public.devotionals
for select
to anon, authenticated
using (published = true or public.is_admin_user());

drop policy if exists "devotionals_admin_insert" on public.devotionals;
create policy "devotionals_admin_insert"
on public.devotionals
for insert
to authenticated
with check (public.is_admin_user());

drop policy if exists "devotionals_admin_update" on public.devotionals;
create policy "devotionals_admin_update"
on public.devotionals
for update
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

drop policy if exists "devotionals_admin_delete" on public.devotionals;
create policy "devotionals_admin_delete"
on public.devotionals
for delete
to authenticated
using (public.is_admin_user());
