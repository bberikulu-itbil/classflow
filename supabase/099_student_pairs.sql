-- Migration 099: pair work chosen by the students themselves.
--   * New lesson rule «pair» (cf_sessions.allow_pair, off by default), switched with cf_set_rule like the others.
--   * cf_pair_me: with the rule on, a student adds a classmate next to them (the caller becomes the host of cf_pairs, 038),
--     or leaves their pair (p_partner = null). Answers then go to both, as with pairs set by the teacher.
--   * cf_pair_roster: the class list with its numbers (1, 2, … by name), for choosing a partner and for the name chips.
--   * cf_module_results gets pair_with: the partner's name, so the journal shows work done in a pair.
alter table public.cf_sessions add column if not exists allow_pair boolean not null default false;

create or replace function public.cf_set_rule(p_session uuid, p_rule text, p_on boolean)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not cf_teaches(p_session) then raise exception 'Құқығыңыз жоқ'; end if;
  if p_rule = 'ask' then update cf_sessions set allow_ask = p_on where id = p_session;
  elsif p_rule = 'hand' then
    update cf_sessions set allow_hand = p_on where id = p_session;
    if not p_on then update cf_participants set hand = false where session_id = p_session and hand; end if;
  elsif p_rule = 'auto' then update cf_sessions set auto_task = p_on where id = p_session;
  elsif p_rule = 'ahead' then
    update cf_sessions set allow_ahead = p_on where id = p_session;
    if not p_on then update cf_participants set ahead_req = null where session_id = p_session and ahead_req is not null; end if;
  elsif p_rule = 'lang' then update cf_sessions set allow_lang = p_on where id = p_session;
  elsif p_rule = 'pair' then update cf_sessions set allow_pair = p_on where id = p_session; -- pairs already made stay
  elsif p_rule = 'self' then
    update cf_sessions set self_paced = p_on where id = p_session;
    if p_on then
      update cf_sessions set student_nav = true where id = p_session;
      if (select status from cf_sessions where id = p_session) = 'live' then perform cf_open_all_tasks(p_session); end if;
    end if;
  else raise exception 'Белгісіз ереже'; end if;
end $$;

-- The class of the lesson, numbered by name as in the school register; a lesson without a class lists its participants.
create or replace function public.cf_pair_roster(p_session uuid)
returns table(student_id uuid, no int, full_name text) language sql stable security definer set search_path to 'public' as $$
  select x.id, (row_number() over (order by x.full_name))::int, x.full_name from (
    select pr.id, pr.full_name from cf_sessions s join profiles pr on pr.class_id = s.class_id and pr.role = 'student' and pr.removed_at is null
      where s.id = p_session and s.class_id is not null
    union
    select p.student_id, p.full_name from cf_sessions s join cf_participants p on p.session_id = s.id
      where s.id = p_session and s.class_id is null
  ) x
  where cf_in(p_session) or cf_teaches(p_session)
  order by 2;
$$;
revoke all on function public.cf_pair_roster(uuid) from public, anon;
grant execute on function public.cf_pair_roster(uuid) to authenticated;

