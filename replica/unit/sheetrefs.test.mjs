// Formula reference colours and the function help of the lesson spreadsheet (src/sheet/MiniSheet.tsx). Run: node replica/unit/sheetrefs.test.mjs
import { build } from 'esbuild'; import assert from 'node:assert/strict';
await build({ entryPoints: ['src/sheet/MiniSheet.tsx'], bundle: true, format: 'esm', outfile: '/tmp/minisheet.mjs', logLevel: 'error', jsx: 'automatic' });
const m = await import('/tmp/minisheet.mjs');
assert.deepEqual(m.formulaRefs('=SUM(D2:D5)+$B$1*LOG10(C3)'), [['D2:D5', '#2563EB'], ['B1', '#DC2626'], ['C3', '#9333EA']]);
assert.deepEqual(m.formulaRefs('12'), []); assert.deepEqual(m.formulaRefs('=COUNTIF(C2:C9;">=5")'), [['C2:C9', '#2563EB']]);
assert.equal(m.openFn('=IF(B2>5;SUM(A1'), 'SUM'); assert.equal(m.openFn('=IF(SUM(A1:A2)>5;'), 'IF'); assert.equal(m.openFn('=A1+1'), '');
console.log('sheetrefs ok');
