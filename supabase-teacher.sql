-- Leogrow teacher mode: classes, homework and what a teacher can see.
-- Paste this into Supabase → SQL Editor → New query → Run. It is safe to run again.
-- Then turn it on for your own account with supabase-teacher-me.sql.
--
-- Who can see what:
--   * only accounts in public.teachers can make classes (nobody can add themselves)
--   * a teacher sees a student only after the student joins with the class code, and only until they leave
--   * a teacher gets a short fixed list from class_view(): name chosen for the class, level, lessons and scores,
--     minutes per day, words and answers to practise. Never the e-mail, password, coins or anything else
--   * students never see each other
--   * the website can't read these tables directly, only through the functions below

create table if not exists public.teachers (
  user_id    uuid primary key references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.classes (
  id           uuid primary key default gen_random_uuid(),
  teacher_id   uuid not null references public.teachers(user_id) on delete cascade,
  name         text not null check (char_length(name) between 1 and 40),
  teacher_name text not null check (char_length(teacher_name) between 1 and 40),
  code         text not null unique,
  created_at   timestamptz not null default now()
);
create table if not exists public.class_students (
  class_id   uuid not null references public.classes(id) on delete cascade,
  user_id    uuid not null references auth.users on delete cascade,
  name       text not null check (char_length(name) between 1 and 30),
  consent_at timestamptz not null default now(),  -- when the student (or a parent) agreed to share results
  joined_at  timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists class_students_user on public.class_students (user_id);
create table if not exists public.homework (
  id         uuid primary key default gen_random_uuid(),
  class_id   uuid not null references public.classes(id) on delete cascade,
  lessons    text[] not null check (cardinality(lessons) between 1 and 20),
  note       text not null default '' check (char_length(note) <= 300),
  due        date,
  created_at timestamptz not null default now()
);
create index if not exists homework_class on public.homework (class_id);

-- students the teacher adds by name, before (or without) an account: ticked homework and a private note.
-- "code" is that student's own invite: joining with it connects their account to this name.
create table if not exists public.class_names (
  id         uuid primary key default gen_random_uuid(),
  class_id   uuid not null references public.classes(id) on delete cascade,
  name       text not null check (char_length(name) between 1 and 30),
  note       text not null default '' check (char_length(note) <= 2000),
  marks      jsonb not null default '{}'::jsonb,   -- {homework id: 1}
  code       text not null unique,
  user_id    uuid references auth.users on delete set null,
  created_at timestamptz not null default now()
);
-- lessons the teacher did together with the student {key: entry}; "auto" = row made for a student who has an account
alter table public.class_names add column if not exists log  jsonb not null default '{}'::jsonb;
alter table public.class_names add column if not exists auto boolean not null default false;
create index if not exists class_names_class on public.class_names (class_id);

-- word lists: the teacher's own words for a whole class or for one student. words = [[english, polish], ...]
-- student = class_names.id or the account of a student in that class; null = the whole class.
create table if not exists public.word_lists (
  id         uuid primary key default gen_random_uuid(),
  class_id   uuid not null references public.classes(id) on delete cascade,
  student    uuid,
  title      text not null check (char_length(title) between 1 and 60),
  track      text not null default 'kids' check (track in ('kids', 'adults')),
  words      jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists word_lists_class on public.word_lists (class_id);

alter table public.word_lists     enable row level security;
alter table public.class_names    enable row level security;
alter table public.teachers       enable row level security;
alter table public.classes        enable row level security;
alter table public.class_students enable row level security;
alter table public.homework       enable row level security;
revoke all on public.word_lists, public.class_names, public.teachers, public.classes, public.class_students, public.homework from anon, authenticated;

-- ---------- small helpers (not callable from the website) ----------
create or replace function public._cls_code() returns text
language plpgsql volatile set search_path = public as $$
declare abc text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; b bytea; c text; i int;
begin
  loop
    b := uuid_send(gen_random_uuid()); c := '';
    foreach i in array array[0,1,2,3,4,5] loop c := c || substr(abc, 1 + get_byte(b, i) % 31, 1); end loop;
    exit when not exists (select 1 from classes where code = c);
  end loop;
  return c;
end $$;
create or replace function public._cls_mine(p_class uuid) returns boolean
language sql stable set search_path = public as $$
  select exists (select 1 from classes c join teachers t on t.user_id = c.teacher_id where c.id = p_class and c.teacher_id = auth.uid());
$$;
create or replace function public._obj(j jsonb) returns jsonb
language sql immutable as $$ select case when jsonb_typeof(j) = 'object' then j else '{}'::jsonb end; $$;
create or replace function public._num(t text) returns numeric
language sql immutable as $$ select case when t ~ '^\d{1,15}(\.\d{1,6})?$' then t::numeric else 0 end; $$;
create or replace function public._hw_json(p_class uuid) returns jsonb
language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'lessons', lessons, 'note', note, 'due', due,
    'at', floor(extract(epoch from created_at) * 1000)) order by created_at desc), '[]'::jsonb)
  from homework where class_id = p_class;
