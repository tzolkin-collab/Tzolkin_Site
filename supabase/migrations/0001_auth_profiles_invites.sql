-- Access is by invitation. The team adds an e-mail to `invites`; when that person signs in
-- with Google for the first time, the trigger turns the invitation into a profile with a role.
-- A Google account with no invitation gets no profile and the app sends it back to /login.

create type public.app_role as enum ('team', 'client');

create table public.invites (
  email       text primary key check (email = lower(email)),
  role        public.app_role not null,
  invited_by  uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  accepted_at timestamptz
);

create table public.profiles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  full_name  text,
  role       public.app_role not null,
  created_at timestamptz not null default now()
);

alter table public.invites  enable row level security;
alter table public.profiles enable row level security;

-- Used by policies. SECURITY DEFINER so it does not recurse through the profiles policy.
create function public.is_team() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.profiles where user_id = (select auth.uid()) and role = 'team');
$$;

revoke execute on function public.is_team() from public, anon;
grant  execute on function public.is_team() to authenticated;

create policy "own profile, or any profile for the team" on public.profiles
  for select to authenticated
  using (user_id = (select auth.uid()) or public.is_team());

create policy "team reads invites"  on public.invites for select to authenticated using (public.is_team());
create policy "team adds invites"   on public.invites for insert to authenticated with check (public.is_team());
create policy "team removes invites" on public.invites for delete to authenticated using (public.is_team());

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  invited public.invites%rowtype;
begin
  select * into invited from public.invites where email = lower(new.email);
  if not found then
    return new;
  end if;

  insert into public.profiles (user_id, email, full_name, role)
  values (new.id, lower(new.email), new.raw_user_meta_data ->> 'full_name', invited.role);

  update public.invites set accepted_at = now() where email = invited.email;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- For someone who signed in before being invited: the app calls this after each sign-in
-- when there is no profile yet. It only ever acts on the caller's own verified e-mail.
create function public.claim_invite() returns public.app_role
language plpgsql security definer set search_path = ''
as $$
declare
  me      auth.users%rowtype;
  invited public.invites%rowtype;
begin
  select * into me from auth.users where id = (select auth.uid());
  if not found or me.email_confirmed_at is null then
    return null;
  end if;

  select * into invited from public.invites where email = lower(me.email);
  if not found then
    return null;
  end if;

  insert into public.profiles (user_id, email, full_name, role)
  values (me.id, lower(me.email), me.raw_user_meta_data ->> 'full_name', invited.role)
  on conflict (user_id) do nothing;

  update public.invites set accepted_at = coalesce(accepted_at, now()) where email = invited.email;
  return (select role from public.profiles where user_id = me.id);
end;
$$;

revoke execute on function public.claim_invite() from public, anon;
grant  execute on function public.claim_invite() to authenticated;
