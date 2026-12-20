-- Migration 107: closer watch over exams (БЖБ).
--   * An opening can be for chosen students only (cf_exams.student_ids): the others of the class do not see it.
--   * Lock rule per opening: after lock_after leaves, or one leave longer than lock_secs, the student's exam stops
--     (cf_exam_locks) until the teacher presses «Рұқсат беру» (cf_exam_unlock).
--   * block_paste: the exam page refuses pasting (it is still logged).
--   * Every answer is logged with its time: cf_exam_focus.kind 'answer', item = '<task>' or '<task>.<part>'.
--   * Coming back from any leave (full screen too) logs a row with how long it took (ms), as before.
--   * cf_exam_extend adds minutes to an opening; cf_exam_state tells the exam page the lock, the closing time and the paste rule.
alter table cf_exams add column if not exists student_ids uuid[];
alter table cf_exams add column if not exists lock_after int check (lock_after between 1 and 50);
alter table cf_exams add column if not exists lock_secs int check (lock_secs between 5 and 3600);
alter table cf_exams add column if not exists block_paste boolean not null default false;

alter table cf_exam_focus add column if not exists item text check (length(item) <= 20);
alter table cf_exam_focus drop constraint if exists cf_exam_focus_kind_check;
alter table cf_exam_focus add constraint cf_exam_focus_kind_check check (kind in ('start', 'hidden', 'blur', 'fullscreen_exit', 'paste', 'answer'));

create table if not exists cf_exam_locks (
  exam_id uuid not null references cf_exams(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  school_id uuid not null,
  locked boolean not null default true,
  reason text,
  locked_at timestamptz not null default now(),
  unlocked_at timestamptz,
  unlocks int not null default 0,
  primary key (exam_id, student_id)
);
alter table cf_exam_locks enable row level security;
drop policy if exists cf_exam_locks_read on cf_exam_locks;
create policy cf_exam_locks_read on cf_exam_locks for select using (is_staff() and school_id = my_school());

-- Who may take an opening: its class (or anyone) and, when students are named, only them. Patched into every lookup.
do $m$
declare f text; fn text;
  cls text := $s$class_id = (select p.class_id from profiles p where p.id = auth.uid()))$s$;
begin
  foreach fn in array array['public.cf_exam_now(uuid)', 'public.cf_exam_mine(uuid)', 'public.cf_exam_submit(uuid, jsonb)'] loop
    select pg_get_functiondef(fn::regprocedure) into f;
    if position('student_ids' in f) > 0 then continue; end if;
    if position('x.' || cls in f) > 0 then
      f := replace(f, 'x.' || cls, 'x.' || cls || ' and (x.student_ids is null or auth.uid() = any(x.student_ids))');
    elsif position('e.' || cls in f) > 0 then
      f := replace(f, 'e.' || cls, 'e.' || cls || ' and (e.student_ids is null or auth.uid() = any(e.student_ids))');
    else raise exception '%: class check not found', fn; end if;
    execute f;
  end loop;

end $m$;

drop function if exists cf_exam_open(uuid, uuid, int, boolean, boolean);
create or replace function cf_exam_open(p_lesson uuid, p_class uuid, p_minutes int default 45, p_hide boolean default false, p_shuffle boolean default false,
  p_students uuid[] default null, p_lock_after int default null, p_lock_secs int default null, p_block_paste boolean default false) returns cf_exams
language plpgsql security definer set search_path = public as $$
declare e cf_exams;
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if not exists (select 1 from cf_curr_lessons cl join cf_lessons l on l.id = cl.lesson_id where cl.lesson_id = p_lesson and cl.exam and l.school_id = my_school()) then
    raise exception 'Алдымен дәрісті емтихан деп белгілеңіз'; end if;
  if p_students is not null and cardinality(p_students) = 0 then raise exception 'Оқушы таңдалмады'; end if;
  if p_students is not null and exists (select 1 from unnest(p_students) s where not exists (select 1 from profiles p where p.id = s and p.school_id = my_school())) then
    raise exception 'Оқушы табылмады'; end if;
  insert into cf_exams(school_id, lesson_id, class_id, opened_by, closes_at, hide_score, shuffle, student_ids, lock_after, lock_secs, block_paste)
    values (my_school(), p_lesson, p_class, auth.uid(), case when coalesce(p_minutes, 0) > 0 then now() + make_interval(mins => least(p_minutes, 1440)) end,
            coalesce(p_hide, false), coalesce(p_shuffle, false), p_students, p_lock_after, p_lock_secs, coalesce(p_block_paste, false))
    returning * into e;
  return e;
