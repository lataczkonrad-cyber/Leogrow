-- Leogrow: turn teacher mode ON for one account.
-- Run supabase-teacher.sql first. Then put the e-mail you log in to Leogrow with between the quotes, and press Run.
with me as (select id, email from auth.users where lower(email) = lower(btrim('PUT-YOUR-EMAIL-HERE'))),
     ins as (insert into public.teachers (user_id) select id from me on conflict do nothing)
select coalesce((select '✅ Teacher mode is on for ' || email from me), '❌ No Leogrow account has this e-mail. Check it and press Run again.') as result;

-- To turn it OFF again (this also deletes that teacher's classes and homework):
-- delete from public.teachers where user_id = (select id from auth.users where lower(email) = lower('PUT-YOUR-EMAIL-HERE'));
