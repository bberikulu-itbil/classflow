// Check of supabase/104_grade_scales.sql in PGlite: validation, RLS, the points -> grade maths and cf_session_scaled.
// Run from a folder that has @electric-sql/pglite: node grade_scales_rls.mjs <path to 104_grade_scales.sql>
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';
const db = new PGlite();
await db.exec(`
 create schema auth; create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
 create role anon; create role authenticated;
 create table schools(id uuid primary key default gen_random_uuid());
 create table profiles(id uuid primary key, school_id uuid references schools(id), role text);
 create table cf_lessons(id uuid primary key, school_id uuid references schools(id), owner_id uuid references profiles(id), title text);
 create table cf_sessions(id uuid primary key, school_id uuid, lesson_id uuid references cf_lessons(id), teacher_id uuid);
 create table cf_participants(session_id uuid references cf_sessions(id), student_id uuid references profiles(id), primary key (session_id, student_id));
 create table cf_scores(id bigint generated always as identity, session_id uuid references cf_sessions(id), student_id uuid, points int);
 create function my_school() returns uuid language sql stable security definer as $$ select school_id from profiles where id = auth.uid() $$;
 create function is_staff() returns boolean language sql stable security definer as $$ select coalesce((select role <> 'student' from profiles where id = auth.uid()), false) $$;
 grant usage on schema public to authenticated, anon; grant usage on schema auth to authenticated, anon;
 grant select on profiles, schools, cf_lessons, cf_sessions, cf_participants, cf_scores to authenticated; grant execute on all functions in schema public to authenticated;
 insert into schools values ('00000000-0000-0000-0000-0000000000a1'),('00000000-0000-0000-0000-0000000000a2');
 insert into profiles values ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-0000000000a1','teacher'),
   ('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-0000000000a1','teacher'),
   ('00000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-0000000000a1','student'),
   ('00000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-0000000000a2','teacher'),
   ('00000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-0000000000a1','student'),
   ('00000000-0000-0000-0000-000000000006','00000000-0000-0000-0000-0000000000a1','student');
 insert into cf_lessons values ('00000000-0000-0000-0000-0000000000e1','00000000-0000-0000-0000-0000000000a1','00000000-0000-0000-0000-000000000002','Циклдер'),
   ('00000000-0000-0000-0000-0000000000e2','00000000-0000-0000-0000-0000000000a2','00000000-0000-0000-0000-000000000004','Other school'),
   ('00000000-0000-0000-0000-0000000000e3','00000000-0000-0000-0000-0000000000a1','00000000-0000-0000-0000-000000000001','Айнымалылар');
 insert into cf_sessions values ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-0000000000a1','00000000-0000-0000-0000-0000000000e1','00000000-0000-0000-0000-000000000001'),
   ('00000000-0000-0000-0000-0000000000f3','00000000-0000-0000-0000-0000000000a1','00000000-0000-0000-0000-0000000000e3','00000000-0000-0000-0000-000000000001');
 insert into cf_participants values ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000003'),('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000005'),
   ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000006'),('00000000-0000-0000-0000-0000000000f3','00000000-0000-0000-0000-000000000003');
 insert into cf_scores(session_id, student_id, points) values ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000003',20),
   ('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000003',12),('00000000-0000-0000-0000-0000000000f1','00000000-0000-0000-0000-000000000005',52);`);
