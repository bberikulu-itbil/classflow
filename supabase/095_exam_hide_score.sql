-- Migration 095: the teacher can hide exam scores from students (per opening), and show them later.
-- While cf_exams.hide_score is on, the student sees only «тапсырылды»: cf_exam_submit returns {hidden: true},
-- cf_student_courses gives {hidden: true} instead of the points, and the student cannot read the row of cf_exam_results.
alter table cf_exams add column if not exists hide_score boolean not null default false;

drop function if exists cf_exam_open(uuid, uuid, int);
create or replace function cf_exam_open(p_lesson uuid, p_class uuid, p_minutes int default 45, p_hide boolean default false) returns cf_exams
language plpgsql security definer set search_path = public as $$
declare e cf_exams;
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if not exists (select 1 from cf_curr_lessons cl join cf_lessons l on l.id = cl.lesson_id where cl.lesson_id = p_lesson and cl.exam and l.school_id = my_school()) then
    raise exception 'Алдымен дәрісті емтихан деп белгілеңіз'; end if;
  insert into cf_exams(school_id, lesson_id, class_id, opened_by, closes_at, hide_score)
    values (my_school(), p_lesson, p_class, auth.uid(), case when coalesce(p_minutes, 0) > 0 then now() + make_interval(mins => least(p_minutes, 1440)) end, coalesce(p_hide, false))
    returning * into e;
  return e;
end $$;

create or replace function cf_exam_set_hidden(p_exam uuid, p_hide boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  update cf_exams set hide_score = coalesce(p_hide, false) where id = p_exam and school_id = my_school();
end $$;

-- cf_exam_submit and cf_student_courses are patched in place (their bodies came through several migrations):
-- only the returned score changes; the check that the text was found keeps a changed body from being patched blindly.
do $m$
declare f text;
begin
  select pg_get_functiondef('public.cf_exam_submit(uuid, jsonb)'::regprocedure) into f;
  if position('hide_score' in f) = 0 then
    if position($s$return jsonb_build_object('points', got, 'max', mx);$s$ in f) = 0 then raise exception 'cf_exam_submit: return not found'; end if;
    execute replace(f, $s$return jsonb_build_object('points', got, 'max', mx);$s$,
      $s$return case when e.hide_score then jsonb_build_object('hidden', true) else jsonb_build_object('points', got, 'max', mx) end;$s$);
  end if;

  select pg_get_functiondef('public.cf_student_courses()'::regprocedure) into f;
  if position('hide_score' in f) = 0 then
    if position($s$(select jsonb_build_object('points', r.points, 'max', r.max_points, 'at', r.submitted_at)
                from cf_exam_results r where$s$ in f) = 0 then raise exception 'cf_student_courses: result not found'; end if;
    execute replace(f, $s$(select jsonb_build_object('points', r.points, 'max', r.max_points, 'at', r.submitted_at)
                from cf_exam_results r where$s$,
      $s$(select case when x.hide_score then jsonb_build_object('hidden', true, 'at', r.submitted_at) else jsonb_build_object('points', r.points, 'max', r.max_points, 'at', r.submitted_at) end
                from cf_exam_results r join cf_exams x on x.id = r.exam_id where$s$);
  end if;
end $m$;

-- Students cannot read cf_exams (staff-only policy), so the check runs as definer.
create or replace function cf_exam_hidden(p_exam uuid) returns boolean
language sql stable security definer set search_path = public as $$ select coalesce((select hide_score from cf_exams where id = p_exam), false) $$;
drop policy if exists cf_exam_results_read on cf_exam_results;
create policy cf_exam_results_read on cf_exam_results for select using (
  (student_id = (select auth.uid()) and not cf_exam_hidden(exam_id))
  or (is_staff() and school_id = my_school()));

revoke all on function cf_exam_open(uuid, uuid, int, boolean), cf_exam_set_hidden(uuid, boolean) from public, anon;
grant execute on function cf_exam_open(uuid, uuid, int, boolean), cf_exam_set_hidden(uuid, boolean) to authenticated;
