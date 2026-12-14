import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const out = await build({ entryPoints: ['src/exam/model.ts'], bundle: true, write: false, format: 'esm', platform: 'node' });
const M = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));

test('accepted answers split on «;» and new lines, but not inside a formula', () => {
  assert.deepEqual(M.splitAccept('111001; 00111001'), ['111001', '00111001']);
  assert.deepEqual(M.splitAccept('=IF(B2>=70;"Өтті";"Өтпеді"); =IF(B2<70;"Өтпеді";"Өтті")'), ['=IF(B2>=70;"Өтті";"Өтпеді")', '=IF(B2<70;"Өтпеді";"Өтті")']);
  assert.deepEqual(M.splitAccept('=SUMIF(B3:B10;"a;b";C3:C10)\n42'), ['=SUMIF(B3:B10;"a;b";C3:C10)', '42']);
});

test('a table under a short answer or a matching task survives the round trip', () => {
  const e = { title: 'T', minutes: 40, tasks: [
    { kind: 'short', title: 'S', points: 1, vars: [{ q: 'q', options: [], answer: 0, accept: '=SUM(A1;A2)', left: [], right: [], why: '', code: 'A │ B' }] },
    { kind: 'match', title: 'M', points: 2, vars: [{ q: 'm', options: [], answer: 0, accept: '', left: ['a', 'b'], right: ['1', '2'], why: '', code: 'x' }] },
  ] };
  const s = M.toSlides(e);
  assert.deepEqual(s[0].xvariants[0].accept, ['=SUM(A1;A2)']);
  assert.equal(s[0].xtext[0].code, 'A │ B'); assert.equal(s[1].xtext[0].code, 'x');
  const back = M.fromSlides('T', s);
  assert.equal(back.tasks[0].vars[0].code, 'A │ B'); assert.equal(back.tasks[1].vars[0].code, 'x');
});
