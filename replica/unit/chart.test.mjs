// Run: node replica/unit/chart.test.mjs
import { build } from 'esbuild'; import assert from 'node:assert/strict';
await build({ entryPoints: ['src/components/sims/chart.ts'], bundle: true, format: 'esm', outfile: '/tmp/chart.mjs', logLevel: 'error' });
const { heights, slices, total, pct, deg, fits } = await import('/tmp/chart.mjs');
const G = [['Classical', 17], ['History', 6], ['Adventure', 24], ['Detective', 5]];
assert.deepEqual(heights(G).map(h => +h.toFixed(3)), [0.708, 0.25, 1, 0.208]);
const s = slices(G);
assert.equal(total(G), 52);
assert.deepEqual(s.map(x => pct(x.share)), [33, 12, 46, 10]);
assert.deepEqual(s.map(x => deg(x.deg)), [118, 42, 166, 35]);
assert.ok(Math.abs(s.at(-1).to - 360) < 1e-9, 'slices close the circle');
assert.deepEqual(heights([['a', 0], ['b', 0]]), [0, 0]);
assert.deepEqual(slices([['a', 0]]).map(x => x.deg), [0]);
assert.deepEqual(heights([['a', -3], ['b', 6]]), [0, 1]);
// the textbook rule: change over time → line, parts / groups → not line
assert.ok(fits('line', true) && !fits('pie', true) && fits('pie', false) && !fits('line', false) && fits('bar', false));
// random lists: angles always add up to 360
for (let k = 0; k < 200; k++) { const r = Array.from({ length: 1 + (k % 7) }, (_, i) => [String(i), 1 + ((k * 7 + i * 13) % 50)]);
  assert.ok(Math.abs(slices(r).reduce((a, x) => a + x.deg, 0) - 360) < 1e-6); }
console.log('chart ok');
