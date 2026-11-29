-- 091: «Өткен дәрістер» (Khan Academy сияқты): оқушы өткен дәрісті өз қарқынымен қайта өтіп, тапсырмаларды орындайды.
-- Әр оқушыға жеке «practice» сессиясы: сабақтағы нәтижеге, журналға және ұпайларға әсер етпейді.
-- Мұғалім екі сабақты қатар аша алады (p_keep); оқушы сабақтан шығып, келесісіне кіре алады (cf_leave).

alter table cf_sessions drop constraint if exists cf_sessions_mode_check;
alter table cf_sessions add constraint cf_sessions_mode_check check (mode = any (array['class','demo','guest','try','practice']));
alter table cf_participants drop constraint if exists cf_participants_presence_check;
alter table cf_participants add constraint cf_participants_presence_check check (presence = any (array['online','away','left']));

-- private sessions (try, practice) are never offered to the class
create or replace function public.cf_live_for_me()
 returns table(id uuid, title text, teacher_name text, class_name text) language sql stable security definer set search_path to 'public'
as $function$
  select s.id, s.title, t.full_name, k.name
  from cf_sessions s join profiles t on t.id = s.teacher_id left join classes k on k.id = s.class_id
  where s.status = 'live' and s.school_id = my_school() and s.mode in ('class', 'guest', 'demo')
    and (s.class_id is null or s.class_id = (select class_id from profiles where id = auth.uid()) or is_staff())
  order by s.started_at desc
$function$;

create or replace function public.cf_join(p_code text default null::text, p_session uuid default null::uuid)
 returns cf_sessions language plpgsql security definer set search_path to 'public'
as $function$
declare u profiles := me(); s cf_sessions; n int; grp int; a text; cname text;
begin
  if u.id is null then raise exception 'Кіріңіз'; end if;
  if p_session is not null then select * into s from cf_sessions where id = p_session;
  else select * into s from cf_sessions where join_code = upper(trim(coalesce(p_code,''))); end if;
  if s.id is null or s.school_id <> u.school_id then raise exception 'Сабақ табылмады'; end if;
  if s.teacher_id = u.id then return s; end if;
  if s.mode in ('try', 'practice') then -- private: only its own student
    if not exists (select 1 from cf_participants where session_id = s.id and student_id = u.id) then raise exception 'Сабақ табылмады'; end if;
    update cf_participants set last_seen_at = now(), presence = 'online' where session_id = s.id and student_id = u.id;
    return s;
  end if;
  if s.status <> 'live' then raise exception 'Бұл сабақ аяқталған'; end if;
  if u.role = 'student' and s.class_id is not null and u.class_id is distinct from s.class_id then
    raise exception 'Бұл сабақ басқа сыныпқа арналған'; end if;
  select count(*) into n from cf_participants where session_id = s.id;
  grp := (n % greatest(s.groups_count, 1)) + 1;
  a := case when now() - s.started_at > interval '10 minutes' then 'late' else 'present' end;
  select name into cname from classes where id = u.class_id;
  insert into cf_participants(session_id, student_id, full_name, class_name, group_no, att)
    values (s.id, u.id, u.full_name, cname, grp, a)
    on conflict (session_id, student_id) do update set last_seen_at = now(), presence = 'online';
  return s;
end $function$;

-- leaving a lesson: the teacher sees «шықты», the student can join another live lesson
create or replace function public.cf_leave(p_session uuid)
 returns void language sql security definer set search_path to 'public'
as $function$
  update cf_participants set presence = 'left', hand = false where session_id = p_session and student_id = auth.uid();
$function$;
grant execute on function public.cf_leave(uuid) to authenticated;

-- two lessons at once: p_keep leaves the teacher's other live lessons open
drop function if exists public.cf_start_session(uuid, uuid, integer, text);
create or replace function public.cf_start_session(p_lesson uuid, p_class uuid default null::uuid, p_groups integer default 3, p_mode text default 'class'::text, p_keep boolean default false)
 returns cf_sessions language plpgsql security definer set search_path to 'public'
