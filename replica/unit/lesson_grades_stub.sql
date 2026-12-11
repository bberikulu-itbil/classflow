-- minimal stand-in for the Lyceum Life schema (only what 105 touches)
do $$ begin create role authenticated nologin; exception when duplicate_object then null; end $$; do $$ begin create role anon nologin; exception when duplicate_object then null; end $$;
create schema auth;
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to authenticated, anon; grant execute on function auth.uid() to authenticated, anon;
create table schools (id uuid primary key);
create table classes (id uuid primary key, school_id uuid references schools(id), name text);
create table profiles (id uuid primary key, school_id uuid, full_name text, role text, class_id uuid references classes(id), removed_at timestamptz, deputy_kind text);
create function my_school() returns uuid language sql stable security definer set search_path=public as $$ select school_id from profiles where id = auth.uid() $$;
create function is_staff() returns boolean language sql stable security definer set search_path=public as $$ select coalesce((select role <> 'student' from profiles where id = auth.uid()), false) $$;
create function is_deputy() returns boolean language sql stable security definer set search_path=public as $$ select coalesce((select deputy_kind is not null from profiles where id = auth.uid()), false) $$;
create table cf_lessons (id uuid primary key, school_id uuid, owner_id uuid);
alter table cf_lessons enable row level security; create policy r on cf_lessons for select using (school_id = my_school());
create table cf_sessions (id uuid primary key, lesson_id uuid references cf_lessons(id), school_id uuid, teacher_id uuid references profiles(id), class_id uuid references classes(id) on delete set null, mode text default 'class', status text default 'ended', started_at timestamptz default now());
create table cf_tasks (id uuid primary key default gen_random_uuid(), session_id uuid references cf_sessions(id), points int default 1);
create table cf_participants (session_id uuid references cf_sessions(id), student_id uuid references profiles(id), full_name text, att text default 'present', primary key (session_id, student_id));
create table cf_scores (id bigserial primary key, session_id uuid references cf_sessions(id), student_id uuid references profiles(id), points int);
create function cf_teaches(p_session uuid) returns boolean language sql stable security definer set search_path=public as $$
  select exists (select 1 from cf_sessions s where s.id = p_session and s.school_id = my_school() and (s.teacher_id = auth.uid() or is_deputy())) $$;
create function cf_in(p_session uuid) returns boolean language sql stable security definer set search_path=public as $$
  select exists (select 1 from cf_participants p where p.session_id = p_session and p.student_id = auth.uid()) $$;
alter table profiles enable row level security; create policy r on profiles for select using (school_id = my_school());
alter table cf_sessions enable row level security; create policy r on cf_sessions for select using (cf_teaches(id) or cf_in(id));
alter table cf_tasks enable row level security; create policy r on cf_tasks for select using (cf_teaches(session_id) or cf_in(session_id));
alter table cf_participants enable row level security; create policy r on cf_participants for select using (cf_teaches(session_id) or cf_in(session_id));
alter table cf_scores enable row level security; create policy r on cf_scores for select using (cf_teaches(session_id) or cf_in(session_id));
grant select on all tables in schema public to authenticated;

