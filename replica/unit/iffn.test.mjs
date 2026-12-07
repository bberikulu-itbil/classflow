// Run: node replica/unit/iffn.test.mjs — the IF simulation must give what the sheet engine gives for the same formula.
import { build } from 'esbuild'; import assert from 'node:assert/strict';
await build({ stdin: { contents: "export * from './src/components/sims/iffn'; export { evaluator } from './src/sheet/engine';", resolveDir: '.', loader: 'ts' }, bundle: true, format: 'esm', outfile: '/tmp/iffn.mjs', logLevel: 'error' });
const { run, formula, evaluator } = await import('/tmp/iffn.mjs');
const SETS = [
  [[['>=', 75, 'Pass']], 'Fail'],
  [[['>', 85, '5'], ['>', 65, '4']], '3'],
  [[['>=', 85, '5'], ['>=', 65, '4'], ['>=', 50, '3']], '2'],
  [[['<', 80, 'low']], 'ok'],
  [[['=', 0, 'zero'], ['<>', 5, 'other']], 'five'],
  [[['<=', 10, 'a'], ['<', 20, 'b']], 'c'],
];
assert.equal(formula(SETS[2][0], '2', 'B2'), '=IF(B2>=85;5;IF(B2>=65;4;IF(B2>=50;3;2)))');
assert.equal(formula(SETS[0][0], 'Fail', 'C2'), '=IF(C2>=75;"Pass";"Fail")');
let n = 0;
for (const [rules, other] of SETS) for (let v = -2; v <= 101; v++) {
  const got = run(rules, other, v).out, want = evaluator({ B2: String(v), C1: formula(rules, other, 'B2') })('C1');
  assert.equal(String(got), String(want), `${formula(rules, other, 'B2')} at ${v}`); n++;
}
// the path stops at the first true condition
assert.deepEqual(run(SETS[1][0], '3', 70).path, [{ i: 0, ok: false }, { i: 1, ok: true }]);
assert.deepEqual(run(SETS[1][0], '3', 86).path, [{ i: 0, ok: true }]);
console.log(`iffn ok: ${n} values checked against the sheet engine`);