as $function$
declare u profiles := me(); l cf_lessons; s cf_sessions; code text; i int; cls uuid; d uuid;
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if u.id is null or u.role = 'student' then raise exception 'Сабақты тек мұғалім бастай алады'; end if;
  if p_mode not in ('class', 'demo', 'guest') then raise exception 'Белгісіз сабақ түрі'; end if;
  select * into l from cf_lessons where id = p_lesson and school_id = u.school_id;
  if l.id is null then raise exception 'Сабақ жоспары табылмады'; end if;
  cls := case when p_mode = 'class' then coalesce(p_class, l.class_id) end;
  if p_mode = 'class' and cls is null then raise exception 'Сыныпты таңдаңыз (немесе «Демо сынып» / «Қонақ»)'; end if;
  if cls is not null and not exists (select 1 from classes where id = cls) then raise exception 'Сынып табылмады'; end if;
  if not p_keep then
    for d in select id from cf_sessions where teacher_id = u.id and status = 'live' and mode = 'demo' loop perform cf_drop_demo(d); end loop;
    update cf_sessions set status = 'ended', ended_at = now() where teacher_id = u.id and status = 'live' and mode in ('class', 'guest');
  end if;
  loop
    code := '';
    for i in 1..6 loop code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from cf_sessions where join_code = code);
  end loop;
  insert into cf_sessions(school_id, lesson_id, teacher_id, class_id, title, join_code, slide_count, terms, groups_count, mode)
    values (u.school_id, l.id, u.id, cls, l.title, code, jsonb_array_length(l.slides), l.terms, greatest(1, least(coalesce(p_groups, 3), 8)), p_mode)
    returning * into s;
  insert into cf_session_private(session_id, slides, plan) values (s.id, l.slides, l.plan);
  return s;
end $function$;
grant execute on function public.cf_start_session(uuid, uuid, integer, text, boolean) to authenticated;

-- a past lesson as practice: one private session per student and lesson, kept, so the progress stays (Khan Academy style)
create or replace function public.cf_practice_session(p_lesson uuid)
 returns uuid language plpgsql security definer set search_path to 'public'
as $function$
declare u profiles := me(); l cf_lessons; c cf_curr_courses; s cf_sessions; t uuid; code text; i int;
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if u.id is null then raise exception 'Кіріңіз'; end if;
  select x.* into l from cf_lessons x where x.id = p_lesson and x.school_id = u.school_id;
  select cc.* into c from cf_curr_lessons cl join cf_curr_modules m on m.id = cl.module_id join cf_curr_courses cc on cc.id = m.course_id
    where cl.lesson_id = p_lesson and not cl.exam and cf_course_open(cc) limit 1;
  if l.id is null or c.id is null then raise exception 'Дәріс табылмады'; end if;
  if c.audience not in ('all', 'students') and not cf_taught_me(p_lesson) then raise exception 'Бұл дәріс сыныпта өтілгеннен кейін ашылады'; end if;
  if exists (select 1 from cf_sessions x where x.lesson_id = p_lesson and x.status = 'live' and x.mode in ('class', 'guest')
      and (x.class_id = u.class_id or exists (select 1 from cf_participants p where p.session_id = x.id and p.student_id = u.id))) then
    raise exception 'Бұл дәріс қазір сабақта жүріп жатыр: сабақ біткен соң қайталай аласың'; end if;
  select x.* into s from cf_sessions x join cf_participants p on p.session_id = x.id
    where x.mode = 'practice' and x.lesson_id = p_lesson and p.student_id = u.id order by x.started_at desc limit 1;
  if s.id is not null then return s.id; end if;
  select x.teacher_id into t from cf_sessions x where x.lesson_id = p_lesson and x.mode = 'class' and x.class_id = u.class_id order by x.started_at desc limit 1;
  t := coalesce(t, c.owner_id, l.owner_id);
  loop
    code := '';
    for i in 1..6 loop code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from cf_sessions where join_code = code);
  end loop;
  insert into cf_sessions(school_id, lesson_id, teacher_id, class_id, title, join_code, slide_count, terms, groups_count, mode,
                          self_paced, student_nav, allow_ask, allow_hand, allow_ahead, auto_task)
    values (l.school_id, l.id, t, null, l.title, code, jsonb_array_length(l.slides), l.terms, 1, 'practice', true, true, false, false, false, false)
    returning * into s;
  insert into cf_session_private(session_id, slides, plan) values (s.id, l.slides, l.plan);
  insert into cf_participants(session_id, student_id, full_name, group_no, att) values (s.id, u.id, u.full_name, 1, 'present');
  perform cf_open_all_tasks(s.id);
  return s.id;
