-- 090: «Оқушы көзімен» — the teacher walks the lesson of a live session as a student and tries the tasks.
-- A private copy (mode 'try') of the session: the teacher is its only participant, every task is open, nothing reaches the class.
alter table cf_sessions drop constraint if exists cf_sessions_mode_check;
alter table cf_sessions add constraint cf_sessions_mode_check check (mode = any (array['class','demo','guest','try']));

create or replace function cf_try_session(p_session uuid)
returns uuid language plpgsql security definer set search_path to 'public' as $$
declare u profiles := me(); s cf_sessions; t cf_sessions; code text; i int;
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if u.id is null or not cf_teaches(p_session) then raise exception 'Құқығыңыз жоқ'; end if;
  select * into s from cf_sessions where id = p_session;
  delete from cf_sessions where teacher_id = u.id and mode = 'try';
  loop
    code := '';
    for i in 1..6 loop code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from cf_sessions where join_code = code);
  end loop;
  insert into cf_sessions(school_id, lesson_id, teacher_id, class_id, title, join_code, slide_count, terms, groups_count, mode,
                          current_slide, self_paced, student_nav, allow_ask, allow_hand, allow_ahead, allow_lang, auto_task)
    values (s.school_id, s.lesson_id, u.id, null, s.title, code, s.slide_count, s.terms, 1, 'try',
            s.current_slide, true, true, s.allow_ask, s.allow_hand, false, s.allow_lang, false)
    returning * into t;
  insert into cf_session_private(session_id, slides, plan) select t.id, slides, plan from cf_session_private where session_id = p_session;
  insert into cf_participants(session_id, student_id, full_name, group_no, att) values (t.id, u.id, u.full_name, 1, 'present');
  perform cf_open_all_tasks(t.id);
  return t.id;
end $$;
revoke all on function cf_try_session(uuid) from public, anon;
grant execute on function cf_try_session(uuid) to authenticated;

create or replace function cf_try_end()
returns void language sql security definer set search_path to 'public' as $$
  delete from cf_sessions where teacher_id = auth.uid() and mode = 'try';
$$;
revoke all on function cf_try_end() from public, anon;
grant execute on function cf_try_end() to authenticated;
