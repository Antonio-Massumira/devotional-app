-- 03_admin_setup.sql
-- Script para promover usuário existente a administrador

create or replace function public.promote_user_to_admin(user_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target_user_id uuid;
begin
  select id
  into target_user_id
  from auth.users
  where email = user_email;

  if target_user_id is null then
    raise exception 'Usuário com e-mail % não encontrado em auth.users', user_email;
  end if;

  update public.profiles
  set is_admin = true,
      updated_at = timezone('utc', now())
  where id = target_user_id;

  if not found then
    insert into public.profiles (id, email, is_admin)
    values (target_user_id, user_email, true)
    on conflict (id) do update
      set is_admin = true,
          email = excluded.email,
          updated_at = timezone('utc', now());
  end if;
end;
$$;

comment on function public.promote_user_to_admin(text)
is 'Promove um usuário do Supabase Auth para admin em public.profiles.';