end $function$;
grant execute on function public.cf_practice_session(uuid) to authenticated;

-- my practice progress per lesson: tasks done right / all tasks
create or replace function public.cf_practice_progress()
 returns table(lesson_id uuid, done int, total int) language sql stable security definer set search_path to 'public'
as $function$
  select s.lesson_id,
    (select count(distinct t.slide_index)::int from cf_tasks t join cf_submissions x on x.task_id = t.id and x.student_id = auth.uid() and x.is_correct is not false where t.session_id = s.id),
    (select count(distinct t.slide_index)::int from cf_tasks t where t.session_id = s.id)
  from cf_sessions s join cf_participants p on p.session_id = s.id and p.student_id = auth.uid()
  where s.mode = 'practice'
$function$;
grant execute on function public.cf_practice_progress() to authenticated;

-- cf_submit: in a self-paced session the time limit counts from no clock; in practice an answer may be sent again,
-- with no retry cap, and no points go to the scores (ratings and grades stay as the lesson left them)
do $patch$
declare d text := pg_get_functiondef('public.cf_submit(uuid, text, jsonb)'::regprocedure); n int := length(d);
  r text[][] := array[
    array['retry boolean := false;' || chr(10) || 'begin', 'retry boolean := false; md text; sp boolean;' || chr(10) || 'begin'],
    array['select * into t from cf_tasks where id = p_task;', 'select * into t from cf_tasks where id = p_task;' || chr(10) || '  select x.mode, x.self_paced into md, sp from cf_sessions x where x.id = t.session_id;'],
    array['if t.time_limit is not null and el > t.time_limit + 3 then', 'if t.time_limit is not null and not coalesce(sp, false) and el > t.time_limit + 3 then'],
    array['if t.level is null and t.kind in (''quiz'',''short'') and exists', 'if t.level is null and t.kind in (''quiz'',''short'') and md is distinct from ''practice'' and exists'],
    array['if ok and t.speed then', 'if ok and t.speed and not coalesce(sp, false) then'],
    array['if t.level is null then' || chr(10) || '    retry := exists', 'if t.level is null and md is distinct from ''practice'' then' || chr(10) || '    retry := exists'],
    array['if pts > 0 and exists (select 1 from cf_scores', 'if md in (''practice'', ''try'') then null;' || chr(10) || '    elsif pts > 0 and exists (select 1 from cf_scores']];
  i int;
begin
  if position('md text; sp boolean' in d) > 0 then return; end if; -- already patched
  for i in 1 .. array_length(r, 1) loop
    if position(r[i][1] in d) = 0 then raise exception 'cf_submit patch %: text not found', i; end if;
    d := replace(d, r[i][1], r[i][2]);
  end loop;
  execute d;
end $patch$;

-- module reports: private sessions (try, practice) are not lessons
do $patch$
declare f text; d text;
begin
  foreach f in array array['public.cf_module_results(uuid)', 'public.cf_module_task_stats(uuid)'] loop
    d := pg_get_functiondef(f::regprocedure);
    if position('''try'', ''practice''' in d) > 0 then continue; end if;
    if position('s.mode <> ''demo''' in d) = 0 then raise exception '% patch: text not found', f; end if;
    execute replace(d, 's.mode <> ''demo''', 's.mode not in (''demo'', ''try'', ''practice'')');
  end loop;
end $patch$;
