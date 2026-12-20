// Writes supabase/107_bjb_8_9.sql from src/exam/bank/bjb8_9.ts: the grade 8 «Электрондық кестелер» and grade 9 «Деректер қоры» БЖБ.
// Keys of the sheet and SQL parts are computed here from the teacher's solutions, as the exam builder does on saving. Run: node scripts/gen-bjb-8-9-sql.mjs
import { build } from 'esbuild'; import { writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
import initSqlJs from 'sql.js';
const out = `${tmpdir()}/bjb89-gen.mjs`;
await build({ stdin: { contents: "export * from './src/exam/bank/bjb8_9'; export { withKeys, toSlides, problems, partsView } from './src/exam/model';", resolveDir: '.', loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { BJB8, BJB9, BJB8_TR, BJB9_TR, withKeys, toSlides, problems, partsView } = await import(out);

/** Adds the `ru` / `en` blocks: the student's view of each task in that language (tr() swaps them in), same keys; `also` adds accepted answers. */
function translate(exam, slides, trs) {
  for (const [lang, tasks] of Object.entries(trs)) {
    if (tasks.length !== exam.tasks.length) throw new Error(`${lang}: ${tasks.length} tasks, not ${exam.tasks.length}`);
    tasks.forEach((tt, i) => {
      const v = exam.tasks[i].vars[0], s = slides[i];
      if (tt.parts.length !== v.parts.length) throw new Error(`${lang} task ${i + 1}: ${tt.parts.length} parts, not ${v.parts.length}`);
      const parts = v.parts.map((p, k) => { const x = tt.parts[k];
        if (x.options && x.options.length !== (p.options || []).length) throw new Error(`${lang} task ${i + 1}.${k + 1}: options differ`);
        return { ...p, text: x.text, ...(x.options ? { options: x.options } : {}) }; });
      s[lang] = { title: tt.title, xtext: [partsView({ ...v, q: tt.q, code: tt.code ?? v.code, grid: tt.grid ?? v.grid, parts })] };
      tt.parts.forEach((x, k) => { if (x.also) s.xvariants[0].parts[k].accept = [...new Set([...s.xvariants[0].parts[k].accept, ...x.also])]; });
    });
  }
  return slides;
}

const SQL = await initSqlJs();
const eng = {
  sql: async (setup, query) => { const db = new SQL.Database(); try { if (setup) db.run(setup); const r = db.exec(query); return r.length ? r[r.length - 1].values : []; } catch { return null; } finally { db.close(); } },
  py: async () => { throw new Error('no Python parts here'); },
};

const q = s => { if (s.includes('$bj$')) throw new Error('dollar tag clash'); return `$bj$${s}$bj$`; };
const specs = [
  { gen: 'bjb8-sheets-2026-12', exam: BJB8, tr: BJB8_TR, course: 'Informatics 8th grade', grade: 8, modules: ['Электрондық кестелер (3-тарау)'], like: 'inf8lab-%' },
  { gen: 'bjb9-db-2026-12', exam: BJB9, tr: BJB9_TR, course: 'Informatics 9th grade', grade: 9, modules: ['Деректер қоры', 'Деректер қоры (2-тарау)'], like: 'inf9db-%' },
];
const blocks = [];
for (const s of specs) {
  const p = problems(s.exam); if (p.length) throw new Error(`${s.gen}: ${p.join('; ')}`);
  const { exam, bad } = await withKeys(s.exam, eng); if (bad.length) throw new Error(`${s.gen}: no key for ${bad.join('; ')}`);
  const slides = translate(exam, toSlides(exam), s.tr), total = slides.reduce((a, x) => a + x.points, 0);
  if (total !== 20) throw new Error(`${s.gen}: ${total} points, not 20`);
  // like the earlier exams: the builder reopens it from the slides (fromSlides keeps the computed keys)
  const plan = { gen: s.gen, exam: { minutes: exam.minutes } };
  console.log(s.gen, slides.map(x => `${x.title}: ${x.points} б, keys ${JSON.stringify(x.xvariants[0].parts.map(k => k.accept))}`).join('\n  '));
  blocks.push(`  -- ${exam.title}
  select c.id, c.owner_id, c.school_id into v_course, v_owner, v_school from public.cf_curr_courses c where c.title = ${q(s.course)} and c.grade = ${s.grade} order by c.created_at limit 1;
  if v_course is null then raise exception 'Курс табылмады: ${s.course}'; end if;
  select id into v_module from public.cf_curr_modules where course_id = v_course and title in (${s.modules.map(q).join(', ')}) order by created_at limit 1;
  if v_module is null then select cl.module_id into v_module from public.cf_curr_lessons cl join public.cf_lessons l on l.id = cl.lesson_id join public.cf_curr_modules m on m.id = cl.module_id
    where m.course_id = v_course and l.plan->>'gen' like ${q(s.like)} group by cl.module_id order by count(*) desc limit 1; end if;
  if v_module is null then raise exception 'Модуль табылмады: ${s.modules[0]}'; end if;
  v_lesson := null; v_plan := ${q(JSON.stringify(plan))}::jsonb; v_slides := ${q(JSON.stringify(slides))}::jsonb;
  select id into v_lesson from public.cf_lessons where plan->>'gen' = ${q(s.gen)} limit 1;
  if v_lesson is null then
    insert into public.cf_lessons (school_id, owner_id, title, subject, plan, slides, terms)
    values (v_school, v_owner, ${q(exam.title)}, 'БЖБ', v_plan, v_slides, '[]'::jsonb) returning id into v_lesson;
    insert into public.cf_curr_lessons (lesson_id, module_id, position, exam)
    values (v_lesson, v_module, (select coalesce(max(position), -1) + 1 from public.cf_curr_lessons where module_id = v_module), true);
  else
    update public.cf_lessons set title = ${q(exam.title)}, plan = v_plan, slides = v_slides, updated_at = now() where id = v_lesson;
  end if;`);
}
writeFileSync('supabase/107_bjb_8_9.sql', `-- Migration 107 (data): БЖБ of 20 Dec 2026 as exams: grade 8 «Электрондық кестелер» (ch.3) and grade 9 «Деректер қоры» (ch.2).
-- 20 points each: test, matching, short answer, practical (sheet formulas / SQL queries), 5 points per task, levels 6/8/6.
-- GENERATED by scripts/gen-bjb-8-9-sql.mjs from src/exam/bank/bjb8_9.ts. Idempotent: the lessons are found again by plan->>'gen';
-- new ones go to the end of the chapter's module as exams. Re-running updates the text and keys, never the module place.
do $bjb$
declare v_course uuid; v_owner uuid; v_school uuid; v_module uuid; v_lesson uuid; v_plan jsonb; v_slides jsonb;
begin
${blocks.join('\n\n')}
end;
$bjb$;
`);
console.log('written supabase/107_bjb_8_9.sql');