const sql = fs.readFileSync(process.argv[2], 'utf8');
await db.exec(sql); await db.exec(sql); console.log('migration runs twice: ok');
const as = async (u, q, p = []) => { await db.exec(`reset role; select set_config('request.jwt.claim.sub','${u}',false); set role authenticated;`); try { return (await db.query(q, p)).rows; } catch (e) { return 'ERR: ' + e.message.split('\n')[0]; } finally { await db.exec('reset role'); } };
const T1 = '00000000-0000-0000-0000-000000000001', T2 = '00000000-0000-0000-0000-000000000002', S = '00000000-0000-0000-0000-000000000003', T4 = '00000000-0000-0000-0000-000000000004', S5 = '00000000-0000-0000-0000-000000000005', S6 = '00000000-0000-0000-0000-000000000006';
const L1 = '00000000-0000-0000-0000-0000000000e1', L2 = '00000000-0000-0000-0000-0000000000e2', L3 = '00000000-0000-0000-0000-0000000000e3', F1 = '00000000-0000-0000-0000-0000000000f1', F3 = '00000000-0000-0000-0000-0000000000f3';
let bad = 0; const expect = (n, v, ok) => { const pass = ok(v); if (!pass) bad++; console.log((pass ? 'PASS ' : 'FAIL ') + n.padEnd(58), JSON.stringify(v)); };
const isErr = v => typeof v === 'string' && v.startsWith('ERR'), rows = n => v => Array.isArray(v) && v.length === n, errHas = t => v => isErr(v) && v.includes(t);
// the teacher's example: 20-29 -> 5, 30-34 -> 6, 35-49 -> 8, 50+ -> 10 (below 20 split 1..4)
const EX = JSON.stringify([{ min: 0, grade: 1 }, { min: 5, grade: 2 }, { min: 10, grade: 3 }, { min: 15, grade: 4 }, { min: 20, grade: 5 }, { min: 30, grade: 6 }, { min: 35, grade: 8 }, { min: 50, grade: 10 }]);
const save = (u, lesson, bands, gmax = 10) => as(u, `select id, lesson_id, grade_max from cf_save_scale($1, $2::jsonb, $3)`, [lesson, bands, gmax]);

expect('teacher saves a lesson scale', await save(T1, L1, EX), rows(1));
expect('saving again replaces it (still one row)', (await save(T1, L1, EX), await as(T1, 'select id from cf_grade_scales where lesson_id is not null')), rows(1));
expect('teacher saves a default scale', await save(T1, null, '[{"min":0,"grade":2},{"min":10,"grade":7}]'), rows(1));
expect('a second default replaces the first', (await save(T1, null, '[{"min":0,"grade":3}]'), await as(T1, 'select bands from cf_grade_scales where lesson_id is null')), v => rows(1)(v) && v[0].bands[0].grade === 3);
expect('scale on a colleague\'s lesson of my school ok', await save(T1, L3, EX), rows(1));
expect('scale on a lesson of another school denied', await save(T1, L2, EX), isErr);
expect('student cannot save a scale', await save(S, L1, EX), isErr);
expect('insert as someone else denied', await as(T2, `insert into cf_grade_scales(owner_id, school_id, lesson_id, bands) values ($1, $2, null, '[{"min":0,"grade":1}]') returning id`, [T1, '00000000-0000-0000-0000-0000000000a1']), isErr);
expect('first band not at 0 denied', await save(T2, L1, '[{"min":5,"grade":1}]'), errHas('0 ұпайдан'));
expect('falling mins denied', await save(T2, L1, '[{"min":0,"grade":1},{"min":10,"grade":2},{"min":10,"grade":3}]'), errHas('өсу'));
expect('falling grades denied', await save(T2, L1, '[{"min":0,"grade":5},{"min":10,"grade":4}]'), errHas('төмен'));
expect('grade 11 on a 10 scale denied', await save(T2, L1, '[{"min":0,"grade":11}]'), errHas('1–10'));
expect('grade 0 denied', await save(T2, L1, '[{"min":0,"grade":0}]'), isErr);
expect('half grade denied', await save(T2, L1, '[{"min":0,"grade":4.5}]'), errHas('бүтін'));
expect('empty list denied', await save(T2, L1, '[]'), isErr);
expect('not a list denied', await save(T2, L1, '{"min":0}'), isErr);
expect('band without grade denied', await save(T2, L1, '[{"min":0}]'), isErr);
expect('grade_max 5 scale ok', await save(T2, L1, '[{"min":0,"grade":2},{"min":8,"grade":5}]', 5), rows(1));
expect('colleague sees only own rows', await as(T2, 'select lesson_id from cf_grade_scales'), rows(1));
expect('student sees 0 rows', await as(S, 'select id from cf_grade_scales'), rows(0));
expect('teacher of other school sees 0 rows', await as(T4, 'select id from cf_grade_scales'), rows(0));
expect('colleague update touches 0', await as(T2, `update cf_grade_scales set grade_max = 20 where owner_id = $1 returning id`, [T1]), rows(0));
expect('colleague delete touches 0', await as(T2, `delete from cf_grade_scales where owner_id = $1 returning id`, [T1]), rows(0));
expect('moving my row to another school denied', await as(T1, `update cf_grade_scales set school_id = $1 where lesson_id = $2 returning id`, ['00000000-0000-0000-0000-0000000000a2', L1]), isErr);
expect('anon has no access', await (async () => { await db.exec('reset role; set role anon;'); try { return (await db.query('select 1 from cf_grade_scales')).rows } catch (e) { return 'ERR: ' + e.message.split('\n')[0] } finally { await db.exec('reset role') } })(), isErr);

