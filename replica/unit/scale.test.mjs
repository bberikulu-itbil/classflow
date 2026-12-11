// Checks src/journal/scale.ts (points -> grade of a lesson). Run: node replica/unit/scale.test.mjs (Node 22.18+ strips the types itself)
import assert from 'node:assert/strict';
const s = await import('../../src/journal/scale.ts');
// the teacher's example: 20-29 -> 5, 30-34 -> 6, 35-49 -> 8, 50+ -> 10
const EX = [{ min: 0, grade: 1 }, { min: 5, grade: 2 }, { min: 10, grade: 3 }, { min: 15, grade: 4 }, { min: 20, grade: 5 }, { min: 30, grade: 6 }, { min: 35, grade: 8 }, { min: 50, grade: 10 }];
assert.equal(s.scaleError(EX), '');
for (const [p, g] of [[0, 1], [4, 1], [5, 2], [19, 4], [20, 5], [29, 5], [30, 6], [34, 6], [35, 8], [49.5, 8], [50, 10], [55, 10], [500, 10]]) assert.equal(s.gradeOf(EX, p), g, 'points ' + p);
assert.equal(s.gradeOf(EX, null), null); assert.equal(s.gradeOf([], 5), null); assert.equal(s.gradeOf(null, 5), null);
// same refusals as the database
assert.match(s.scaleError([{ min: 5, grade: 1 }]), /0 ұпайдан/);
assert.match(s.scaleError([{ min: 0, grade: 1 }, { min: 10, grade: 2 }, { min: 10, grade: 3 }]), /өсу/);
assert.match(s.scaleError([{ min: 0, grade: 5 }, { min: 10, grade: 4 }]), /төмен/);
assert.match(s.scaleError([{ min: 0, grade: 11 }]), /1–10/);
assert.match(s.scaleError([{ min: 0, grade: 0 }]), /1–10/);
assert.match(s.scaleError([{ min: 0, grade: 4.5 }]), /бүтін/);
assert.match(s.scaleError([]), /1–30/);
assert.match(s.scaleError([{ min: 0, grade: NaN }]), /ұпай мен баға/);
assert.equal(s.scaleError([{ min: 0, grade: 2 }, { min: 8, grade: 5 }], 5), '');
// ranges for reading
assert.deepEqual(s.ranges(EX).slice(4, 6), [{ from: 20, to: 29, grade: 5 }, { from: 30, to: 34, grade: 6 }]);
assert.equal(s.rangeText(s.ranges(EX).at(-1)), '50+');
assert.equal(s.rangeText({ from: 3, to: 3 }), '3');
// even scale: valid, top grade at full points, a half-way student gets about half
for (const full of [1, 3, 7, 10, 12, 30, 55, 100]) {
  const b = s.evenBands(full); assert.equal(s.scaleError(b), '', 'even ' + full);
  assert.equal(s.gradeOf(b, full), 10, 'full points -> 10 for ' + full); assert.equal(s.gradeOf(b, 0), b[0].grade);
}
assert.equal(s.gradeOf(s.evenBands(30), 15), 6); assert.equal(s.gradeOf(s.evenBands(30), 14), 5);
// lesson scale beats the default; none -> null
const D = { lesson_id: null, grade_max: 10, bands: [{ min: 0, grade: 3 }] }, L = { lesson_id: 'l1', grade_max: 10, bands: EX };
assert.equal(s.effective('l1', [D, L]).scale, L); assert.equal(s.effective('l1', [D, L]).own, true);
assert.equal(s.effective('l2', [D, L]).scale, D); assert.equal(s.effective('l2', [D, L]).own, false);
assert.equal(s.effective('l2', [L]).scale, null);
console.log('scale ok');
