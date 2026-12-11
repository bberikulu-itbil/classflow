-- NOT APPLIED YET. Run after 007_gradebook.sql and 105 (the lesson grades; safe to run twice).
-- One-click "send to the class journal": a ClassFlow lesson (cf_sessions row) becomes one ҚБ column of the class journal
-- (cf_assessments, kind 'kb', out of the lesson scale's top grade, 10 by default) and its reviewed grades become the marks (cf_marks). Sending again updates the same column.
-- Grades are READ from the "points to grade" feature (105): cf_lesson_grade_sheet(session) gives one row per student of the
-- lesson's class with grade = manual override, else the scale's grade (NULL = not graded), and grade_max. This file never writes its tables.
-- The journal itself does not change: БЖБ/ТЖБ columns stay as they are and the quarter grade is still ҚБ 25% + БЖБ 25% + ТЖБ 50%.

-- 1. A journal column remembers the lesson it was sent from (one column per lesson) and when it was last sent.
alter table cf_assessments add column if not exists session_id uuid references cf_sessions(id) on delete set null;
alter table cf_assessments add column if not exists sent_at timestamptz;
create unique index if not exists cf_assessments_session_uq on cf_assessments (session_id) where session_id is not null;

-- 2. Send. Runs as the caller, so the gradebook's own policies decide (own columns, own school's students only).
--    Year and quarter come from the app because the quarter dates are the teacher's own setting.
--    The column's maximum is the top grade of the lesson's scale (cf_lesson_grade_max, 10 without a scale), so the ҚБ percent
--    in the quarter grade is right whatever the scale. If the scale's top grade changed since the last send, the column follows it.
--    A ҚБ column the teacher already made by hand for this lesson (same class, same day, same title) is adopted, not doubled.
--    Students without a lesson grade keep whatever the journal has: a hand-typed journal mark is never wiped by a send.
create or replace function cf_send_lesson_grades(p_session uuid, p_year int, p_quarter int)
returns jsonb language plpgsql security invoker set search_path = public as $$
declare
  s cf_sessions; col uuid; ttl text; day date; gmax int; n_new int := 0; n_upd int := 0; n_same int := 0; created boolean := false;