end $$;

create or replace function cf_exam_extend(p_exam uuid, p_minutes int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  if p_minutes not between 1 and 120 then raise exception 'Минут саны қате'; end if;
  update cf_exams set closes_at = closes_at + make_interval(mins => p_minutes)
    where id = p_exam and school_id = my_school() and closes_at is not null and closes_at > now();
end $$;

create or replace function cf_exam_unlock(p_exam uuid, p_student uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'Құқығыңыз жоқ'; end if;
  update cf_exam_locks set locked = false, unlocked_at = now(), unlocks = unlocks + 1
    where exam_id = p_exam and student_id = p_student and school_id = my_school() and locked;
end $$;

-- One event of the exam page; answers {locked, closes_at} so the page can stop or follow an extension.
create or replace function cf_exam_event(p_lesson uuid, p_kind text, p_ms int default null, p_item text default null)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare e cf_exams := cf_exam_mine(p_lesson); k cf_exam_locks; since timestamptz; leaves int;
begin
  if p_kind not in ('start', 'hidden', 'blur', 'fullscreen_exit', 'paste', 'answer') then raise exception 'Белгісіз оқиға'; end if;
  if e.id is null or auth.uid() is null then return jsonb_build_object('locked', false); end if;
  if (select count(*) from cf_exam_focus f where f.exam_id = e.id and f.student_id = auth.uid()) < 1500 then -- a runaway client stops here
    insert into cf_exam_focus(exam_id, school_id, student_id, kind, ms, item)
      values (e.id, e.school_id, auth.uid(), p_kind, case when p_ms between 0 and 86400000 then p_ms end, left(p_item, 20));
  end if;
  select * into k from cf_exam_locks where exam_id = e.id and student_id = auth.uid();
  if not coalesce(k.locked, false) and p_kind in ('hidden', 'blur', 'fullscreen_exit') then
    since := coalesce(k.unlocked_at, '-infinity');
    leaves := (select count(*) from cf_exam_focus f where f.exam_id = e.id and f.student_id = auth.uid() and f.at > since
               and f.kind in ('hidden', 'blur', 'fullscreen_exit') and f.ms is null);
    if (p_ms is null and e.lock_after is not null and leaves >= e.lock_after)
       or (p_ms is not null and e.lock_secs is not null and p_ms >= e.lock_secs * 1000) then
      insert into cf_exam_locks(exam_id, student_id, school_id, reason)
        values (e.id, auth.uid(), e.school_id, case when p_ms is null then leaves || ' рет шықты' else (p_ms / 1000) || ' с тыс болды' end)
      on conflict (exam_id, student_id) do update set locked = true, reason = excluded.reason, locked_at = now();
      k.locked := true;
    end if;
  end if;
  return jsonb_build_object('locked', coalesce(k.locked, false), 'closes_at', e.closes_at, 'block_paste', e.block_paste);
end $$;

create or replace function cf_exam_state(p_lesson uuid) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('locked', coalesce((select k.locked from cf_exam_locks k where k.exam_id = e.id and k.student_id = auth.uid()), false), 'closes_at', e.closes_at, 'block_paste', e.block_paste)
  from cf_exam_mine(p_lesson) e where e.id is not null $$;

-- the old call (pages loaded before this release) goes through the same path
create or replace function public.cf_exam_focus(p_lesson uuid, p_kind text, p_ms int default null)
returns void language plpgsql security definer set search_path to 'public' as $$
begin perform cf_exam_event(p_lesson, p_kind, p_ms, null); end $$;

revoke all on function cf_exam_open(uuid, uuid, int, boolean, boolean, uuid[], int, int, boolean), cf_exam_extend(uuid, int), cf_exam_unlock(uuid, uuid),
  cf_exam_event(uuid, text, int, text), cf_exam_state(uuid), cf_exam_focus(uuid, text, int) from public, anon;
grant execute on function cf_exam_open(uuid, uuid, int, boolean, boolean, uuid[], int, int, boolean), cf_exam_extend(uuid, int), cf_exam_unlock(uuid, uuid),
  cf_exam_event(uuid, text, int, text), cf_exam_state(uuid), cf_exam_focus(uuid, text, int) to authenticated;
