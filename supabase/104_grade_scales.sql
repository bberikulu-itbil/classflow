-- Migration 104: points scale per lesson. Turns the points a student collected in a live lesson (sum of cf_scores of one session)
-- into a grade on a 1..grade_max scale (default 10, the ҚБ scale).
--   * cf_grade_scales: one row per teacher and lesson (lesson_id set) plus at most one default row per teacher (lesson_id null).
--     The scale that applies to a lesson = the teacher's own row for that lesson, else the teacher's default, else none.
--   * bands: thresholds, [{"min": 0, "grade": 1}, {"min": 10, "grade": 3}, ...]; a band covers min .. next min (exclusive).
--     First min is 0, mins rise, grades never go down, every grade is 1..grade_max.
--   * Rows are private to their teacher (like cf_assessments). Grades are NOT stored here: cf_scale_grade / cf_session_scaled compute them.
-- Safe to run twice.

create table if not exists cf_grade_scales (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade default my_school(),
  owner_id uuid not null references profiles(id) on delete restrict default auth.uid(),
  lesson_id uuid references cf_lessons(id) on delete cascade, -- null = this teacher's default scale
  grade_max int not null default 10 check (grade_max between 2 and 100),
  bands jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists cf_grade_scales_lesson on cf_grade_scales (owner_id, lesson_id) where lesson_id is not null;
create unique index if not exists cf_grade_scales_default on cf_grade_scales (owner_id) where lesson_id is null;
create index if not exists cf_grade_scales_lesson_fk on cf_grade_scales (lesson_id);

-- '' when the bands are valid, else the reason (shown to the teacher as is)
create or replace function cf_scale_error(p_bands jsonb, p_grade_max int) returns text
language plpgsql immutable set search_path = public as $$
declare b jsonb; prev_min numeric := null; prev_grade int := null; m numeric; g int; n int;
begin
  if p_bands is null or jsonb_typeof(p_bands) <> 'array' then return 'Шкала тізім болуы керек'; end if;
  n := jsonb_array_length(p_bands);
  if n < 1 or n > 30 then return 'Шкалада 1–30 жол болуы керек'; end if;
  for b in select value from jsonb_array_elements(p_bands) loop
    if jsonb_typeof(b) <> 'object' or coalesce(jsonb_typeof(b->'min'), '') <> 'number' or coalesce(jsonb_typeof(b->'grade'), '') <> 'number' then return 'Әр жолда ұпай мен баға болуы керек'; end if;
    m := (b->>'min')::numeric; g := (b->>'grade')::numeric;
    if (b->>'grade')::numeric <> g then return 'Баға бүтін сан болуы керек'; end if;
    if m < 0 or m > 10000 then return 'Ұпай 0–10000 аралығында болуы керек'; end if;
    if g < 1 or g > p_grade_max then return 'Баға 1–' || p_grade_max || ' аралығында болуы керек'; end if;
    if prev_min is null and m <> 0 then return 'Бірінші жол 0 ұпайдан басталуы керек'; end if;
    if prev_min is not null and m <= prev_min then return 'Ұпайлар өсу ретімен жазылуы керек'; end if;
    if prev_grade is not null and g < prev_grade then return 'Көп ұпайға төмен баға қойылмайды'; end if;
    prev_min := m; prev_grade := g;
  end loop;
  return '';
end $$;

create or replace function cf_grade_scales_check() returns trigger language plpgsql set search_path = public as $$
declare e text := cf_scale_error(new.bands, new.grade_max);
begin
  if e <> '' then raise exception '%', e; end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists cf_grade_scales_chk on cf_grade_scales;
create trigger cf_grade_scales_chk before insert or update on cf_grade_scales for each row execute function cf_grade_scales_check();

-- the lesson exists in my school (cf_lessons RLS may hide a colleague's shared lesson from a plain select)
create or replace function cf_lesson_in_my_school(p_lesson uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from cf_lessons where id = p_lesson and school_id = my_school())
$$;

alter table cf_grade_scales enable row level security;
drop policy if exists gs_read on cf_grade_scales;
drop policy if exists gs_ins on cf_grade_scales;
drop policy if exists gs_upd on cf_grade_scales;
drop policy if exists gs_del on cf_grade_scales;
create policy gs_read on cf_grade_scales for select using (owner_id = (select auth.uid()) and is_staff());
create policy gs_ins on cf_grade_scales for insert with check (owner_id = (select auth.uid()) and is_staff() and school_id = my_school()
  and (lesson_id is null or cf_lesson_in_my_school(lesson_id)));
create policy gs_upd on cf_grade_scales for update using (owner_id = (select auth.uid()) and is_staff())
  with check (owner_id = (select auth.uid()) and school_id = my_school() and (lesson_id is null or cf_lesson_in_my_school(lesson_id)));
create policy gs_del on cf_grade_scales for delete using (owner_id = (select auth.uid()) and is_staff());

-- Grade for a number of points under given bands: the grade of the last band whose min <= points. Null when points is null.
create or replace function cf_bands_grade(p_bands jsonb, p_points numeric) returns int
language sql immutable set search_path = public as $$
  select (b->>'grade')::int from jsonb_array_elements(p_bands) b
  where p_points is not null and (b->>'min')::numeric <= p_points
  order by (b->>'min')::numeric desc limit 1
$$;

-- The scale that applies to a lesson for the calling teacher: own lesson scale, else own default. No row = no scale.
create or replace function cf_lesson_scale(p_lesson uuid) returns setof cf_grade_scales
language sql stable security invoker set search_path = public as $$
  select * from cf_grade_scales where owner_id = (select auth.uid()) and (lesson_id = p_lesson or lesson_id is null)
  order by lesson_id nulls last limit 1
$$;

-- Save (insert or replace) the calling teacher's scale for a lesson, or the default when p_lesson is null.
create or replace function cf_save_scale(p_lesson uuid, p_bands jsonb, p_grade_max int default 10) returns cf_grade_scales
language plpgsql security invoker set search_path = public as $$
declare r cf_grade_scales;
begin
  update cf_grade_scales set bands = p_bands, grade_max = coalesce(p_grade_max, 10)
    where owner_id = (select auth.uid()) and lesson_id is not distinct from p_lesson returning * into r;
  if not found then
    insert into cf_grade_scales (owner_id, school_id, lesson_id, bands, grade_max)
      values ((select auth.uid()), my_school(), p_lesson, p_bands, coalesce(p_grade_max, 10)) returning * into r;
  end if;
  return r;
end $$;

-- Grade for points collected in one live lesson (session), from the calling teacher's scale of that session's lesson
-- (own lesson scale, else own default). Null when there is no scale, or no points.
create or replace function cf_scale_grade(p_session uuid, p_points numeric) returns int
language sql stable security invoker set search_path = public as $$
  select cf_bands_grade(g.bands, p_points)
  from cf_sessions s, lateral cf_lesson_scale(s.lesson_id) g
  where s.id = p_session
$$;

-- One live lesson (session): every participant's points (sum of cf_scores, 0 when none) and the grade from the scale of its lesson.
-- Security invoker: the caller sees only what cf_participants / cf_scores / cf_grade_scales RLS lets them see.
-- grade is null when the lesson has no scale for this teacher; scale_id says which scale was used.
create or replace function cf_session_scaled(p_session uuid)
returns table (student_id uuid, points int, grade int, grade_max int, scale_id uuid)
language sql stable security invoker set search_path = public as $$
  with s as (select lesson_id from cf_sessions where id = p_session),
  sc as (select g.* from s, lateral cf_lesson_scale(s.lesson_id) g),
  pts as (
    select p.student_id, coalesce((select sum(x.points) from cf_scores x where x.session_id = p_session and x.student_id = p.student_id), 0)::int pts
    from cf_participants p where p.session_id = p_session
  )
  select pts.student_id, pts.pts, cf_bands_grade(sc.bands, pts.pts), sc.grade_max, sc.id
  from pts left join sc on true
$$;

revoke all on cf_grade_scales from public, anon;
grant select, insert, update, delete on cf_grade_scales to authenticated;
revoke all on function cf_scale_error(jsonb, int), cf_bands_grade(jsonb, numeric), cf_scale_grade(uuid, numeric), cf_lesson_scale(uuid), cf_save_scale(uuid, jsonb, int),
  cf_session_scaled(uuid), cf_lesson_in_my_school(uuid), cf_grade_scales_check() from public, anon;
grant execute on function cf_scale_error(jsonb, int), cf_bands_grade(jsonb, numeric), cf_scale_grade(uuid, numeric), cf_lesson_scale(uuid), cf_save_scale(uuid, jsonb, int),
  cf_session_scaled(uuid), cf_lesson_in_my_school(uuid) to authenticated;
