-- Migration 096: «Сұрақтардың орнын ауыстыру» — the teacher turns on shuffling the question order when opening an exam.
-- cf_exams.shuffle is chosen in cf_exam_open and handed to the exam page by cf_exam_get; the page does the shuffling
-- (answers stay keyed by the task's place in the lesson, so marking is untouched).
alter table cf_exams add column if not exists shuffle boolean not null default false;

drop function if exists cf_exam_open(uuid, uuid, int, boolean);
create or replace function cf_exam_open(p_lesson uuid, p_class uuid, p_minutes int default 45, p_hide boolean default false, p_shuffle boolean default false) returns cf_exams
language plpgsql security definer set search_path = public as $$
declare e cf_exams;
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if not exists (select 1 from cf_curr_lessons cl join cf_lessons l on l.id = cl.lesson_id where cl.lesson_id = p_lesson and cl.exam and l.school_id = my_school()) then
    raise exception 'Алдымен дәрісті емтихан деп белгілеңіз'; end if;
  insert into cf_exams(school_id, lesson_id, class_id, opened_by, closes_at, hide_score, shuffle)
    values (my_school(), p_lesson, p_class, auth.uid(), case when coalesce(p_minutes, 0) > 0 then now() + make_interval(mins => least(p_minutes, 1440)) end,
            coalesce(p_hide, false), coalesce(p_shuffle, false))
    returning * into e;
  return e;
end $$;

-- cf_exam_get is patched in place (its body came through several migrations): only the returned object gains `shuffle`.
do $m$
declare f text;
begin
  select pg_get_functiondef('public.cf_exam_get(uuid)'::regprocedure) into f;
  if position('''shuffle''' in f) = 0 then
    if position($s$'closes_at', e.closes_at, 'slides', res)$s$ in f) = 0 then raise exception 'cf_exam_get: return not found'; end if;
    execute replace(f, $s$'closes_at', e.closes_at, 'slides', res)$s$, $s$'closes_at', e.closes_at, 'shuffle', e.shuffle, 'slides', res)$s$);
  end if;
end $m$;

revoke all on function cf_exam_open(uuid, uuid, int, boolean, boolean) from public, anon;
grant execute on function cf_exam_open(uuid, uuid, int, boolean, boolean) to authenticated;
