-- Mobility plans: one row per planned exchange, owned by the signed-in student.
-- The courses, settings and manual overrides live in `data` (jsonb) so the browser can
-- edit a plan offline in guest mode and sync it as one document.

create table public.plans (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  home_institution text not null default '' check (char_length(home_institution) <= 200),
  host_institution text not null default '' check (char_length(host_institution) <= 200),
  term text not null default '' check (char_length(term) <= 60),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 400000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index plans_owner_id_idx on public.plans (owner_id);

create function public.touch_updated_at() returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger plans_touch_updated_at
  before update on public.plans
  for each row execute function public.touch_updated_at();

alter table public.plans enable row level security;

create policy "plans_select_own" on public.plans for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy "plans_insert_own" on public.plans for insert to authenticated
  with check ((select auth.uid()) = owner_id);
create policy "plans_update_own" on public.plans for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "plans_delete_own" on public.plans for delete to authenticated
  using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on public.plans to authenticated;