$$;
-- the word lists of a class; for a student (p_user) only the ones for everybody and their own
create or replace function public._wl_json(p_class uuid, p_user uuid) returns jsonb
language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', w.id, 'title', w.title, 'track', w.track, 'words', w.words,
    'student', case when p_user is null then w.student end, 'at', floor(extract(epoch from w.created_at) * 1000)) order by w.created_at desc), '[]'::jsonb)
  from word_lists w
  where w.class_id = p_class and (p_user is null or w.student is null or w.student = p_user
    or exists (select 1 from class_names n where n.id = w.student and n.class_id = p_class and n.user_id = p_user));
$$;

-- ---------- for everyone who is logged in ----------
-- my classes: the ones I teach and the ones I joined (with their homework)
create or replace function public.my_school() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then return jsonb_build_object('ok', false, 'why', 'login'); end if;
  return jsonb_build_object('ok', true,
    'teacher', exists (select 1 from teachers where user_id = me),
    'classes', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'teacher', c.teacher_name, 'code', c.code,
        'students', (select count(*) from class_students s where s.class_id = c.id) + (select count(*) from class_names n where n.class_id = c.id and n.user_id is null), 'homework', _hw_json(c.id), 'lists', _wl_json(c.id, null)) order by c.created_at), '[]'::jsonb)
      from classes c join teachers t on t.user_id = c.teacher_id where c.teacher_id = me),
    'joined', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'teacher', c.teacher_name, 'me', s.name,
        'homework', _hw_json(c.id), 'lists', _wl_json(c.id, me)) order by s.joined_at), '[]'::jsonb)
      from class_students s join classes c on c.id = s.class_id where s.user_id = me));
end $$;

-- look at a class code before joining: only the class name and the teacher's name
create or replace function public.class_peek(p_code text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare c classes%rowtype; nm class_names%rowtype;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'why', 'login'); end if;
  select * into nm from class_names where code = upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g')) and user_id is null;
  select * into c from classes where id = nm.class_id or code = upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g'));
  if c.id is null then return jsonb_build_object('ok', false, 'why', 'nocode'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'teacher', c.teacher_name, 'me', nm.name,
    'already', nm.id is null and exists (select 1 from class_students where class_id = c.id and user_id = auth.uid()));
end $$;

