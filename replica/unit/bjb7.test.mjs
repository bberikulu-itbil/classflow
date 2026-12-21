// The 7-grade БЖБ (migration 110): a student who does everything right gets 20/20 in kz, ru and en, every variant, scored as the
// demo run and cf_exam_submit score it; a near-miss (D2*0.9 without $F$2, a wrong rule threshold) loses those points.
// Run: node replica/unit/bjb7.test.mjs
import { build } from 'esbuild'; import { readFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import assert from 'node:assert/strict';
const out = `${tmpdir()}/bjb7-test.mjs`;
await build({ stdin: { contents: "export { tokens } from './src/exam/parts'; export { demoPaper, demoScore } from './src/curriculum/examDemo';", resolveDir: '.', loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { tokens, demoPaper, demoScore } = await import(out);
const sql = readFileSync('supabase/110_bjb_7.sql', 'utf8'), slides = JSON.parse(sql.match(/v_slides := \$bj\$(.*?)\$bj\$::jsonb/s)[1]);
const eng = { sql: async () => null, py: async () => '' };
const OVER = [10000, 16000, 20000];

async function run(lang, v, near = false) {
  const pick = [v, v, v, v], paper = demoPaper(slides, pick), answers = {};
  for (let i = 0; i < paper.length; i++) {
    const view = lang === 'kk' ? paper[i] : { ...paper[i], ...paper[i][lang] }, xv = slides[i].xvariants[v];
    const w = { p: xv.parts.map(p => p.accept[0]) };
    if (view.ws === 'sheet') {
      const cells = { ...view.grid.cells };
      for (let r = 2; r <= 6; r++) { cells[`D${r}`] = `=B${r}*C${r}`; cells[`E${r}`] = near ? `=D${r}*0.9` : `=D${r}*(1-$F$2)`; }
      cells.D7 = '=SUM(D2:D6)';
      Object.assign(w, { p: [], cells, fmt: Object.fromEntries('ABCDEF'.split('').map(c => [`${c}1`, { b: true }])),
        rules: [{ id: 'r', range: 'D2:D6', op: '>', v: String(near ? OVER[v] - 5000 : OVER[v]), bg: '#22c55e' }] });
    }
    answers[String(i)] = JSON.stringify({ a: await tokens(view, w, eng), w });
  }
  return demoScore(slides, pick, answers);
}
for (const lang of ['kk', 'ru', 'en']) for (const v of [0, 1, 2]) {
  assert.deepEqual(await run(lang, v), { points: 20, max: 20 }, `${lang} variant ${v + 1}`);
  const n = await run(lang, v, true); assert.ok(n.points <= 18, `${lang} variant ${v + 1} near-miss got ${n.points}`);
}
// every language has its own text for every variant of every task
for (const s of slides) for (const l of ['ru', 'en']) assert.equal(s[l].xtext.length, s.xtext.length);
console.log('bjb7: 20/20 in kk, ru, en for all 3 variants; near-misses lose points');
