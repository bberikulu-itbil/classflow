-- A double click on «Жіберу» sent the same answer twice; the second call counted as a resend and cut the task to 80% (075).
-- Now the same answer to the same task is not stored again: cf_submit returns the row already there.
-- (The student screen also blocks a second send while the first is on its way.)
-- Patched into the live definition (as 091 does), so the changes of 075/091 and later stay.
do $patch$
declare d text := pg_get_functiondef('public.cf_submit(uuid, text, jsonb)'::regprocedure);
  anchor text := 'if length(trim(a)) = 0 then raise exception ''Жауап бос''; end if;';
begin
  if position('-- 102 same answer once' in d) > 0 then return; end if; -- already patched
  if position(anchor in d) = 0 then raise exception 'cf_submit patch 102: text not found'; end if;
  d := replace(d, anchor, anchor || chr(10) ||
    '  -- 102 same answer once: a double click or a resend of what is already in keeps the first answer (no 80% resend)' || chr(10) ||
    '  select * into mine from cf_submissions where task_id = p_task and student_id = auth.uid() and answer = a;' || chr(10) ||
    '  if found then return mine; end if;');
  execute d;
end $patch$;
