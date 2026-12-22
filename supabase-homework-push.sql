-- Leogrow homework messages: "homework for tomorrow" to students, "homework done" to the teacher.
-- Needs supabase-push.sql and supabase-teacher.sql first. Safe to run again.
-- Only the server (netlify/functions/homework-remind.mjs, service role) can use what is made here.

-- this device wants homework messages (the daily reminder has its own switch: "enabled")
alter table public.push_subs add column if not exists homework boolean not null default true;

-- what already went out, so nobody gets the same message twice
create table if not exists public.homework_sent (
  homework_id uuid not null references public.homework(id) on delete cascade,
  user_id     uuid not null references auth.users on delete cascade,   -- the student
  kind        text not null check (kind in ('due', 'done')),
  sent_at     timestamptz not null default now(),
  primary key (homework_id, user_id, kind)
);
create index if not exists homework_sent_user on public.homework_sent (user_id);
alter table public.homework_sent enable row level security;
revoke all on public.homework_sent from anon, authenticated;
grant all on public.homework_sent to service_role;

-- Homework somebody may need a message about, one row per student with an account:
--   due  = not finished, deadline within the next days (the server picks "tomorrow" in the student's own time zone)
--   done = finished in the last 36 hours, the teacher not told yet
-- A lesson counts as done like in the app (tcHwLesson in teacher.js): in the learning log after the homework was set,
-- alone or together with the teacher. Homework the teacher ticked by hand, or did together with the student, needs no message.
create or replace function public.homework_push_list()
returns table (kind text, homework_id uuid, user_id uuid, teacher_id uuid, student text, class_id uuid, class_name text, due date, created_at timestamptz, total int, done int)
language sql stable security definer set search_path = public as $$
  with pairs as (
    select h.id, h.lessons, h.due, h.created_at, floor(extract(epoch from h.created_at) * 1000) - 300000 as since,
           s.user_id, s.name as student, c.id as class_id, c.name as class_name, c.teacher_id, p.updated_at, p.data
    from homework h
    join classes c on c.id = h.class_id
    join class_students s on s.class_id = h.class_id
    left join progress p on p.user_id = s.user_id
    where h.created_at > now() - interval '60 days'
      and ((h.due between current_date and current_date + 2) or p.updated_at > now() - interval '36 hours')
      and not exists (select 1 from class_names n where n.class_id = h.class_id and n.user_id = s.user_id and n.marks ? h.id::text)
  ), counted as (
    select q.*, r.total, r.done, r.own, r.at
    from pairs q cross join lateral (
      select count(*)::int as total, count(least(a.t, b.t))::int as done, count(a.t)::int as own, max(least(a.t, b.t)) as at
      from (select distinct unnest(q.lessons) as id) l
      left join lateral (select min(_num(v->>'t')) as t from jsonb_each(_obj(_obj(q.data->'C')->'hist')) as x(k, v)
                         where v->>'l' = l.id and _num(v->>'t') >= q.since) a on true
      left join lateral (select min(_num(v->>'t')) as t from class_names n cross join lateral jsonb_each(_obj(n.log)) as x(k, v)
                         where n.class_id = q.class_id and n.user_id = q.user_id and v->>'l' = l.id and _num(v->>'t') >= q.since) b on true
    ) r
  )
  select k.kind, c.id, c.user_id, c.teacher_id, c.student, c.class_id, c.class_name, c.due, c.created_at, c.total, c.done
  from counted c
  cross join lateral (select case when c.done < c.total then 'due' else 'done' end as kind) k
  where (k.kind = 'due' and c.due between current_date and current_date + 2
      or k.kind = 'done' and c.own > 0 and c.at > extract(epoch from now() - interval '36 hours') * 1000)
    and not exists (select 1 from homework_sent t where t.homework_id = c.id and t.user_id = c.user_id and t.kind = k.kind);
$$;
revoke execute on function public.homework_push_list() from public, anon, authenticated;
grant execute on function public.homework_push_list() to service_role;
notify pgrst, 'reload schema';
