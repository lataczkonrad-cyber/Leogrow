-- Leogrow accounts tracker (leogrow.pl/tracker): lets the OWNER read a list of all accounts and their progress.
-- Paste this into Supabase → SQL Editor → New query → Run. It is safe to run again.
--
-- Who can see what:
--   * only accounts in public.owners get anything. Nobody can add themselves: the website can't read or write that table
--   * being a teacher is not enough
--   * both functions only read. Never returned: passwords, push addresses, payment ids, teacher notes
--   * progress is written by the learner's own browser, so every value is checked or cut to a length here
create table if not exists public.owners (
  user_id    uuid primary key references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.owners enable row level security;
revoke all on public.owners from anon, authenticated;

-- ---------- small helpers (not callable from the website) ----------
create or replace function public._own_ok() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.owners where user_id = auth.uid());
$$;
create or replace function public._own_ms(t timestamptz) returns bigint
language sql immutable set search_path = '' as $$ select floor(extract(epoch from t) * 1000)::bigint; $$;
create or replace function public._own_o(j jsonb) returns jsonb
language sql immutable set search_path = '' as $$ select case when jsonb_typeof(j) = 'object' then j else '{}'::jsonb end; $$;
create or replace function public._own_n(t text) returns numeric
language sql immutable set search_path = '' as $$ select case when t ~ '^\d{1,15}(\.\d{1,6})?$' then t::numeric else 0 end; $$;
-- days practised, 'YYYY-MM-DD' only
create or replace function public._own_days(j jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(d order by d), '[]'::jsonb) from (
    select distinct d from jsonb_array_elements_text(case when jsonb_typeof(j) = 'array' then j else '[]'::jsonb end) as x(d)
    where d ~ '^\d{4}-\d\d-\d\d$' order by d desc limit 1000) q;
$$;
-- seconds of learning per day
create or replace function public._own_secs(j jsonb, p_back int) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, least(public._own_n(public._own_o(v)->>'s'), 86400)), '{}'::jsonb)
  from jsonb_each(public._own_o(j)) as x(k, v)
  where k ~ '^\d{4}-\d\d-\d\d$' and k >= to_char(now() - make_interval(days => p_back), 'YYYY-MM-DD');
$$;
-- what both functions say about one account
create or replace function public._own_row(p_user uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'id', u.id, 'email', u.email, 'name', left(coalesce(p.display_name, ''), 60),
    'joined', public._own_ms(u.created_at), 'login', public._own_ms(u.last_sign_in_at), 'synced', public._own_ms(p.updated_at),
    'google', coalesce(u.raw_app_meta_data->'providers' ? 'google', false),
    'tester', coalesce(u.raw_app_meta_data->>'tester' = 'true', false),
    'premium', public._own_ms(greatest(m.sub_until, m.paid_until)),
    'track', left(public._own_o(c.d->'profile')->>'track', 12), 'level', left(public._own_o(c.d->'profile')->>'level', 4),
    'points', public._own_n(public._own_o(p.data)->>'score'),
    'done', (select count(*) from jsonb_each(public._own_o(c.d->'lessons')) as x(k, v) where public._own_o(v)->>'done' = 'true'),
    'days', public._own_days(c.d->'days'), 'frozen', public._own_days(c.h->'frozen'),
    'secs', public._own_secs(c.h->'daily', 31),
    'classes', (select coalesce(jsonb_agg(k.name order by k.name), '[]'::jsonb) from public.class_students s join public.classes k on k.id = s.class_id where s.user_id = u.id))
  from auth.users u
  left join public.progress p on p.user_id = u.id
  left join public.premium m on m.user_id = u.id
  cross join lateral (select public._own_o(public._own_o(p.data)->'C') as d, public._own_o(public._own_o(public._own_o(p.data)->'C')->'hab') as h) c
  where u.id = p_user;
$$;

-- ---------- the two functions the tracker calls ----------
create or replace function public.owner_accounts() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public._own_ok() then return jsonb_build_object('ok', false, 'why', 'notowner'); end if;
  return jsonb_build_object('ok', true, 'accounts',
    (select coalesce(jsonb_agg(public._own_row(u.id) order by u.created_at desc), '[]'::jsonb) from auth.users u));
end $$;

create or replace function public.owner_account(p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare c jsonb;
begin
  if not public._own_ok() then return jsonb_build_object('ok', false, 'why', 'notowner'); end if;
  if not exists (select 1 from auth.users where id = p_user) then return jsonb_build_object('ok', false, 'why', 'gone'); end if;
  select public._own_o(public._own_o(p.data)->'C') into c from public.progress p where p.user_id = p_user;
  c := public._own_o(c);
  return jsonb_build_object('ok', true, 'account', public._own_row(p_user) || jsonb_build_object(
    -- placement test results: {track: level}
    'placed', (select coalesce(jsonb_object_agg(left(k, 12), left(v #>> '{}', 6)), '{}'::jsonb) from jsonb_each(public._own_o(c->'placed')) as x(k, v)),
    -- finished lessons: {id: stars}
    'lessons', (select coalesce(jsonb_object_agg(left(k, 60), public._own_n(public._own_o(v)->>'stars')), '{}'::jsonb)
                from jsonb_each(public._own_o(c->'lessons')) as x(k, v) where public._own_o(v)->>'done' = 'true'),
    -- newest lessons first (the app keeps 180 days)
    'log', (select coalesce(jsonb_agg(j order by t desc), '[]'::jsonb) from (
              select jsonb_build_object('l', left(e->>'l', 60), 'k', left(e->>'k', 1), 't', public._own_n(e->>'t'), 's', public._own_n(e->>'s'),
                       'p', case when e->>'p' is null then null else public._own_n(e->>'p') end, 'm', public._own_n(e->>'m')) as j, public._own_n(e->>'t') as t
              from jsonb_each(public._own_o(c->'hist')) as x(k, v) cross join lateral (select public._own_o(v) as e) y
              order by 2 desc limit 200) q),
    -- words they get wrong most often: [word, times]
    'words', (select coalesce(jsonb_agg(jsonb_build_array(k, n) order by n desc, k), '[]'::jsonb) from (
                select left(k, 80) as k, public._own_n(public._own_o(v)->>'n') as n from jsonb_each(public._own_o(c->'review')) as x(k, v) order by 2 desc, 1 limit 40) q)));
end $$;

revoke execute on function public._own_ok(), public._own_ms(timestamptz), public._own_o(jsonb), public._own_n(text), public._own_days(jsonb),
  public._own_secs(jsonb, int), public._own_row(uuid), public.owner_accounts(), public.owner_account(uuid) from public, anon, authenticated;
grant execute on function public.owner_accounts(), public.owner_account(uuid) to authenticated;
notify pgrst, 'reload schema';

-- ---------- choose the owner (run once, with the e-mail you log in with) ----------
-- insert into public.owners (user_id) select id from auth.users where lower(email) = lower('PUT-YOUR-EMAIL-HERE') on conflict do nothing;
