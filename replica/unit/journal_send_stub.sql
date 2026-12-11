-- Local check of supabase/106_journal_send.sql on plain Postgres 16: psql -f journal_send_stub.sql, then 007_gradebook.sql, 106 twice, then journal_send_cases.sql. cf_lesson_grade_sheet() here is a stub of the lesson grades function (105).
create schema auth; create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
do $$ begin if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon; create role authenticated; end if; end $$;
create table schools(id uuid primary key);
create table classes(id uuid primary key, school_id uuid references schools(id), name text);
create table profiles(id uuid primary key, school_id uuid references schools(id), role text, class_id uuid, removed_at timestamptz, full_name text);
create function my_school() returns uuid language sql stable security definer as $$ select school_id from profiles where id = auth.uid() $$;
create function is_staff() returns boolean language sql stable security definer as $$ select exists(select 1 from profiles where id = auth.uid() and role in ('teacher','admin')) $$;
create table cf_lessons(id uuid primary key, title text);
create table cf_sessions(id uuid primary key, teacher_id uuid, class_id uuid, lesson_id uuid, title text, status text, started_at timestamptz, ended_at timestamptz);
-- stand-in for the grades feature (105): a table behind a stub of its cf_lesson_grade_sheet()
create table cf_lesson_grade_final(session_id uuid, student_id uuid, grade numeric, updated_at timestamptz default now(), primary key(session_id, student_id));
create function cf_lesson_grade_max(p_session uuid) returns int language sql stable as $$ select 10 $$;
create function cf_lesson_grade_sheet(p_session uuid) returns table(student_id uuid, grade int, grade_max int) language sql stable as $$
  select f.student_id, round(f.grade)::int, 10 from cf_lesson_grade_final f where f.session_id = p_session $$;
grant usage on schema public, auth to authenticated, anon;
grant select on profiles, schools, classes, cf_lessons, cf_sessions, cf_lesson_grade_final to authenticated;
insert into schools values ('00000000-0000-0000-0000-0000000000a1'),('00000000-0000-0000-0000-0000000000a2');
insert into classes values ('00000000-0000-0000-0000-0000000000c1','00000000-0000-0000-0000-0000000000a1','7B'),('00000000-0000-0000-0000-0000000000c2','00000000-0000-0000-0000-0000000000a1','8B');
insert into profiles values
 ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-0000000000a1','teacher',null,null,'T1'),
 ('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-0000000000a1','teacher',null,null,'T2'),
 ('00000000-0000-0000-0000-000000000011','00000000-0000-0000-0000-0000000000a1','student','00000000-0000-0000-0000-0000000000c1',null,'S1'),
 ('00000000-0000-0000-0000-000000000012','00000000-0000-0000-0000-0000000000a1','student','00000000-0000-0000-0000-0000000000c1',null,'S2'),
 ('00000000-0000-0000-0000-000000000013','00000000-0000-0000-0000-0000000000a1','student','00000000-0000-0000-0000-0000000000c1',null,'S3 absent'),
 ('00000000-0000-0000-0000-000000000014','00000000-0000-0000-0000-0000000000a1','student','00000000-0000-0000-0000-0000000000c2',null,'S4 other class'),
 ('00000000-0000-0000-0000-000000000015','00000000-0000-0000-0000-0000000000a1','student','00000000-0000-0000-0000-0000000000c1',now(),'S5 removed');
insert into cf_lessons values ('00000000-0000-0000-0000-0000000000e1','3.5 Шартты пішімдеу');
insert into cf_sessions values
 ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-0000000000c1','00000000-0000-0000-0000-0000000000e1','x','ended','2026-12-10 20:30+00',null),
 ('00000000-0000-0000-0000-0000000000f2','00000000-0000-0000-0000-000000000001',null,null,'no class','ended','2026-12-10 05:00+00',null),
 ('00000000-0000-0000-0000-0000000000f3','00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-0000000000c1',null,'T2 lesson','ended','2026-12-10 05:00+00',null);
insert into cf_lesson_grade_final(session_id, student_id, grade) values
 ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000011',9),
 ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000012',6),
 ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000014',8),
 ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000015',7);
