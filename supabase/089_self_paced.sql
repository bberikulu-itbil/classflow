-- 089: «Өз бетімен өту» ережесі — оқушы кез келген слайдқа өтіп, тапсырманы мұғалімсіз орындайды
alter table cf_sessions add column if not exists self_paced boolean not null default false;

create or replace function cf_open_all_tasks(p_session uuid)
returns void language plpgsql security definer set search_path to 'public' as $$
declare i int; n int;
begin
  select jsonb_array_length(slides) into n from cf_session_private where session_id = p_session;
  for i in 0 .. coalesce(n, 0) - 1 loop
    if (select slides -> i ->> 'type' from cf_session_private where session_id = p_session) in ('quiz','task','code')
       and not exists (select 1 from cf_tasks where session_id = p_session and slide_index = i) then -- бұрын ашылғанды қайталамаймыз
      begin
        perform cf_make_tasks(p_session, i);
      exception when others then null; -- тапсырмасы жоқ слайд
      end;
    end if;
  end loop;
end $$;
revoke all on function cf_open_all_tasks(uuid) from public, anon, authenticated;

create or replace function public.cf_set_rule(p_session uuid, p_rule text, p_on boolean)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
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
  elsif p_rule = 'self' then
    update cf_sessions set self_paced = p_on where id = p_session;
    if p_on then
      update cf_sessions set student_nav = true where id = p_session;
      if (select status from cf_sessions where id = p_session) = 'live' then perform cf_open_all_tasks(p_session); end if;
    end if;
  else raise exception 'Белгісіз ереже'; end if;
end $function$;

create or replace function public.cf_ahead_ok(p_task uuid)
 returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select s.self_paced or t.slide_index <= s.current_slide or cf_teaches(t.session_id)
      or coalesce((select p.ahead_ok from cf_participants p where p.session_id = t.session_id and p.student_id = auth.uid()), -1) >= t.slide_index
  from cf_tasks t join cf_sessions s on s.id = t.session_id where t.id = p_task $function$;

create or replace function public.cf_slide_at(p_session uuid, p_index integer)
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare s cf_sessions; sl jsonb; chk jsonb; ok int;
begin
  select * into s from cf_sessions where id = p_session;
  if s.id is null or not (cf_teaches(p_session) or cf_in(p_session)) then raise exception 'Құқығыңыз жоқ'; end if;
  if not cf_teaches(p_session) then
    select ahead_ok into ok from cf_participants where session_id = p_session and student_id = auth.uid();
    if not (p_index >= 0 and (s.self_paced or (s.student_nav and p_index <= s.current_slide) or p_index <= coalesce(ok, -1))) then raise exception 'Мұғалім рұқсат бермеген'; end if;
  end if;
  select slides -> p_index into sl from cf_session_private where session_id = p_session;
  if sl is null then return null; end if;
  sl := cf_strip_slide(sl, false);
  if jsonb_typeof(sl->'tests') = 'array' then
    select coalesce(jsonb_agg(jsonb_build_object(
      'input', coalesce(t->>'input',''),
      'label', coalesce(t->>'label',''),
      'hidden', coalesce((t->>'hidden')::boolean, false),
      'out', case when coalesce((t->>'hidden')::boolean, false) then null else t->>'out' end,
      'h', encode(sha256(convert_to(cf_norm(t->>'out'), 'UTF8')), 'hex'))), '[]'::jsonb)
    into chk from jsonb_array_elements(sl->'tests') t;
    sl := (sl - 'tests') || jsonb_build_object('checks', chk);
  end if;
  return jsonb_build_object('index', p_index, 'slide', sl);
end $function$;

-- өз бетімен режимде мұғалім слайд ауыстырса да тапсырмалар жабылмайды
create or replace function public.cf_goto(p_session uuid, p_index integer)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare s cf_sessions; ni int; at cf_tasks;
begin
  if not cf_teaches(p_session) then raise exception 'Құқығыңыз жоқ'; end if;
  select * into s from cf_sessions where id = p_session for update;
  ni := greatest(0, least(p_index, s.slide_count - 1));
  if s.active_task_id is not null and not s.self_paced then
    select * into at from cf_tasks where id = s.active_task_id;
    if at.id is not null and at.slide_index <> ni then
      perform cf_close_task(at.id);
      update cf_sessions set active_task_id = null where id = p_session;
    end if;
  end if;
  update cf_sessions set current_slide = ni where id = p_session;
end $function$;

create or replace function public.cf_open_task(p_session uuid, p_index integer default null::integer)
 returns cf_tasks language plpgsql security definer set search_path to 'public'
as $function$
declare s cf_sessions; t cf_tasks; idx int; old uuid;
begin
  if not cf_teaches(p_session) then raise exception 'Құқығыңыз жоқ'; end if;
  select * into s from cf_sessions where id = p_session for update;
  if s.status <> 'live' then raise exception 'Сабақ аяқталған'; end if;
  idx := coalesce(p_index, s.current_slide);
  for old in select x.id from cf_tasks x where x.session_id = p_session and x.status = 'open' and x.closes_at is not null and x.closes_at <= now() loop
    perform cf_close_task(old);
  end loop;
  select * into t from cf_tasks x where x.session_id = p_session and x.slide_index = idx and x.status = 'open' order by x.level nulls first, x.variant limit 1;
  if s.active_task_id is not null and not s.self_paced and not exists (select 1 from cf_tasks x where x.id = s.active_task_id and (x.closes_at > now() or x.slide_index = idx)) then
    perform cf_close_task(s.active_task_id);
  end if;
  if t.id is null then t := cf_make_tasks(p_session, idx); end if;
  update cf_sessions set active_task_id = t.id where id = p_session;
  return t;
end $function$;
