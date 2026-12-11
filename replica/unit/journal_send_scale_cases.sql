-- Run on top of the real 104 (scale) and 105 (lesson grades) with their test stubs: grade_max 10 vs 5, hand mark above a shrunk maximum.
\pset pager off
\set F '''00000000-0000-0000-0000-0000000000f1'''
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false); set role authenticated;
\echo == A no scale: no auto grade; teacher sets S1=8, S2=6 by hand; send -> column max 10
select cf_set_lesson_grade(:F, '00000000-0000-0000-0000-000000000011', 8, ''), cf_set_lesson_grade(:F, '00000000-0000-0000-0000-000000000012', 6, '');
select (cf_send_lesson_grades(:F, 2026, 2) - 'assessment_id')::text;
select max_points from cf_assessments;
\echo == B lesson scale with grade_max 5 (0-9 ->2, 10-14 ->3, 15-17 ->4, 18+ ->5); clear overrides; send -> max 5, S1 5, S2 3
select cf_save_scale('00000000-0000-0000-0000-0000000000e1', '[{"min":0,"grade":2},{"min":10,"grade":3},{"min":15,"grade":4},{"min":18,"grade":5}]', 5) is not null saved;
select cf_set_lesson_grade(:F, '00000000-0000-0000-0000-000000000011', null, ''), cf_set_lesson_grade(:F, '00000000-0000-0000-0000-000000000012', null, '');
select full_name, auto_grade, grade, grade_max from cf_lesson_grade_sheet(:F);
select graded, differ from cf_lesson_journal_status(array[:F::uuid]);
select (cf_send_lesson_grades(:F, 2026, 2) - 'assessment_id')::text;
select a.max_points, p.full_name, m.points from cf_assessments a join cf_marks m on m.assessment_id=a.id join profiles p on p.id=m.student_id order by 2;
select differ from cf_lesson_journal_status(array[:F::uuid]);
\echo == C hand mark 9 typed in a 10-max column then scale shrinks: tested by raising scale back to 10, typing 9 for S3, then shrinking to 5 -> clear error
select cf_save_scale('00000000-0000-0000-0000-0000000000e1', '[{"min":0,"grade":2},{"min":18,"grade":10}]', 10) is not null;
select (cf_send_lesson_grades(:F, 2026, 2)->'max_points')::text max_now;
insert into cf_marks(assessment_id, student_id, points) select id, '00000000-0000-0000-0000-000000000013', 9 from cf_assessments;
select cf_save_scale('00000000-0000-0000-0000-0000000000e1', '[{"min":0,"grade":2},{"min":18,"grade":5}]', 5) is not null;
select cf_send_lesson_grades(:F, 2026, 2);