// maths
const g = async pts => (await as(T1, `select cf_bands_grade($1::jsonb, $2) g`, [EX, pts]))[0].g;
const want = [[0, 1], [4, 1], [5, 2], [19, 4], [20, 5], [29, 5], [30, 6], [34, 6], [35, 8], [49.5, 8], [50, 10], [55, 10], [500, 10]];
for (const [p, w] of want) expect(`${p} points -> ${w}`, await g(p), v => v === w);
expect('null points -> null', await g(null), v => v === null);

// effective scale: own lesson scale wins, else own default, else none
expect('lesson scale wins over the default', await as(T1, 'select lesson_id from cf_lesson_scale($1)', [L1]), v => rows(1)(v) && v[0].lesson_id === L1);
await as(T1, 'delete from cf_grade_scales where lesson_id = $1', [L3]);
expect('no lesson scale -> the default', await as(T1, 'select lesson_id from cf_lesson_scale($1)', [L3]), v => rows(1)(v) && v[0].lesson_id === null);
expect('nothing set -> no scale', await as(T4, 'select id from cf_lesson_scale($1)', [L1]), rows(0));

// one session: points summed per participant, 0 for a participant with no scores
const sc = await as(T1, 'select student_id, points, grade, grade_max from cf_session_scaled($1) order by points', [F1]);
expect('session grades: three participants', sc, rows(3));
expect('no scores -> 0 points -> grade 1', sc[0], v => v.student_id === S6 && v.points === 0 && v.grade === 1);
expect('20 + 12 = 32 points -> 6', sc[1], v => v.student_id === S && v.points === 32 && v.grade === 6 && v.grade_max === 10);
expect('52 points -> 10', sc[2], v => v.student_id === S5 && v.points === 52 && v.grade === 10);
expect('session of a lesson with only a default uses it', await as(T1, 'select grade from cf_session_scaled($1)', [F3]), v => rows(1)(v) && v[0].grade === 3);
expect('another teacher gets grades from their own scale', await as(T2, 'select points, grade, grade_max from cf_session_scaled($1) order by points', [F1]), v => rows(3)(v) && v[0].grade === 2 && v[2].grade === 5 && v[2].grade_max === 5);
await as(T2, 'delete from cf_grade_scales');
expect('after deleting: grade null', await as(T2, 'select grade, scale_id from cf_session_scaled($1) limit 1', [F1]), v => rows(1)(v) && v[0].grade === null && v[0].scale_id === null);
expect('deleting a lesson deletes its scales', (await db.exec(`delete from cf_participants where session_id = '${F1}'; delete from cf_scores where session_id = '${F1}'; delete from cf_sessions where id = '${F1}'; delete from cf_lessons where id = '${L1}'`), (await db.query('select count(*)::int n from cf_grade_scales where lesson_id is not null')).rows), v => v[0].n === 0);
expect('cf_scale_grade(session, points) uses the lesson scale', await as(T1, 'select cf_scale_grade($1, 32) g', [F3]), v => v[0].g === 3);
expect('cf_scale_grade: no scale -> null', await as(T4, 'select cf_scale_grade($1, 32) g', [F3]), v => v[0].g === null);
expect('cf_scale_grade: null points -> null', await as(T1, 'select cf_scale_grade($1, null) g', [F3]), v => v[0].g === null);
console.log(bad ? bad + ' FAILED' : 'all pass'); process.exit(bad ? 1 : 0);
