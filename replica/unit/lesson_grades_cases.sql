\set ON_ERROR_STOP 0
\pset pager off
insert into schools values ('a0000000-0000-0000-0000-000000000001');
insert into classes values ('c0000000-0000-0000-0000-000000000007','a0000000-0000-0000-0000-000000000001','7B');
insert into profiles values
 ('10000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001','Мұғалім','teacher',null,null,null),
 ('10000000-0000-0000-0000-000000000002','a0000000-0000-0000-0000-000000000001','Басқа мұғалім','teacher',null,null,null),
 ('20000000-0000-0000-0000-000000000011','a0000000-0000-0000-0000-000000000001','Айдар','student','c0000000-0000-0000-0000-000000000007',null,null),
 ('20000000-0000-0000-0000-000000000012','a0000000-0000-0000-0000-000000000001','Дана','student','c0000000-0000-0000-0000-000000000007',null,null),
 ('20000000-0000-0000-0000-000000000013','a0000000-0000-0000-0000-000000000001','Ерлан келмеген','student','c0000000-0000-0000-0000-000000000007',null,null),
 ('20000000-0000-0000-0000-000000000014','a0000000-0000-0000-0000-000000000001','Шығып кеткен','student','c0000000-0000-0000-0000-000000000007',now(),null),
 ('20000000-0000-0000-0000-000000000015','a0000000-0000-0000-0000-000000000001','Қонақ басқа сынып','student',null,null,null);
insert into cf_lessons values ('40000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001');
insert into cf_sessions (id, lesson_id, school_id, teacher_id, class_id) values
 ('50000000-0000-0000-0000-000000000001','40000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000007');
insert into cf_tasks (session_id, points) select '50000000-0000-0000-0000-000000000001', p from unnest(array[5,5,10]) p; -- max 20
insert into cf_participants (session_id, student_id, full_name) values
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011','Айдар ескі аты'),
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000012','Дана'),
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000015','Қонақ басқа сынып');
insert into cf_scores (session_id, student_id, points) values
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',10),
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',8),
 ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000012',9);

\echo '== as teacher, NO scale yet: auto null, grade_max 10'
set role authenticated; set request.jwt.claim.sub = '10000000-0000-0000-0000-000000000001';
select full_name, attended, points, max_points, auto_grade, grade, grade_max from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001');
\echo '== save a lesson scale 0->1, 5->4, 10->6, 15->8, 18->10 (grade_max 10); expect Айдар 18->10, Дана 9->4, Ерлан absent null, Қонақ 0->1'
select id is not null saved from cf_save_scale('40000000-0000-0000-0000-000000000001', '[{"min":0,"grade":1},{"min":5,"grade":4},{"min":10,"grade":6},{"min":15,"grade":8},{"min":18,"grade":10}]', 10);
select full_name, attended, points, max_points, auto_grade, manual_grade, grade, note from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001');
\echo '== override Дана to 8 with note, set absent Ерлан to 6'
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000012',8,'  Тәртібі жақсы, белсенді  ');
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000013',6,'Ауырып қалды, ауызша жауап берді');
select full_name, auto_grade, manual_grade, grade, note, changed_at is not null changed from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001');
\echo '== errors: grade 11, removed-from-class student with other class, stranger'
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000012',11,'');
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000002',5,'');
\echo '== direct write must fail (no write policy/grant)'
insert into cf_lesson_grades (session_id, student_id, manual_grade) values ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',10);
update cf_lesson_grades set manual_grade = 10;
\echo '== teacher default scale with grade_max 5 does not apply (lesson scale wins); switch lesson scale to grade_max 5 -> 8 rejected, 5 ok'
select grade_max from cf_save_scale('40000000-0000-0000-0000-000000000001', '[{"min":0,"grade":2},{"min":10,"grade":4},{"min":18,"grade":5}]', 5);
select full_name, auto_grade, manual_grade, grade, grade_max from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001');
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',8,'');
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',5,'ok');
select cf_save_scale('40000000-0000-0000-0000-000000000001', '[{"min":0,"grade":1},{"min":5,"grade":4},{"min":10,"grade":6},{"min":15,"grade":8},{"min":18,"grade":10}]', 10) is not null back_to_10;
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',null);
\echo '== clear Дана override -> back to auto'
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000012',null);
select full_name, auto_grade, manual_grade, grade from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001') where full_name='Дана';
\echo '== other teacher: sheet empty, set denied, table empty'
set request.jwt.claim.sub = '10000000-0000-0000-0000-000000000002';
select count(*) sheet_rows from cf_lesson_grade_sheet('50000000-0000-0000-0000-000000000001');
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',2,'');
select count(*) visible from cf_lesson_grades;
\echo '== student: denied'
set request.jwt.claim.sub = '20000000-0000-0000-0000-000000000011';
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',10,'');
select count(*) visible from cf_lesson_grades;
\echo '== anon: no execute'
reset request.jwt.claim.sub; set role anon;
select cf_set_lesson_grade('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000011',10,'');
reset role;
\echo '== stored rows (owner view): changed_by set by server'
select student_id, manual_grade, note, changed_by from cf_lesson_grades;