create or replace function public.cf_pair_me(p_session uuid, p_partner uuid default null)
returns void language plpgsql security definer set search_path to 'public' as $$
declare s cf_sessions; h profiles; q profiles; me uuid := auth.uid();
begin
  select * into s from cf_sessions where id = p_session;
  if s.id is null or not cf_in(p_session) then raise exception 'Сабақ табылмады'; end if;
  if p_partner is null then delete from cf_pairs where session_id = p_session and (host_id = me or partner_id = me); return; end if;
  if s.status <> 'live' then raise exception 'Сабақ аяқталған'; end if;
  if not s.allow_pair then raise exception 'Мұғалім жұппен жұмысты қоспаған'; end if;
  if p_partner = me then raise exception 'Өзіңді қоса алмайсың'; end if;
  if exists (select 1 from cf_pairs where session_id = p_session and (host_id = me or partner_id = me)) then
    raise exception 'Сен жұптасың: алдымен жұптан шық'; end if;
  if exists (select 1 from cf_pairs where session_id = p_session and (host_id = p_partner or partner_id = p_partner)) then
    raise exception 'Бұл оқушы басқа жұпта'; end if;
  if exists (select 1 from cf_submissions where session_id = p_session and student_id = p_partner) then
    raise exception 'Бұл оқушы өз құрылғысымен жауап берген: ол сені өзі қоссын'; end if;
  select * into h from profiles where id = me;
  select * into q from profiles where id = p_partner and role = 'student' and school_id = s.school_id and removed_at is null;
  if q.id is null then raise exception 'Оқушы табылмады'; end if;
  if s.class_id is not null and q.class_id is distinct from s.class_id then raise exception 'Оқушы басқа сыныптан'; end if;
  if s.class_id is null and not exists (select 1 from cf_participants where session_id = p_session and student_id = p_partner) then
    raise exception 'Оқушы сабаққа қосылмаған'; end if;
  -- the partner may have no device: a participant row so points and attendance work (as in cf_pair_set)
  insert into cf_participants(session_id, student_id, full_name, class_name, group_no, att, presence)
    select p_session, q.id, q.full_name, (select name from classes where id = q.class_id),
           (select group_no from cf_participants where session_id = p_session and student_id = me), 'present', 'away'
    on conflict (session_id, student_id) do nothing;
  insert into cf_pairs(session_id, host_id, partner_id, host_name, partner_name) values (p_session, me, q.id, h.full_name, q.full_name);
end $$;
revoke all on function public.cf_pair_me(uuid, uuid) from public, anon;
grant execute on function public.cf_pair_me(uuid, uuid) to authenticated;

drop function if exists public.cf_module_results(uuid);
create function public.cf_module_results(p_module uuid)
returns table(session_id uuid, lesson_id uuid, class_id uuid, class_name text, started_at timestamptz, student_id uuid, full_name text, points integer, max_points integer, done integer, tasks integer, pair_with text)
language sql stable security definer set search_path to 'public' as $$
  with les as (select cl.lesson_id from cf_curr_lessons cl where cl.module_id = p_module),
  mine as (select s.* from cf_sessions s where s.teacher_id = auth.uid() and s.status <> 'live' and s.mode not in ('demo', 'try', 'practice')),
  sl as (
    select m.id sid, m.lesson_id lid from mine m where m.lesson_id in (select lesson_id from les)
    union
    select t.session_id, t.lesson_id from cf_tasks t join mine m on m.id = t.session_id where t.lesson_id in (select lesson_id from les)
  ),
  tk as (select x.sid, x.lid, count(*)::int n, coalesce(sum(x.mx), 0)::int mx
         from (select t.session_id sid, t.lesson_id lid, t.slide_index, t.level, max(t.points) mx from cf_tasks t group by 1, 2, 3, 4) x group by 1, 2)
  select sl.sid, sl.lid, s.class_id, coalesce(c.name, case when s.mode = 'guest' then 'Қонақ' end), s.started_at, p.student_id, p.full_name,
    coalesce((select sum(sc.points) from cf_scores sc left join cf_tasks t on t.id = sc.task_id
              where sc.session_id = sl.sid and sc.student_id = p.student_id
                and (t.lesson_id = sl.lid or (sc.task_id is null and s.lesson_id = sl.lid))), 0)::int,
    coalesce(tk.mx, 0),
    (select count(distinct (t.slide_index, t.level)) from cf_submissions sb join cf_tasks t on t.id = sb.task_id
      where sb.session_id = sl.sid and sb.student_id = p.student_id and t.lesson_id = sl.lid)::int,
    coalesce(tk.n, 0),
    (select case when pr.host_id = p.student_id then pr.partner_name else pr.host_name end from cf_pairs pr
      where pr.session_id = sl.sid and p.student_id in (pr.host_id, pr.partner_id) limit 1)
  from sl join cf_sessions s on s.id = sl.sid
  left join classes c on c.id = s.class_id
  join cf_participants p on p.session_id = sl.sid
  left join tk on tk.sid = sl.sid and tk.lid = sl.lid
  order by s.started_at, p.full_name;
$$;
revoke all on function public.cf_module_results(uuid) from public, anon;
grant execute on function public.cf_module_results(uuid) to authenticated;
