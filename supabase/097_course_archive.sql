-- Migration 097: a course can be archived. An archived course is closed to students everywhere cf_course_open is asked
-- (course list, lessons, exams); the teacher finds it under «Архив» in the course list and can bring it back. Nothing is deleted.
alter table cf_curr_courses add column if not exists archived_at timestamptz;

create or replace function cf_course_open(c cf_curr_courses) returns boolean
language sql stable security definer set search_path = public as $$
  select c.archived_at is null and c.shared and c.school_id = my_school() and (is_staff() or case c.audience
    when 'all' then true
    when 'classes' then (select p.class_id from profiles p where p.id = auth.uid()) = any(c.audience_ids)
    when 'students' then auth.uid() = any(c.audience_ids)
    else c.grade is null or c.grade = (select cl.grade from profiles p join classes cl on cl.id = p.class_id where p.id = auth.uid())
  end) $$;
