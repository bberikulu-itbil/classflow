// Runs every reference solution of the «Олимпиада 7» C++ lectures on its tests through the cf-cpp edge function,
// and checks the lesson shape (stages add up to 45, 4+ pictures, a simulation, kk/ru text). Run: node scripts/check-olymp7-cpp.mjs
import { build } from 'esbuild'; import { tmpdir } from 'node:os';
const out = `${tmpdir()}/cpp7-check.mjs`;
await build({ entryPoints: ['src/lessons/olymp7/cpp/index.ts'], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const { REFS, CPP7_LESSONS } = await import(out);
const norm = x => String(x || '').replace(/\r/g, '').replace(/[ \t]+(?=\n|$)/g, '').replace(/^[ \n\t]+|[ \n\t]+$/g, ''); // same as src/utils/pyodide norm
let bad = 0;
const fail = m => { bad++; console.log('✗', m); };

for (const l of CPP7_LESSONS) {
  const min = l.plan.stages.reduce((n, s) => n + s.min, 0);
  const figs = l.slides.flatMap(s => s.figs || []).length;
  const sims = l.slides.filter(s => s.widget && s.widget.kind !== 'cpp').length;
  const reads = l.slides.filter(s => s.kind === 'explain' && s.read);
  if (min !== 45) fail(`${l.id}: ${min} min`);
  if (figs < 4) fail(`${l.id}: ${figs} pictures`);
  if (!sims) fail(`${l.id}: no simulation`);
  for (const s of reads) { const w = s.read.split(/\s+/).length; if (w < 150 || w > 420) fail(`${l.id} «${s.title}»: ${w} words`); if (!s.ru?.read) fail(`${l.id} «${s.title}»: no ru`); }
  for (const s of l.slides) if (s.type !== 'title' && !s.ru?.title) fail(`${l.id} «${s.title}»: no ru title`);
  console.log(`${l.id}: ${l.slides.length} slides, ${figs} pictures, ${sims} simulation(s), ${reads.length} textbook pages, ${min} min`);
}

const URL_ = 'https://tsaqxuutacgbeaaqzivv.supabase.co/functions/v1/cf-cpp';
for (const r of REFS) {
  const res = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: r.code, inputs: r.tests.map(t => t.input) }) }).then(x => x.json());
  if (res.compileError) { fail(`${r.task}: CE ${res.compileError}`); continue; }
  r.tests.forEach((t, i) => { const got = norm(res.runs?.[i]?.out); if (got !== norm(t.out)) fail(`${r.task} test ${i + 1}: expected ${JSON.stringify(t.out)}, got ${JSON.stringify(got)}`); });
  console.log(`${r.task}: ${r.tests.length} tests run`);
}
console.log(bad ? `${bad} problem(s)` : 'all good');
process.exit(bad ? 1 : 0);
