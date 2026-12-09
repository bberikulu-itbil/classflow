-- Migration 101: lesson rule «focus» — watch students leaving the lesson page (another tab or window).
--   * cf_sessions.track_focus, on by default (the old behaviour), switched with cf_set_rule like the other rules.
--   * Off: cf_report_focus records nothing; switching off returns students marked "away" to "online".
alter table public.cf_sessions add column if not exists track_focus boolean not null default true;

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
  elsif p_rule = 'pair' then update cf_sessions set allow_pair = p_on where id = p_session;
  elsif p_rule = 'focus' then
    update cf_sessions set track_focus = p_on where id = p_session;
    if not p_on then update cf_participants set presence = 'online' where session_id = p_session and presence = 'away'; end if;
  elsif p_rule = 'self' then
    update cf_sessions set self_paced = p_on where id = p_session;
    if p_on then
      update cf_sessions set student_nav = true where id = p_session;
      if (select status from cf_sessions where id = p_session) = 'live' then perform cf_open_all_tasks(p_session); end if;
    end if;
  else raise exception 'Белгісіз ереже'; end if;
end $$;

create or replace function public.cf_report_focus(p_session uuid, p_kind text, p_ms integer default null)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not cf_in(p_session) then return; end if;
  if not exists (select 1 from cf_sessions where id = p_session and status = 'live' and track_focus) then return; end if;
  insert into cf_focus_events(session_id, student_id, kind, away_ms) values (p_session, auth.uid(), p_kind, p_ms);
  update cf_participants set last_seen_at = now(),
    presence = case p_kind when 'away' then 'away' when 'return' then 'online' else presence end,
    away_count = away_count + (case when p_kind = 'away' then 1 else 0 end),
    away_seconds = away_seconds + (case when p_kind = 'return' then coalesce(p_ms, 0) / 1000 else 0 end)
    where session_id = p_session and student_id = auth.uid();
end $$;
