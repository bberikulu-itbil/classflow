// Writes supabase/109_bjb_10.sql from src/exam/bank/bjb10.ts: the grade 10 БЖБ «Бағдарламалау» (20 points) and ТЖБ (30 points).
// Keys of the Python parts are computed here by running the teacher's solution in python3, as the exam builder does on saving. Run: node scripts/gen-bjb-10-sql.mjs
import { build } from 'esbuild'; import { writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
const out = `${tmpdir()}/bjb10-gen.mjs`;
await build({ stdin: { contents: "export * from './src/exam/bank/bjb10'; export { withKeys, toSlides, problems, partsView } from './src/exam/model';", resolveDir: '.', loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { BJB10, BJB10_TR, TJB10, TJB10_TR, withKeys, toSlides, problems, partsView } = await import(out);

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

const eng = {
  sql: async () => { throw new Error('no SQL parts here'); },
  py: async code => { try { return execFileSync('python3', ['-I', '-'], { input: code, encoding: 'utf8', timeout: 10000 }); } catch (e) { return `Қате: ${e.stderr || e.message}`; } },
};

const q = s => { if (s.includes('$bj$')) throw new Error('dollar tag clash'); return `$bj$${s}$bj$`; };
const specs = [
  { gen: 'bjb10-prog-2026-12', exam: BJB10, tr: BJB10_TR, points: 20, subject: 'БЖБ', modules: ['3-тарау. Бағдарламалау'] },
  { gen: 'tjb10-q2-2026-12', exam: TJB10, tr: TJB10_TR, points: 30, subject: 'ТЖБ', modules: ['Тоқсандық жиынтық бағалау (ТЖБ)', '3-тарау. Бағдарламалау'] },
].map(s => ({ ...s, course: 'Informatics 10th grade', grade: 10, like: 'info10-py-%' }));
const blocks = [];
for (const s of specs) {
  const p = problems(s.exam); if (p.length) throw new Error(`${s.gen}: ${p.join('; ')}`);
  const { exam, bad } = await withKeys(s.exam, eng); if (bad.length) throw new Error(`${s.gen}: no key for ${bad.join('; ')}`);
  const slides = translate(exam, toSlides(exam), s.tr), total = slides.reduce((a, x) => a + x.points, 0);
  if (total !== s.points) throw new Error(`${s.gen}: ${total} points, not ${s.points}`);
  // like the earlier exams: the builder reopens it from the slides (fromSlides keeps the computed keys)
  const plan = { gen: s.gen, exam: { minutes: exam.minutes } };
  console.log(s.gen, slides.map(x => `${x.title}: ${x.points} б, keys ${JSON.stringify(x.xvariants[0].parts.map(k => k.accept))}`).join('\n  '));
  blocks.push(`  -- ${exam.title}
  select c.id, c.owner_id, c.school_id into v_course, v_owner, v_school from public.cf_curr_courses c where c.title = ${q(s.course)} and c.grade = ${s.grade} order by c.created_at limit 1;
  if v_course is null then raise exception 'Курс табылмады: ${s.course}'; end if;
  select id into v_module from public.cf_curr_modules where course_id = v_course and title in (${s.modules.map(q).join(', ')}) order by array_position(array[${s.modules.map(q).join(', ')}]::text[], title) limit 1;
  if v_module is null then select cl.module_id into v_module from public.cf_curr_lessons cl join public.cf_lessons l on l.id = cl.lesson_id join public.cf_curr_modules m on m.id = cl.module_id
    where m.course_id = v_course and l.plan->>'gen' like ${q(s.like)} group by cl.module_id order by count(*) desc limit 1; end if;
  if v_module is null then raise exception 'Модуль табылмады: ${s.modules[0]}'; end if;
  v_lesson := null; v_plan := ${q(JSON.stringify(plan))}::jsonb; v_slides := ${q(JSON.stringify(slides))}::jsonb;
  select id into v_lesson from public.cf_lessons where plan->>'gen' = ${q(s.gen)} limit 1;
  if v_lesson is null then
    insert into public.cf_lessons (school_id, owner_id, title, subject, plan, slides, terms)
    values (v_school, v_owner, ${q(exam.title)}, ${q(s.subject)}, v_plan, v_slides, '[]'::jsonb) returning id into v_lesson;
    insert into public.cf_curr_lessons (lesson_id, module_id, position, exam)
    values (v_lesson, v_module, (select coalesce(max(position), -1) + 1 from public.cf_curr_lessons where module_id = v_module), true);
  else
    update public.cf_lessons set title = ${q(exam.title)}, plan = v_plan, slides = v_slides, updated_at = now() where id = v_lesson;
  end if;`);
}
writeFileSync('supabase/109_bjb_10.sql', `-- Migration 109 (data): grade 10 exams of 20 Dec 2026: БЖБ ch.3 «Бағдарламалау» (20 points: test, matching, short answer,
-- Python practical, 5 points each, levels 6/8/6) and the term ТЖБ (ch.2 + 3.1–3.5, 30 points: 5 tasks × 6, levels 9/12/9).
-- GENERATED by scripts/gen-bjb-10-sql.mjs from src/exam/bank/bjb10.ts. Idempotent: the lessons are found again by plan->>'gen';
-- new ones go to the end of their module (ch.3 / the ТЖБ module) as exams. Re-running updates the text and keys, never the module place.
do $bjb$
declare v_course uuid; v_owner uuid; v_school uuid; v_module uuid; v_lesson uuid; v_plan jsonb; v_slides jsonb;
begin
${blocks.join('\n\n')}
end;
$bjb$;
`);
console.log('written supabase/109_bjb_10.sql');
