-- Exam tasks of several parts (templateId 'parts'): written answers, choices and checks on a spreadsheet, an SQL
-- database or Python code. The student's browser sends, for such a task, a JSON string {"a": [token per part], "w": work};
-- each token is compared with the variant's key (xvariants[v].parts[k].accept) and the part's points (pts) are given.
-- The detail row keeps the points of every part ('parts'). Everything else is scored as before (073, 075).
create or replace function public.cf_exam_submit(p_lesson uuid, p_answers jsonb)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare l cf_lessons; e cf_exams; s jsonb; i int := 0; n int; key text; a text; pts int; got int := 0; mx int := 0; ok boolean; det jsonb := '[]';
  acc jsonb; part int; hit int; j int; vl text; xv jsonb; ans jsonb; tok text; w int; pd jsonb;
begin
  if jsonb_typeof(p_answers) <> 'object' then raise exception 'Жауап пішімі қате'; end if;
  select * into e from cf_exams x where x.lesson_id = p_lesson and x.opens_at <= now() and (x.closes_at is null or x.closes_at > now() - interval '30 seconds')
    and (x.class_id is null or x.class_id = (select p.class_id from profiles p where p.id = auth.uid()))
    and exists (select 1 from cf_curr_lessons cl join cf_curr_modules m on m.id = cl.module_id join cf_curr_courses cc on cc.id = m.course_id
                where cl.lesson_id = p_lesson and cl.exam and cf_course_open(cc))
  order by x.opens_at desc limit 1;
  if e.id is null then raise exception 'Емтихан жабық'; end if;
  if exists (select 1 from cf_exam_results r where r.exam_id = e.id and r.student_id = auth.uid()) then raise exception 'Емтихан тапсырылған'; end if;
  select * into l from cf_lessons where id = p_lesson;
  for s in select x from jsonb_array_elements(coalesce(l.slides, '[]'::jsonb)) x loop
    pts := coalesce((s->>'points')::int, 1); a := left(trim(coalesce(p_answers->>i::text, '')), 2000); key := null; ok := null; part := null; vl := null; pd := null;
    if s->>'type' = 'quiz' then
      if jsonb_typeof(s->'qvariants') = 'array' and jsonb_array_length(s->'qvariants') > 0 then
        n := jsonb_array_length(s->'qvariants'); vl := chr(65 + cf_exam_pick(auth.uid(), p_lesson, i, n)); key := s->'qvariants'->(ascii(vl) - 65)->>'answer';
      else key := s->>'answer'; end if;
      if key is not null then ok := (a = key); end if;
    elsif s->>'type' = 'task' and s->>'templateId' = 'parts' and jsonb_typeof(s->'xvariants') = 'array' and jsonb_array_length(s->'xvariants') > 0 then
      n := jsonb_array_length(s->'xvariants'); vl := chr(65 + cf_exam_pick(auth.uid(), p_lesson, i, n)); xv := s->'xvariants'->(ascii(vl) - 65);
      begin ans := (left(coalesce(p_answers->>i::text, ''), 60000))::jsonb; exception when others then ans := null; end;
      pts := 0; part := 0; pd := '[]';
      for j in 0 .. coalesce(jsonb_array_length(xv->'parts'), 0) - 1 loop
        w := coalesce((xv->'parts'->j->>'pts')::int, 1); pts := pts + w;
        tok := case when jsonb_typeof(ans->'a') = 'array' then left(coalesce(ans->'a'->>j, ''), 4000) else '' end;
        if exists (select 1 from jsonb_array_elements_text(coalesce(xv->'parts'->j->'accept', '[]'::jsonb)) x
                   where x <> '' and replace(lower(trim(x)), ' ', '') = replace(lower(trim(tok)), ' ', '')) then
          part := part + w; pd := pd || to_jsonb(w);
        else pd := pd || to_jsonb(0); end if;
      end loop;
      ok := part = pts;
    elsif s->>'type' = 'task' and jsonb_typeof(s->'xvariants') = 'array' and jsonb_array_length(s->'xvariants') > 0 then
      n := jsonb_array_length(s->'xvariants'); vl := chr(65 + cf_exam_pick(auth.uid(), p_lesson, i, n)); acc := s->'xvariants'->(ascii(vl) - 65)->'accept';
      ok := exists (select 1 from jsonb_array_elements_text(acc) x where replace(lower(trim(x)), ' ', '') = replace(lower(a), ' ', ''));
      if coalesce((s->>'partial')::boolean, false) and not ok then
        key := upper(acc->>0); hit := 0;
        for j in 1 .. length(key) loop if upper(substr(replace(a, ' ', ''), j, 1)) = substr(key, j, 1) then hit := hit + 1; end if; end loop;
        part := (pts * hit) / greatest(length(key), 1);
      end if;
    elsif s->>'type' = 'task' and jsonb_array_length(coalesce(s->'accept', '[]'::jsonb)) > 0 then
      ok := exists (select 1 from jsonb_array_elements_text(s->'accept') x where lower(trim(x)) = lower(a));
    end if;
    if ok is not null then
      mx := mx + pts; part := case when ok then pts else coalesce(part, 0) end; got := got + part;
      det := det || jsonb_build_array(jsonb_strip_nulls(jsonb_build_object('i', i, 'ok', ok, 'pts', part, 'max', pts, 'v', vl, 'parts', pd)));
    end if;
    i := i + 1;
  end loop;
  insert into cf_exam_results(exam_id, school_id, lesson_id, student_id, answers, detail, points, max_points)
    values (e.id, e.school_id, p_lesson, auth.uid(), p_answers, det, got, mx);
  return case when e.hide_score then jsonb_build_object('hidden', true) else jsonb_build_object('points', got, 'max', mx) end;
end $function$;
