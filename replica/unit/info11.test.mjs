// Informatics 11 chapter 3 (src/lessons/info11): textbook pages long enough in 3 languages, every picture exists, answers recomputed.
// Run: node replica/unit/info11.test.mjs
import { build } from 'esbuild'; import assert from 'node:assert/strict'; import { existsSync } from 'node:fs';
await build({ entryPoints: ['src/lessons/info11/index.ts'], bundle: true, format: 'esm', outfile: '/tmp/info11.mjs', logLevel: 'error' });
const { HW11_LESSONS: L } = await import('/tmp/info11.mjs');
assert.equal(L.length, 7);
const words = s => s.split(/\s+/).filter(Boolean).length;
for (const l of L) {
  let figs = 0;
  for (const s of l.slides) {
    for (const a of [s.art, ...(s.figs || []).map(f => f.art)].filter(Boolean)) { assert.ok(existsSync(`public/lec/inf8-${a}.svg`), `${l.id}: missing picture ${a}`); figs++; }
    if (s.read) for (const t of [s.read, s.ru.read, s.en.read]) assert.ok(words(t) >= 150, `${l.id} «${s.title}»: ${words(t)} words`);
    if (s.levels) for (const lv of s.levels) for (const v of lv.variants) assert.ok(v.accept.every(a => a === a.toLowerCase().trim()), `${l.id}: accept must be lower-case`);
    if (s.xvariants) s.xvariants.forEach((v, i) => { const m = s.xtext[i].match; if (m) assert.equal(v.accept[0].length, m.left.length); });
  }
  if (!l.exam) assert.ok(figs >= 4, `${l.id}: ${figs} pictures`);
}
const lv = id => L.find(l => l.id === id).slides.find(s => s.levels).levels.map(x => x.variants[0].accept[0]);
const ppi = (w, h, d) => Math.round(Math.hypot(w, h) / d);
assert.deepEqual(lv('info11-hw-1'), ['1', String((16 - 4) / 3), String(Math.floor((32 - 6 - 8 - 4) / 3))]);
assert.deepEqual(lv('info11-hw-2'), ['parallels', '15', String(12 * 1024 / 2)]);
assert.deepEqual(lv('info11-hw-3'), ['a', String(ppi(1920, 1200, 10.1)), String(8000 / 640)]);
assert.deepEqual(lv('info11-hw-4'), [String(4000 * 3000 / 1e6), String((256 - 30) / 0.4), '9.8']);
assert.deepEqual(lv('info11-hw-5'), ['2007', '5', String(2018 - 1999)]);
assert.deepEqual(lv('info11-hw-6'), [String(12 * 8000 / 100 / 60), String(2 * 8000 / 50), String(3 * 8000 / 40 - 3 * 8000 / 400)]);
assert.equal(ppi(2360, 1640, 10.9), 264); assert.equal(ppi(2560, 1600, 10.1), 299);
console.log('info11 ok');