create or replace function public.class_join(p_code text, p_name text, p_agree boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c classes%rowtype; nm class_names%rowtype; n text := left(btrim(coalesce(p_name, '')), 30);
begin
  if me is null then return jsonb_build_object('ok', false, 'why', 'login'); end if;
  if p_agree is not true then return jsonb_build_object('ok', false, 'why', 'agree'); end if;
  if n = '' then return jsonb_build_object('ok', false, 'why', 'name'); end if;
  select * into nm from class_names where code = upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g')) and user_id is null;
  select * into c from classes where id = nm.class_id or code = upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g'));
  if c.id is null then return jsonb_build_object('ok', false, 'why', 'nocode'); end if;
  if c.teacher_id = me then return jsonb_build_object('ok', false, 'why', 'own'); end if;
  if (select count(*) from class_students where class_id = c.id) >= 60
     or (select count(*) from class_students where user_id = me) >= 10 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
  insert into class_students (class_id, user_id, name) values (c.id, me, n)
    on conflict (class_id, user_id) do update set name = excluded.name;
  if nm.id is not null then update class_names set user_id = null where class_id = c.id and user_id = me; update class_names set user_id = me, name = n where id = nm.id; end if;
  return jsonb_build_object('ok', true, 'name', c.name);
end $$;

create or replace function public.class_leave(p_class uuid) returns void
language sql security definer set search_path = public as $$
  delete from class_students where class_id = p_class and user_id = auth.uid();
  delete from class_names where class_id = p_class and user_id = auth.uid() and auto;
  update class_names set user_id = null where class_id = p_class and user_id = auth.uid();
$$;

-- ---------- for teachers (every function checks that the class is theirs) ----------
create or replace function public.class_save(p_class uuid, p_name text, p_teacher text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); n text := left(btrim(coalesce(p_name, '')), 40); t text := left(btrim(coalesce(p_teacher, '')), 40); cid uuid;
begin
  if me is null or not exists (select 1 from teachers where user_id = me) then return jsonb_build_object('ok', false, 'why', 'notteacher'); end if;
  if n = '' or t = '' then return jsonb_build_object('ok', false, 'why', 'name'); end if;
  if p_class is null then
    if (select count(*) from classes where teacher_id = me) >= 30 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
    insert into classes (teacher_id, name, teacher_name, code) values (me, n, t, _cls_code()) returning id into cid;
  else
    update classes set name = n, teacher_name = t where id = p_class and teacher_id = me returning id into cid;
    if cid is null then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  end if;
  return jsonb_build_object('ok', true, 'id', cid);
end $$;

create or replace function public.class_new_code(p_class uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  update classes set code = _cls_code() where id = p_class;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_delete(p_class uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  delete from classes where id = p_class;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_remove_student(p_class uuid, p_student uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  delete from class_students where class_id = p_class and user_id = p_student;
  delete from class_names where class_id = p_class and user_id = p_student;
  return jsonb_build_object('ok', true);
end $$;

-- add students by name (one or many)
create or replace function public.names_add(p_class uuid, p_names text[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare x text; k int := 0;
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if (select count(*) from class_names where class_id = p_class) + coalesce(cardinality(p_names), 0) > 60 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
  foreach x in array coalesce(p_names, array[]::text[]) loop
    x := left(btrim(coalesce(x, '')), 30);
    if x <> '' then insert into class_names (class_id, name, code) values (p_class, x, _cls_code() || left(_cls_code(), 2)); k := k + 1; end if;
  end loop;
  if k = 0 then return jsonb_build_object('ok', false, 'why', 'name'); end if;
  return jsonb_build_object('ok', true, 'n', k);
end $$;
create or replace function public.name_save(p_id uuid, p_name text, p_note text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n text := left(btrim(coalesce(p_name, '')), 30);
begin
  if not exists (select 1 from class_names x where x.id = p_id and _cls_mine(x.class_id)) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if n = '' then return jsonb_build_object('ok', false, 'why', 'name'); end if;
  update class_names set name = n, note = left(coalesce(p_note, ''), 2000) where id = p_id;
  return jsonb_build_object('ok', true);
end $$;
create or replace function public.name_mark(p_id uuid, p_homework uuid, p_done boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from class_names x join homework h on h.class_id = x.class_id where x.id = p_id and h.id = p_homework and _cls_mine(x.class_id)) then
    return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  update class_names set marks = case when p_done then marks || jsonb_build_object(p_homework::text, 1) else marks - p_homework::text end where id = p_id;
  return jsonb_build_object('ok', true);
end $$;
-- save (or with an empty entry: take back) the result of a lesson done together
create or replace function public.lesson_save(p_class uuid, p_student uuid, p_key text, p_entry jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n uuid; e jsonb := nullif(p_entry, 'null'::jsonb);
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if coalesce(p_key, '') !~ '^[A-Za-z0-9_-]{1,40}$' or (e is not null and (jsonb_typeof(e) <> 'object' or length(e::text) > 6000)) then
    return jsonb_build_object('ok', false, 'why', 'bad'); end if;
  select id into n from class_names where class_id = p_class and (id = p_student or user_id = p_student) limit 1;
  if n is null then
    insert into class_names (class_id, name, code, user_id, auto)
      select p_class, s.name, _cls_code() || left(_cls_code(), 2), s.user_id, true from class_students s where s.class_id = p_class and s.user_id = p_student
      returning id into n;
  end if;
  if n is null then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  update class_names set log = case when e is null then log - p_key else
    (select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) from (
       select k, v from jsonb_each((log - p_key) || jsonb_build_object(p_key, e)) as x(k, v) order by _num(v->>'t') desc limit 300) q) end
  where id = n;
  return jsonb_build_object('ok', true);
end $$;
create or replace function public.name_delete(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from class_names x where x.id = p_id and _cls_mine(x.class_id)) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  delete from class_names where id = p_id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.homework_add(p_class uuid, p_lessons text[], p_note text, p_due date) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if coalesce(cardinality(p_lessons), 0) not between 1 and 20
     or exists (select 1 from unnest(p_lessons) x where x is null or x !~ '^[A-Za-z0-9_-]{1,40}$') then
    return jsonb_build_object('ok', false, 'why', 'lessons'); end if;
  if (select count(*) from homework where class_id = p_class) >= 300 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
  insert into homework (class_id, lessons, note, due) values (p_class, p_lessons, left(btrim(coalesce(p_note, '')), 300), p_due);
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.homework_delete(p_homework uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from homework h where h.id = p_homework and _cls_mine(h.class_id)) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  delete from homework where id = p_homework;
  return jsonb_build_object('ok', true);
end $$;

-- make a word list (p_id null) or change one
create or replace function public.word_list_save(p_id uuid, p_class uuid, p_student uuid, p_title text, p_track text, p_words jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare t text := left(btrim(coalesce(p_title, '')), 60); w jsonb; lid uuid;
begin
  if not _cls_mine(p_class) or (p_id is not null and not exists (select 1 from word_lists x where x.id = p_id and _cls_mine(x.class_id))) then
    return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if p_student is not null and not exists (select 1 from class_names where class_id = p_class and id = p_student)
     and not exists (select 1 from class_students where class_id = p_class and user_id = p_student) then
    return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  if t = '' then return jsonb_build_object('ok', false, 'why', 'name'); end if;
  if jsonb_typeof(p_words) is distinct from 'array' or length(p_words::text) > 20000 then return jsonb_build_object('ok', false, 'why', 'words'); end if;
  -- only pairs of short texts, without anything that could be read as HTML
  select jsonb_agg(jsonb_build_array(en, pl) order by i) into w from (
    select i, left(btrim(regexp_replace(x->>0, '[<>"`]', '', 'g')), 60) as en, left(btrim(regexp_replace(x->>1, '[<>"`]', '', 'g')), 80) as pl
    from jsonb_array_elements(p_words) with ordinality as a(x, i) where jsonb_typeof(x) = 'array') q
  where en <> '' and pl <> '';
  if coalesce(jsonb_array_length(w), 0) not between 4 and 30 then return jsonb_build_object('ok', false, 'why', 'words'); end if;
  if p_id is null then
    if (select count(*) from word_lists where class_id = p_class) >= 100 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
    insert into word_lists (class_id, student, title, track, words) values (p_class, p_student, t, case when p_track = 'adults' then 'adults' else 'kids' end, w) returning id into lid;
  else
    update word_lists set class_id = p_class, student = p_student, title = t, track = case when p_track = 'adults' then 'adults' else 'kids' end, words = w where id = p_id returning id into lid;
  end if;
  return jsonb_build_object('ok', true, 'id', lid);
end $$;
-- delete a word list, also from homework (homework with nothing else in it goes too)
create or replace function public.word_list_delete(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare k text := 'wl-' || p_id; c uuid;
begin
  select class_id into c from word_lists where id = p_id;
  if c is null or not _cls_mine(c) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  delete from homework where class_id = c and lessons <@ array[k];
  update homework set lessons = array_remove(lessons, k) where class_id = c and k = any(lessons);
  delete from word_lists where id = p_id;
  return jsonb_build_object('ok', true);
end $$;

-- the students of one class: the only place where a teacher reads learning data, and only the fields listed here
create or replace function public.class_view(p_class uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not _cls_mine(p_class) then return jsonb_build_object('ok', false, 'why', 'notyours'); end if;
  return jsonb_build_object('ok', true,
    'names', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'note', note, 'marks', marks, 'code', code, 'user', user_id,
                'log', (select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) from jsonb_each(log) as x(k, v) where _num(v->>'t') > extract(epoch from now() - interval '60 days') * 1000)) order by lower(name)), '[]'::jsonb)
              from class_names where class_id = p_class),
    'students', (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', s.user_id, 'name', s.name, 'joined', floor(extract(epoch from s.joined_at) * 1000),
      'seen', floor(extract(epoch from p.updated_at) * 1000),
      'track', left(c.d->'profile'->>'track', 12), 'level', left(c.d->'profile'->>'level', 4),
      -- finished lessons: {id: stars}
      'done', (select coalesce(jsonb_object_agg(left(k, 40), _num(v->>'stars')), '{}'::jsonb)
               from jsonb_each(_obj(c.d->'lessons')) as x(k, v) where v->>'done' = 'true'),
      -- the learning log of the last 60 days
      'log', (select coalesce(jsonb_agg(v order by t desc), '[]'::jsonb) from (
                select jsonb_build_object('l', left(v->>'l', 40), 'k', left(v->>'k', 1), 'd', left(v->>'d', 10), 't', _num(v->>'t'), 's', _num(v->>'s'),
                         'p', case when v->>'p' is null then null else _num(v->>'p') end, 'm', _num(v->>'m'), 'w', v->'w') as v, _num(v->>'t') as t
                from jsonb_each(_obj(c.d->'hist')) as x(k, v)
                where _num(v->>'t') > extract(epoch from now() - interval '60 days') * 1000 order by 2 desc limit 200) q),
      -- seconds of learning per day, last 31 days
      'days', (select coalesce(jsonb_object_agg(k, _num(v->>'s')), '{}'::jsonb) from jsonb_each(_obj(_obj(c.d->'hab')->'daily')) as x(k, v)
               where k ~ '^\d{4}-\d\d-\d\d$' and k >= to_char(now() - interval '31 days', 'YYYY-MM-DD')),
      -- words and answers they get wrong
      'words', (select coalesce(jsonb_agg(jsonb_build_array(k, n) order by n desc), '[]'::jsonb) from (
                 select left(k, 80) as k, _num(v->>'n') as n from jsonb_each(_obj(c.d->'review')) as x(k, v) order by 2 desc limit 60) q),
      'fix', (select coalesce(jsonb_agg(v order by n desc), '[]'::jsonb) from (
                 select jsonb_build_object('y', left(v->>'y', 3), 'q', left(v->>'q', 200), 'o', v->'o', 'c', _num(v->>'c'), 's', left(v->>'s', 200), 'ok', left(v->>'ok', 200)) as v,
                        _num(v->>'n') as n from jsonb_each(_obj(c.d->'rq')) as x(k, v) order by 2 desc limit 20) q)
      ) order by lower(s.name)), '[]'::jsonb)
    from class_students s
    left join progress p on p.user_id = s.user_id
    cross join lateral (select _obj(p.data->'C') as d) c
    where s.class_id = p_class));
end $$;

-- ---------- who may call what ----------
grant usage on schema public to authenticated;
revoke execute on function public._cls_code(), public._cls_mine(uuid), public._hw_json(uuid), public._wl_json(uuid, uuid), public._obj(jsonb), public._num(text) from public, anon, authenticated;
revoke execute on function public.my_school(), public.class_peek(text), public.class_join(text, text, boolean), public.class_leave(uuid),
  public.class_save(uuid, text, text), public.class_new_code(uuid), public.class_delete(uuid), public.class_remove_student(uuid, uuid),
  public.homework_add(uuid, text[], text, date), public.homework_delete(uuid), public.class_view(uuid),
  public.names_add(uuid, text[]), public.name_save(uuid, text, text), public.name_mark(uuid, uuid, boolean), public.name_delete(uuid),
  public.lesson_save(uuid, uuid, text, jsonb), public.word_list_save(uuid, uuid, uuid, text, text, jsonb), public.word_list_delete(uuid) from public, anon;
grant execute on function public.my_school(), public.class_peek(text), public.class_join(text, text, boolean), public.class_leave(uuid),
  public.class_save(uuid, text, text), public.class_new_code(uuid), public.class_delete(uuid), public.class_remove_student(uuid, uuid),
  public.homework_add(uuid, text[], text, date), public.homework_delete(uuid), public.class_view(uuid),
  public.names_add(uuid, text[]), public.name_save(uuid, text, text), public.name_mark(uuid, uuid, boolean), public.name_delete(uuid),
  public.lesson_save(uuid, uuid, text, jsonb), public.word_list_save(uuid, uuid, uuid, text, text, jsonb), public.word_list_delete(uuid) to authenticated;
notify pgrst, 'reload schema';
select '✅ Step 1 done. Now run step 2.' as result;
