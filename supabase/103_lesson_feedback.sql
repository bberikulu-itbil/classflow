-- 103: lesson feedback on the summary («Қорытынды») slide: a mood (1 = hard, 2 = ok, 3 = great) and a short text.
-- One row per student per session; sending again replaces it. Only the student and the session's teacher read it.
create table if not exists public.cf_feedback (
  session_id uuid not null references public.cf_sessions(id) on delete cascade,
  student_id uuid not null,
  mood smallint not null check (mood between 1 and 3),
  body text not null default '' check (char_length(body) <= 1000),
  updated_at timestamptz not null default now(),
  primary key (session_id, student_id)
);
alter table public.cf_feedback enable row level security;
drop policy if exists cf_feedback_read on public.cf_feedback;
create policy cf_feedback_read on public.cf_feedback for select to authenticated
  using (student_id = auth.uid() or cf_teaches(session_id));
-- no insert/update policy: writes go through cf_send_feedback only

do $$ begin
  alter publication supabase_realtime add table public.cf_feedback;
exception when duplicate_object then null; end $$;

create or replace function public.cf_send_feedback(p_session uuid, p_mood int, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare s cf_sessions; b text := btrim(coalesce(p_body, ''));
begin
  select * into s from cf_sessions where id = p_session;
  if s.id is null or not cf_in(p_session) then raise exception 'Құқығыңыз жоқ'; end if;
  if p_mood is null or p_mood not between 1 and 3 then raise exception 'Бағаны таңда'; end if;
  if char_length(b) > 1000 then raise exception 'Пікір 1000 таңбадан аспасын'; end if;
  insert into cf_feedback(session_id, student_id, mood, body) values (p_session, auth.uid(), p_mood, b)
    on conflict (session_id, student_id) do update set mood = excluded.mood, body = excluded.body, updated_at = now();
end $$;
revoke all on function public.cf_send_feedback(uuid, int, text) from public, anon;
grant execute on function public.cf_send_feedback(uuid, int, text) to authenticated;
