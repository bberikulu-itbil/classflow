-- 105: a grade for every student of a held lesson (cf_sessions row), taken from the lesson's points, with a teacher override.
-- Run after 104 (the scale: cf_scale_grade(session, points) -> 1..grade_max or null when the lesson has no scale for this teacher).
-- Points of a student = sum of cf_scores.points in the session; lesson maximum = sum of cf_tasks.points.
-- The scale grade is NOT stored: it is computed on read, so changing the scale updates every lesson that was not overridden.
-- A row here exists only when the teacher changed something: manual_grade replaces the scale grade, note says why.
-- Who and when are set by the server, not the client. Only the session's teacher (or a deputy, as cf_teaches) reads and writes.
create table if not exists public.cf_lesson_grades (
  session_id uuid not null references public.cf_sessions(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  manual_grade smallint not null check (manual_grade between 1 and 100), -- the real cap is the scale's grade_max, checked in cf_set_lesson_grade
  note text not null default '' check (char_length(note) <= 200),
  changed_by uuid references public.profiles(id) on delete set null,
  changed_at timestamptz not null default now(),
  primary key (session_id, student_id)
);
create index if not exists cf_lesson_grades_student_idx on public.cf_lesson_grades (student_id);
alter table public.cf_lesson_grades enable row level security;
drop policy if exists cf_lesson_grades_read on public.cf_lesson_grades;
create policy cf_lesson_grades_read on public.cf_lesson_grades for select to authenticated using (cf_teaches(session_id));
-- no insert/update/delete policy: writes go through cf_set_lesson_grade only
revoke all on public.cf_lesson_grades from public, anon, authenticated; -- Supabase default privileges grant everything to authenticated
grant select on public.cf_lesson_grades to authenticated;

-- One row per student: the class roster (active students) plus anyone who joined the session from elsewhere.
-- attended = joined the session; an absent student gets no scale grade (the teacher sets one by hand if needed).
-- grade_max = the top grade of the caller's scale for this lesson (10 when there is no scale).
create or replace function public.cf_lesson_grade_max(p_session uuid) returns int
language sql stable security invoker set search_path = public as $$
  select coalesce((select g.grade_max from cf_sessions s, lateral cf_lesson_scale(s.lesson_id) g where s.id = p_session), 10)
$$;
revoke all on function public.cf_lesson_grade_max(uuid) from public, anon;
grant execute on function public.cf_lesson_grade_max(uuid) to authenticated;

drop function if exists public.cf_lesson_grade_sheet(uuid); -- the row shape may change between versions of this file
create or replace function public.cf_lesson_grade_sheet(p_session uuid)
returns table (student_id uuid, full_name text, attended boolean, points numeric, max_points numeric,
               auto_grade int, manual_grade int, grade int, grade_max int, note text, changed_at timestamptz)
language sql stable security invoker set search_path = public as $$
  with s as (select id, class_id from cf_sessions where id = p_session and cf_teaches(id)),
  mx as (select coalesce(sum(t.points), 0)::numeric as m from cf_tasks t where t.session_id = p_session),
  roster as (
    select distinct on (r.id) r.id, r.full_name from (
      select pa.student_id as id, pa.full_name, 0 as pri from cf_participants pa join s on pa.session_id = s.id
      union all
      select p.id, p.full_name, 1 from profiles p join s on p.class_id = s.class_id
        where p.role = 'student' and p.removed_at is null
    ) r order by r.id, r.pri desc -- prefer the profile's current name
  ),
  pts as (select sc.student_id, sum(sc.points)::numeric as p from cf_scores sc where sc.session_id = p_session group by sc.student_id),
  rw as (
    select r.id, r.full_name, (pa.student_id is not null) as came, coalesce(pts.p, 0) as p, mx.m,
           g.manual_grade, g.note, g.changed_at
    from roster r cross join mx
    left join cf_participants pa on pa.session_id = p_session and pa.student_id = r.id
    left join pts on pts.student_id = r.id
    left join cf_lesson_grades g on g.session_id = p_session and g.student_id = r.id
  )
  select x.id, x.full_name, x.came, x.p, x.m, x.auto, x.manual_grade, coalesce(x.manual_grade::int, x.auto), cf_lesson_grade_max(p_session), x.note, x.changed_at
  from (select rw.*, case when came then cf_scale_grade(p_session, p) end as auto from rw) x
  order by x.full_name
$$;
revoke all on function public.cf_lesson_grade_sheet(uuid) from public, anon;
grant execute on function public.cf_lesson_grade_sheet(uuid) to authenticated;

-- Set (p_grade 1..grade_max) or clear (p_grade null = back to the scale grade) one student's grade for one lesson.
create or replace function public.cf_set_lesson_grade(p_session uuid, p_student uuid, p_grade int, p_note text default '')
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not cf_teaches(p_session) then
    raise exception 'Бұл сабақтың бағасын өзгертуге рұқсат жоқ' using errcode = '42501';
  end if;
  if p_grade is null then
    delete from cf_lesson_grades where session_id = p_session and student_id = p_student;
    return;
  end if;
  if p_grade not between 1 and cf_lesson_grade_max(p_session) then
    raise exception 'Баға 1-ден %-ге дейін болуы керек', cf_lesson_grade_max(p_session) using errcode = '22023';
  end if;
  -- the student must belong to the lesson: joined it or is in its class
  if not exists (select 1 from cf_participants where session_id = p_session and student_id = p_student)
     and not exists (select 1 from profiles p join cf_sessions s on s.id = p_session
                     where p.id = p_student and p.role = 'student' and p.class_id = s.class_id) then
    raise exception 'Оқушы бұл сабаққа жатпайды' using errcode = '22023';
  end if;
  insert into cf_lesson_grades as g (session_id, student_id, manual_grade, note, changed_by, changed_at)
  values (p_session, p_student, p_grade, left(coalesce(trim(p_note), ''), 200), auth.uid(), now())
  on conflict (session_id, student_id) do update
    set manual_grade = excluded.manual_grade, note = excluded.note, changed_by = excluded.changed_by, changed_at = excluded.changed_at;
end $$;
revoke all on function public.cf_set_lesson_grade(uuid, uuid, int, text) from public, anon;
grant execute on function public.cf_set_lesson_grade(uuid, uuid, int, text) to authenticated;
