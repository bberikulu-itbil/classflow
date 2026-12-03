// Checks the Informatics 10 chapter 3 lessons: every reference solution runs in python3 on its tests (and the starter compiles),
// the plan adds up to 45 minutes, each lesson has 4+ pictures and a simulation, and every textbook page has ru and en. Run: node scripts/check-info10-py.mjs
import { build } from 'esbuild'; import { tmpdir } from 'node:os'; import { execFileSync } from 'node:child_process';
const out = `${tmpdir()}/py10-check.mjs`;
await build({ entryPoints: ['src/lessons/info10py/index.ts'], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const { REFS, PY10_LESSONS } = await import(out);
const norm = x => String(x || '').replace(/\r/g, '').replace(/[ \t]+(?=\n|$)/g, '').replace(/^[ \n\t]+|[ \n\t]+$/g, ''); // as src/utils/pyodide norm
let bad = 0; const fail = m => { bad++; console.log('✗', m); };
for (const l of PY10_LESSONS) {
  const min = l.plan.stages.reduce((n, s) => n + s.min, 0), figs = l.slides.flatMap(s => s.figs || []).length;
  const sims = l.slides.filter(s => s.widget && s.widget.kind !== 'cpp').length, reads = l.slides.filter(s => s.read);
  if (min !== 45) fail(`${l.id}: ${min} min`); if (figs < 4) fail(`${l.id}: ${figs} pictures`); if (!sims) fail(`${l.id}: no simulation`);
  for (const s of reads) { const w = s.read.split(/\s+/).length; if (w < 150 || w > 420) fail(`${l.id} «${s.title}»: ${w} words`); if (!s.ru?.read || !s.en?.read) fail(`${l.id} «${s.title}»: ru/en missing`); }
  for (const s of l.slides) if (s.type !== 'title' && (!s.ru?.title || !s.en?.title)) fail(`${l.id} «${s.title}»: ru/en title missing`);
  for (const s of l.slides) if (s.type === 'code') try { execFileSync('python3', ['-I', '-c', `import ast; ast.parse(${JSON.stringify(s.starter)})`]); } catch { fail(`${l.id} «${s.title}»: starter does not parse`); }
  console.log(`${l.id}: ${l.slides.length} slides, ${figs} pictures, ${sims} simulation(s), ${reads.length} textbook pages, ${min} min`);
}
for (const r of REFS) {
  r.tests.forEach((t, i) => {
    let got; try { got = execFileSync('python3', ['-I', '-c', r.code], { input: t.input + '\n', timeout: 5000 }).toString(); } catch (e) { got = 'ERROR ' + e.message; }
    if (norm(got) !== norm(t.out)) fail(`${r.task} test ${i + 1}: expected ${JSON.stringify(t.out)}, got ${JSON.stringify(norm(got))}`);
  });
  console.log(`${r.task}: ${r.tests.length} tests ok`);
}
console.log(bad ? `${bad} problem(s)` : 'all good'); process.exit(bad ? 1 : 0);
