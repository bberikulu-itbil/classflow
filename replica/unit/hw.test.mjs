// Informatics 11 chapter 3 simulation logic (src/components/sims/hw.ts). Run: node replica/unit/hw.test.mjs
import { build } from 'esbuild'; import assert from 'node:assert/strict';
await build({ entryPoints: ['src/components/sims/hw.ts'], bundle: true, format: 'esm', outfile: '/tmp/hw.mjs', logLevel: 'error' });
const h = await import('/tmp/hw.mjs');
assert.deepEqual(h.vmPath(1), ['app', 'guest', 'hyper', 'hw']); assert.equal(h.vmPath(2).length, 5);
assert.equal(h.ramLeft(16, 2, [3, 3, 3, 3]), 0); assert.equal(h.ramLeft(16, 2, [3, 3, 3, 3, 3]), -3); assert.equal(h.ramLeft(16, 1, [3, 3, 3, 3, 3]), 0);
assert.equal(h.ramZone(4096, 8192), 'ok'); assert.equal(h.ramZone(6144, 8192), 'warn'); assert.equal(h.ramZone(7000, 8192), 'bad');
assert.equal(h.diskOnHost('dynamic', 50, 12), 12); assert.equal(h.diskOnHost('fixed', 50, 12), 50); assert.equal(h.diskOnHost('dynamic', 20, 30), 20);
assert.equal(h.touches('capacitive', 'glove', 1), false); assert.equal(h.touches('capacitive', 'finger', 0.1), true); assert.equal(h.touches('resistive', 'glove', 0.8), true); assert.equal(h.touches('resistive', 'finger', 0.1), false);
let s = h.sense({ tilt: 0, turn: 0, near: 30, lux: 300, head: 0 }); assert.equal(s.acc.z, 9.8); assert.equal(s.acc.x, 0); assert.equal(s.land, false); assert.equal(s.off, false); assert.equal(s.dir, 'N');
s = h.sense({ tilt: 90, turn: 0, near: 2, lux: 1, head: 92 }); assert.equal(s.acc.x, 9.8); assert.equal(s.land, true); assert.equal(s.off, true); assert.equal(s.bright, 5); assert.equal(s.dir, 'E');
assert.equal(h.sense({ tilt: 0, turn: 0, near: 30, lux: 100000, head: 359 }).bright, 100);
assert.equal(h.dlSeconds(12, 100), 960); assert.equal(h.dlSeconds(12, 10000), 9.6); assert.equal(h.fmtTime(960), '16 min'); assert.equal(h.dlSeconds(2, 50), 320);
assert.equal(h.periodOf(2007), 2); assert.equal(h.periodOf(2018), 4); assert.equal(h.periodOf(1998), -1);
for (const e of [...h.HW_EVENTS, ...h.SW_EVENTS]) { assert.ok(h.periodOf(e.y) >= 0, e.dev); assert.equal(e.what.length, 3); }
const y = d => h.HW_EVENTS.find(e => e.dev === d).y; // the Check yourself matching keys
assert.deepEqual(['Kyocera VP-210', 'Siemens SL45', 'Calypso C1250i', 'LG Prada', 'Motorola Atrix', 'Fujitsu Arrows NX F-04G', 'Sharp Aquos S2', 'Vivo NEX'].map(y), [1999, 2001, 2003, 2007, 2011, 2015, 2017, 2018]);
assert.equal(h.SW_EVENTS.find(e => e.dev === 'Apple Pay').y, 2014);
console.log('hw ok');
