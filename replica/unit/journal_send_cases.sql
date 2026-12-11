\set T1 '''00000000-0000-0000-0000-000000000001'''
\set T2 '''00000000-0000-0000-0000-000000000002'''
\set S1 '''00000000-0000-0000-0000-000000000011'''
\set F1 '''00000000-0000-0000-0000-0000000000f1'''
\pset pager off
\echo == 1 teacher sends lesson f1 (expect created, added 2: S1 9, S2 6.5; other-class and removed students skipped)
select set_config('request.jwt.claim.sub', :T1, false); set role authenticated;
select cf_send_lesson_grades(:F1, 2026, 2);
select a.title, a.kind, a.max_points, a.held_on, a.quarter, (a.sent_at is not null) sent, m.points, p.full_name from cf_assessments a join cf_marks m on m.assessment_id=a.id join profiles p on p.id=m.student_id order by p.full_name;
select session_id, title, graded, in_journal, differ from cf_lesson_journal_status(array[:F1::uuid]);
reset role;
\echo == 2 grade changes after send -> status differ 1; teacher types a mark for absent S3 in journal by hand
update cf_lesson_grade_final set grade = 10 where student_id = :S1;
select set_config('request.jwt.claim.sub', :T1, false); set role authenticated;
insert into cf_marks(assessment_id, student_id, points) select id, '00000000-0000-0000-0000-000000000013', 5 from cf_assessments;
select graded, in_journal, differ from cf_lesson_journal_status(array[:F1::uuid]);
\echo == 3 resend (expect same column, changed 1, unchanged 1, S3 hand mark kept)
select cf_send_lesson_grades(:F1, 2026, 2);
select count(*) cols from cf_assessments;
select p.full_name, m.points from cf_marks m join profiles p on p.id=m.student_id order by 1;
select differ from cf_lesson_journal_status(array[:F1::uuid]);
\echo == 4 lesson without class -> error
select cf_send_lesson_grades('00000000-0000-0000-0000-0000000000f2', 2026, 2);
\echo == 5 colleague session / other teacher sends mine -> error
select cf_send_lesson_grades('00000000-0000-0000-0000-0000000000f3', 2026, 2);
reset role; select set_config('request.jwt.claim.sub', :T2, false); set role authenticated;
select cf_send_lesson_grades(:F1, 2026, 2);
select count(*) t2_sees_status from cf_lesson_journal_status(array[:F1::uuid]);
reset role;
\echo == 6 student and anon cannot send
select set_config('request.jwt.claim.sub', :S1, false); set role authenticated;
select cf_send_lesson_grades(:F1, 2026, 2);
reset role; set role anon;
select cf_send_lesson_grades(:F1, 2026, 2);
reset role;
\echo == 7 adopt hand-made column: delete link, make manual column with same title/day, send -> adopted, still 1 column
delete from cf_assessments;
insert into cf_assessments(school_id, owner_id, class_id, school_year, quarter, kind, title, held_on, max_points) values
 ('00000000-0000-0000-0000-0000000000a1', :T1, '00000000-0000-0000-0000-0000000000c1', 2026, 2, 'kb', 'ҚБ: 3.5 Шартты пішімдеу', '2026-12-11', 10);
select set_config('request.jwt.claim.sub', :T1, false); set role authenticated;
select cf_send_lesson_grades(:F1, 2026, 2)->>'created' created;
select count(*) cols, count(session_id) linked from cf_assessments;
reset role;
\echo == 8 deleting the session keeps the column
delete from cf_sessions where id = :F1;
select count(*) cols, count(session_id) linked from cf_assessments;
