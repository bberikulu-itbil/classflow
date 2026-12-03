// Run: node replica/unit/exam-shuffle.test.mjs — tasks change places inside their `shuffle` group (all of them when there are no groups),
// only when the opening asks for it; the order is kept per exam.
import { build } from 'esbuild'; import assert from 'node:assert/strict';
const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
await build({ entryPoints: ['src/curriculum/shuffle.ts'], bundle: true, format: 'esm', outfile: '/tmp/shuffle.mjs', logLevel: 'error' });
const { shuffled } = await import('/tmp/shuffle.mjs');
const items = [{ s: {}, i: 0 }, ...[1, 1, 1, 1, 2, 2, 2, 3, 3].map((g, k) => ({ s: { shuffle: g }, i: k + 1 }))];
const a = shuffled(items, 'e1'), b = shuffled(items, 'e1');
assert.deepEqual(a.map(x => x.i), b.map(x => x.i), 'a reload keeps the order');
assert.equal(a[0].i, 0, 'an unshuffled task keeps its place');
assert.deepEqual(a.map(x => x.s.shuffle ?? 0), [0, 1, 1, 1, 1, 2, 2, 2, 3, 3], 'groups stay in their order');
assert.deepEqual([...a.map(x => x.i)].sort((x, y) => x - y), items.map(x => x.i), 'no task lost');
const orders = new Set(Array.from({ length: 20 }, (_, k) => shuffled(items, 'e' + k).map(x => x.i).join()));
assert.ok(orders.size > 5, 'students get different orders');
assert.deepEqual(shuffled(items, 'e1', false).map(x => x.i), items.map(x => x.i), 'off: the paper order');
const plain = Array.from({ length: 8 }, (_, i) => ({ s: {}, i }));
const po = new Set(Array.from({ length: 20 }, (_, k) => shuffled(plain, 'p' + k).map(x => x.i).join()));
assert.ok(po.size > 5, 'an exam without groups: every task changes places');
assert.deepEqual([...shuffled(plain, 'p1').map(x => x.i)].sort((x, y) => x - y), plain.map(x => x.i), 'no task lost');
console.log('exam shuffle: ok');
