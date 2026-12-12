-- Coordinator review links and decisions.
--
-- A student shares a plan with a coordinator through a link that carries a random token.
-- Only the token's SHA-256 hash is stored. Coordinators do not need an account: they read
-- the plan and record decisions through two functions that check the token. The functions
-- that bypass RLS live in the `private` schema, which the Data API does not serve, and
-- return only the shared plan. The student reads the decisions through normal RLS.

create table public.share_links (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.plans(id) on delete cascade,
  owner_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  label text not null default '' check (char_length(label) <= 120),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

create index share_links_owner_id_idx on public.share_links (owner_id);
create index share_links_plan_id_idx on public.share_links (plan_id);

alter table public.share_links enable row level security;

create policy "share_links_select_own" on public.share_links for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy "share_links_insert_own" on public.share_links for insert to authenticated
  with check (
    (select auth.uid()) = owner_id
    and exists (select 1 from public.plans p where p.id = plan_id and p.owner_id = (select auth.uid()))
  );
create policy "share_links_update_own" on public.share_links for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "share_links_delete_own" on public.share_links for delete to authenticated
  using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on public.share_links to authenticated;

create table public.reviews (
  id bigint generated always as identity primary key,
  plan_id uuid not null references public.plans(id) on delete cascade,
  share_link_id uuid not null references public.share_links(id) on delete cascade,
  mapping_key text not null check (char_length(mapping_key) between 1 and 400),
  decision text not null check (decision in ('approved', 'changes_requested', 'comment')),
  note text not null default '' check (char_length(note) <= 2000),
  reviewer_name text not null default '' check (char_length(reviewer_name) <= 120),
  created_at timestamptz not null default now()
);

create index reviews_plan_id_idx on public.reviews (plan_id, created_at desc);
create index reviews_share_link_id_idx on public.reviews (share_link_id);

alter table public.reviews enable row level security;

-- The plan's owner reads every decision on their plan. Nobody writes through the Data API:
-- decisions arrive only through public.submit_review below.
create policy "reviews_select_plan_owner" on public.reviews for select to authenticated
  using (exists (select 1 from public.plans p where p.id = plan_id and p.owner_id = (select auth.uid())));

grant select on public.reviews to authenticated;

-- ── Token-checked access for coordinators ─────────────────────────────

create schema private;

create function private.link_for_token(p_token text) returns public.share_links
language sql
stable
security definer
set search_path = ''
as $$
  select l.*
  from public.share_links l
  where l.token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
    and l.revoked_at is null
    and char_length(p_token) between 32 and 128;
$$;

create function private.shared_plan(p_token text) returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_link public.share_links;
  v_plan public.plans;
begin
  v_link := private.link_for_token(p_token);
  if v_link.id is null then
    return null;
  end if;
  select * into v_plan from public.plans where id = v_link.plan_id;
  return jsonb_build_object(
    'title', v_plan.title,
    'home_institution', v_plan.home_institution,
    'host_institution', v_plan.host_institution,
    'term', v_plan.term,
    'data', v_plan.data,
    'updated_at', v_plan.updated_at,
    'label', v_link.label,
    'reviews', coalesce((
      select jsonb_agg(jsonb_build_object(
        'mapping_key', r.mapping_key, 'decision', r.decision, 'note', r.note,
        'reviewer_name', r.reviewer_name, 'created_at', r.created_at
      ) order by r.created_at)
      from public.reviews r where r.share_link_id = v_link.id
    ), '[]'::jsonb)
  );
end;
$$;

create function private.add_review(p_token text, p_mapping_key text, p_decision text, p_note text, p_reviewer_name text)
returns bigint
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_link public.share_links;
  v_id bigint;
begin
  v_link := private.link_for_token(p_token);
  if v_link.id is null then
    raise exception 'This review link is not valid or was revoked.' using errcode = '42501';
  end if;
  if (select count(*) from public.reviews where share_link_id = v_link.id) >= 500 then
    raise exception 'This review link has reached its limit of 500 decisions.' using errcode = '54000';
  end if;
  insert into public.reviews (plan_id, share_link_id, mapping_key, decision, note, reviewer_name)
  values (v_link.plan_id, v_link.id, p_mapping_key, p_decision, coalesce(p_note, ''), coalesce(p_reviewer_name, ''))
  returning id into v_id;
  return v_id;
end;
$$;

revoke all on function private.link_for_token(text) from public;
revoke all on function private.shared_plan(text) from public;
revoke all on function private.add_review(text, text, text, text, text) from public;

grant usage on schema private to anon, authenticated;
grant execute on function private.shared_plan(text) to anon, authenticated;
grant execute on function private.add_review(text, text, text, text, text) to anon, authenticated;

-- The Data API serves `public` only, so these thin wrappers are what /rest/rpc exposes.
create function public.get_shared_plan(p_token text) returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$ select private.shared_plan(p_token) $$;

create function public.submit_review(p_token text, p_mapping_key text, p_decision text, p_note text default '', p_reviewer_name text default '')
returns bigint
language sql
volatile
security invoker
set search_path = ''
as $$ select private.add_review(p_token, p_mapping_key, p_decision, p_note, p_reviewer_name) $$;

revoke all on function public.get_shared_plan(text) from public;
revoke all on function public.submit_review(text, text, text, text, text) from public;
grant execute on function public.get_shared_plan(text) to anon, authenticated;
grant execute on function public.submit_review(text, text, text, text, text) to anon, authenticated;
