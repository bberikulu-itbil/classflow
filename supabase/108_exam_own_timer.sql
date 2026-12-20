-- Migration 108: timer mode «each student from their own start». cf_exams.per_student_mins set: the opening stays open
-- until the teacher closes it (or its closes_at), and each student gets per_student_mins from their first 'start' event.
-- cf_exam_deadline(e) is the student's own deadline; the exam page gets it as closes_at, and cf_exam_submit refuses after it.
alter table cf_exams add column if not exists per_student_mins int check (per_student_mins between 1 and 1440);

create or replace function cf_exam_deadline(e cf_exams) returns timestamptz
language sql stable security definer set search_path to 'public' as $$
  select case when e.per_student_mins is null then e.closes_at
    else least(coalesce(e.closes_at, 'infinity'),
      coalesce((select min(f.at) from cf_exam_focus f where f.exam_id = e.id and f.student_id = auth.uid() and f.kind = 'start'), now())
        + make_interval(mins => e.per_student_mins)) end $$;

do $m$
declare f text; fn text;
begin
  foreach fn in array array['public.cf_exam_get(uuid)', 'public.cf_exam_event(uuid, text, integer, text)', 'public.cf_exam_state(uuid)'] loop
    select pg_get_functiondef(fn::regprocedure) into f;
    if position('cf_exam_deadline' in f) > 0 then continue; end if;
    if position($s$'closes_at', e.closes_at$s$ in f) = 0 then raise exception '%: closes_at not found', fn; end if;
    execute replace(f, $s$'closes_at', e.closes_at$s$, $s$'closes_at', cf_exam_deadline(e)$s$);
  end loop;

  select pg_get_functiondef('public.cf_exam_submit(uuid, jsonb)'::regprocedure) into f;
  if position('cf_exam_deadline' in f) = 0 then
    if position($s$if e.id is null then raise exception 'Емтихан жабық'; end if;$s$ in f) = 0 then raise exception 'cf_exam_submit: check not found'; end if;
    execute replace(f, $s$if e.id is null then raise exception 'Емтихан жабық'; end if;$s$,
      $s$if e.id is null then raise exception 'Емтихан жабық'; end if;
  if cf_exam_deadline(e) < now() - interval '30 seconds' then raise exception 'Уақыт бітті'; end if;$s$);
  end if;
end $m$;

drop function if exists cf_exam_open(uuid, uuid, int, boolean, boolean, uuid[], int, int, boolean);
create or replace function cf_exam_open(p_lesson uuid, p_class uuid, p_minutes int default 45, p_hide boolean default false, p_shuffle boolean default false,
  p_students uuid[] default null, p_lock_after int default null, p_lock_secs int default null, p_block_paste boolean default false,
  p_own_timer boolean default false) returns cf_exams
language plpgsql security definer set search_path = public as $$
declare e cf_exams; own boolean := coalesce(p_own_timer, false) and coalesce(p_minutes, 0) > 0;
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if not exists (select 1 from cf_curr_lessons cl join cf_lessons l on l.id = cl.lesson_id where cl.lesson_id = p_lesson and cl.exam and l.school_id = my_school()) then
    raise exception 'Алдымен дәрісті емтихан деп белгілеңіз'; end if;
  if p_students is not null and cardinality(p_students) = 0 then raise exception 'Оқушы таңдалмады'; end if;
  if p_students is not null and exists (select 1 from unnest(p_students) s where not exists (select 1 from profiles p where p.id = s and p.school_id = my_school())) then
    raise exception 'Оқушы табылмады'; end if;
  insert into cf_exams(school_id, lesson_id, class_id, opened_by, closes_at, hide_score, shuffle, student_ids, lock_after, lock_secs, block_paste, per_student_mins)
    values (my_school(), p_lesson, p_class, auth.uid(), case when not own and coalesce(p_minutes, 0) > 0 then now() + make_interval(mins => least(p_minutes, 1440)) end,
            coalesce(p_hide, false), coalesce(p_shuffle, false), p_students, p_lock_after, p_lock_secs, coalesce(p_block_paste, false),
            case when own then least(p_minutes, 1440) end)
    returning * into e;
  return e;
end $$;

revoke all on function cf_exam_open(uuid, uuid, int, boolean, boolean, uuid[], int, int, boolean, boolean), cf_exam_deadline(cf_exams) from public, anon;
grant execute on function cf_exam_open(uuid, uuid, int, boolean, boolean, uuid[], int, int, boolean, boolean), cf_exam_deadline(cf_exams) to authenticated;

-- «+5 мин» in this mode gives every student of the opening 5 more minutes
create or replace function cf_exam_extend(p_exam uuid, p_minutes int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if p_minutes not between 1 and 120 then raise exception 'Минут саны қате'; end if;
  update cf_exams set closes_at = case when closes_at > now() then closes_at + make_interval(mins => p_minutes) else closes_at end,
                      per_student_mins = least(per_student_mins + p_minutes, 1440)
    where id = p_exam and school_id = my_school() and (closes_at is null or closes_at > now());
end $$;
