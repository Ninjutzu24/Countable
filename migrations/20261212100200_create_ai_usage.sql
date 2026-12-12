-- A daily allowance for the AI features, so a public URL cannot run up the Bedrock bill.
-- The app's server route calls consume_ai_credit with the user's own JWT before it calls
-- Bedrock: the insert proves the caller is signed in, and the count enforces the limit.

create table public.ai_usage (
  id bigint generated always as identity primary key,
  owner_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  kind text not null check (kind in ('extract', 'justify')),
  created_at timestamptz not null default now()
);

create index ai_usage_owner_created_idx on public.ai_usage (owner_id, created_at desc);

alter table public.ai_usage enable row level security;

create policy "ai_usage_select_own" on public.ai_usage for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy "ai_usage_insert_own" on public.ai_usage for insert to authenticated
  with check ((select auth.uid()) = owner_id);

grant select, insert on public.ai_usage to authenticated;

create function public.consume_ai_credit(p_kind text) returns integer
language plpgsql
volatile
security invoker
set search_path = ''
as $$
declare
  v_daily_limit constant integer := 60;
  v_used integer;
begin
  if (select auth.uid()) is null then
    raise exception 'Sign in to use the AI features.' using errcode = '42501';
  end if;
  select count(*) into v_used
  from public.ai_usage
  where owner_id = (select auth.uid()) and created_at > now() - interval '1 day';
  if v_used >= v_daily_limit then
    raise exception 'You have used today''s AI allowance (% requests). It resets within 24 hours.', v_daily_limit
      using errcode = 'P0001';
  end if;
  insert into public.ai_usage (kind) values (p_kind);
  return v_daily_limit - v_used - 1;
end;
$$;

revoke all on function public.consume_ai_credit(text) from public;
grant execute on function public.consume_ai_credit(text) to authenticated;