begin
  if (select auth.uid()) is null or not is_staff() then raise exception 'Тек мұғалім жібере алады'; end if;
  if p_quarter not between 1 and 4 then raise exception 'Тоқсан 1–4 болуы керек'; end if;
  select * into s from cf_sessions where id = p_session and teacher_id = (select auth.uid());
  if not found then raise exception 'Сабақ табылмады'; end if;
  if s.class_id is null then raise exception 'Сабақтың сыныбы көрсетілмеген: журналға жіберу үшін сабақты сыныппен өткізу керек'; end if;

  gmax := least(greatest(coalesce(cf_lesson_grade_max(p_session), 10), 1), 100);
  day := (coalesce(s.started_at, s.ended_at, now()) at time zone 'Asia/Qostanay')::date;
  ttl := left('ҚБ: ' || coalesce(nullif(btrim((select title from cf_lessons where id = s.lesson_id)), ''), nullif(btrim(s.title), ''), 'Сабақ'), 80);

  select id into col from cf_assessments where session_id = p_session;
  if col is null then
    select id into col from cf_assessments
      where owner_id = (select auth.uid()) and class_id = s.class_id and kind = 'kb' and session_id is null and held_on = day and title = ttl
      order by created_at limit 1;
    if col is not null then update cf_assessments set session_id = p_session where id = col; end if;
  end if;
  if col is null then
    insert into cf_assessments (school_id, owner_id, class_id, school_year, quarter, kind, title, held_on, max_points, session_id)
    values (my_school(), (select auth.uid()), s.class_id, p_year, p_quarter, 'kb', ttl, day, gmax, p_session)
    returning id into col;
    created := true;
  elsif (select max_points from cf_assessments where id = col) <> gmax then
    -- marks this send rewrites do not count; a mark it leaves alone (typed by hand) must fit the new maximum
    if exists (select 1 from cf_marks m where m.assessment_id = col and m.points > gmax and not exists (
        select 1 from cf_lesson_grade_sheet(p_session) f join profiles p on p.id = f.student_id
        where f.student_id = m.student_id and f.grade is not null and p.class_id = s.class_id and p.removed_at is null)) then
      raise exception 'Журналдағы «%» бағанында қолмен қойылған, % ұпайдан жоғары баға бар, ал сабақ шкаласының ең жоғары бағасы енді %. Алдымен сол бағаларды журналда түзетіңіз', ttl, gmax, gmax;
    end if;
    update cf_assessments set max_points = gmax where id = col;
  end if;

  -- only students who are in this class now (a student who left keeps nothing new)
  with g as (
    select f.student_id, least(greatest(round(f.grade * 2) / 2, 0), gmax)::numeric(6, 2) pts
    from cf_lesson_grade_sheet(p_session) f join profiles p on p.id = f.student_id
    where f.grade is not null and p.class_id = s.class_id and p.removed_at is null
  )
  select count(*) filter (where m.student_id is null), count(*) filter (where m.points <> g.pts), count(*) filter (where m.points = g.pts)
    into n_new, n_upd, n_same
  from g left join cf_marks m on m.assessment_id = col and m.student_id = g.student_id;

  insert into cf_marks (assessment_id, student_id, points)
  select col, f.student_id, least(greatest(round(f.grade * 2) / 2, 0), gmax)
  from cf_lesson_grade_sheet(p_session) f join profiles p on p.id = f.student_id
  where f.grade is not null and p.class_id = s.class_id and p.removed_at is null
  on conflict (assessment_id, student_id) do update set points = excluded.points
    where cf_marks.points is distinct from excluded.points;

  update cf_assessments set sent_at = now() where id = col;
  return jsonb_build_object('assessment_id', col, 'title', ttl, 'held_on', day, 'max_points', gmax, 'created', created,
    'added', n_new, 'changed', n_upd, 'unchanged', n_same);
end $$;

-- 3. Status of several lessons at once, for the lesson list and the grades page:
--    not sent (assessment_id null) / sent and in step (differ = 0) / out of step (a lesson grade changed after the send,
--    or the journal cell was edited by hand). graded = students with a lesson grade, in_journal = marks in the column.
create or replace function cf_lesson_journal_status(p_sessions uuid[])
returns table (session_id uuid, assessment_id uuid, title text, sent_at timestamptz, graded int, in_journal int, differ int)
language sql stable security invoker set search_path = public as $$
  with g as (  -- lesson grades of students who are in the lesson's class now (the same ones a send would copy)
    select s.id session_id, f.student_id, least(greatest(round(f.grade * 2) / 2, 0), coalesce(f.grade_max, 10)) pts
    from cf_sessions s cross join lateral cf_lesson_grade_sheet(s.id) f join profiles p on p.id = f.student_id
    where s.id = any (p_sessions) and s.teacher_id = (select auth.uid()) and s.class_id is not null
      and f.grade is not null and p.class_id = s.class_id and p.removed_at is null
  )
  select s.id, a.id, a.title, a.sent_at,
    (select count(*)::int from g where g.session_id = s.id),
    (select count(*)::int from cf_marks m where m.assessment_id = a.id),
    case when a.id is null then 0 else (select count(*)::int from g
       left join cf_marks m on m.assessment_id = a.id and m.student_id = g.student_id
       where g.session_id = s.id and m.points is distinct from g.pts) end
  from cf_sessions s
  left join cf_assessments a on a.session_id = s.id
  where s.id = any (p_sessions) and s.teacher_id = (select auth.uid())
$$;

revoke all on function cf_send_lesson_grades(uuid, int, int), cf_lesson_journal_status(uuid[]) from public, anon;
grant execute on function cf_send_lesson_grades(uuid, int, int), cf_lesson_journal_status(uuid[]) to authenticated;
