// Conditional formatting (Informatics 7, lesson 3.5): a rule is checked cell by cell. «Бір түс»: the condition is true → the cell is painted.
// «Түс шкаласы»: every cell gets a shade between the colours of the smallest and the largest value. Values can be edited: the colour follows.
// w = { kind: 'cond', values: number[], names?: Tri[], op: '<', x: 80, colour?: 'red' | 'green' | 'yellow', mode?: 'one' | 'scale' }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, inp, tr, usePlayer, type Tri } from './kit';

const OPS = ['<', '<=', '>', '>=', '=', '<>'] as const;
type Op = typeof OPS[number];
const test = (v: number, op: Op, x: number) => op === '<' ? v < x : op === '<=' ? v <= x : op === '>' ? v > x : op === '>=' ? v >= x : op === '=' ? v === x : v !== x;
const COL = { red: '#EF4444', green: '#10B981', yellow: '#F59E0B' } as const;
const NAME = { red: ['қызыл', 'красный', 'red'], green: ['жасыл', 'зелёный', 'green'], yellow: ['сары', 'жёлтый', 'yellow'] } as const;
const OPN: Record<Op, [string, string, string]> = { '<': ['кіші', 'меньше', 'less than'], '<=': ['кіші не тең', 'меньше или равно', 'less than or equal to'], '>': ['үлкен', 'больше', 'greater than'], '>=': ['үлкен не тең', 'больше или равно', 'greater than or equal to'], '=': ['тең', 'равно', 'equal to'], '<>': ['тең емес', 'не равно', 'not equal to'] };
/** red (0) → yellow (0.5) → green (1) */
const shade = (k: number) => { const a = [239, 68, 68], b = [245, 158, 11], c = [16, 185, 129], [p, q, f] = k < 0.5 ? [a, b, k * 2] : [b, c, (k - 0.5) * 2];
  return `rgb(${p.map((x, i) => Math.round(x + (q[i] - x) * f)).join(',')})`; };

export function SimCond({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const names: Tri[] = w.names || [];
  const [vals, setVals] = useState<string[]>((w.values || [92, 78, 65, 80, 79, 85]).map(String));
  const [mode, setMode] = useState<'one' | 'scale'>(w.mode || 'one');
  const [op, setOp] = useState<Op>(w.op || '<');
  const [x, setX] = useState(String(w.x ?? 80));
  const [colour, setColour] = useState<keyof typeof COL>(w.colour || 'red');
  const p = usePlayer(vals.length);
  const nums = vals.map(v => Number(v.replace(',', '.')));
  const X = Number(x), ok = nums.every(Number.isFinite) && Number.isFinite(X);
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const k = (v: number) => (hi === lo ? 1 : (v - lo) / (hi - lo));
  const hits = ok ? nums.filter(v => test(v, op, X)).length : 0;
  const cur = p.n > 0 ? p.n - 1 : -1, cv = nums[cur];
  const paint = (i: number) => (i >= p.n || !ok ? undefined : mode === 'scale' ? shade(k(nums[i])) : test(nums[i], op, X) ? COL[colour] : undefined);
  const edit = (i: number, v: string) => setVals(a => a.map((y, j) => (j === i ? v.replace(/[^0-9.,-]/g, '') : y)));
  const tab = (m: 'one' | 'scale', label: string) => <button type="button" aria-pressed={mode === m} onClick={() => { setMode(m); p.reset(); }}
    className={`${BTN} ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{label}</button>;

  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <div className="flex flex-wrap gap-2">{tab('one', t('Бір түс (шарт)', 'Один цвет (условие)', 'Single colour (condition)'))}{tab('scale', t('Түс шкаласы', 'Цветовая шкала', 'Colour scale'))}</div>
        {mode === 'one' && <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col text-xs text-slate-400">{t('Шарт', 'Условие', 'Condition')}
            <select aria-label={t('Шарт', 'Условие', 'Condition')} value={op} onChange={e => { setOp(e.target.value as Op); p.reset(); }} className={`${inp} w-28`}>{OPS.map(o => <option key={o} value={o}>{o}</option>)}</select></label>
          <label className="flex flex-col text-xs text-slate-400">{t('Мәні', 'Значение', 'Value')}
            <input aria-label={t('Мәні', 'Значение', 'Value')} value={x} inputMode="decimal" onChange={e => { setX(e.target.value.replace(/[^0-9.,-]/g, '')); p.reset(); }} className={`${inp} w-24`} /></label>
          <div className="flex gap-1.5" role="group" aria-label={t('Түс', 'Цвет', 'Colour')}>{(Object.keys(COL) as (keyof typeof COL)[]).map(c => (
            <button key={c} type="button" aria-pressed={colour === c} aria-label={pick(lang, NAME[c][0], NAME[c][1], NAME[c][2])} onClick={() => setColour(c)}
              className={`h-11 w-11 rounded-xl border-4 cursor-pointer ${colour === c ? 'border-white' : 'border-transparent'}`} style={{ background: COL[c] }} />))}</div>
        </div>}
        <p className="font-mono text-sm text-amber-300">{mode === 'one' ? `Format cells if… ${op} ${x}  →  Fill: ${colour}` : `Color scale: min ${ok ? lo : '?'} → red · max ${ok ? hi : '?'} → green`}</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-600">
        <table className="w-full border-collapse text-center text-base">
          <thead><tr className="bg-slate-800 text-sm text-slate-400"><th className="px-2 py-1">#</th><th className="px-2 py-1 text-left">{t('Оқушы', 'Ученик', 'Student')}</th><th className="px-2 py-1">{t('Балл (өзгертуге болады)', 'Балл (можно менять)', 'Score (editable)')}</th><th className="px-2 py-1">{t('Тексеру', 'Проверка', 'Check')}</th></tr></thead>
          <tbody>{vals.map((v, i) => { const c = paint(i), on = i < p.n, yes = ok && test(nums[i], op, X);
            return <tr key={i} className={i === cur ? 'outline outline-2 outline-amber-300 -outline-offset-2' : ''}>
              <td className="border border-slate-700 bg-slate-800 text-sm text-slate-400">{i + 2}</td>
              <td className="border border-slate-700 bg-slate-950 px-2 text-left">{tr(lang, names[i]) || `${t('Оқушы', 'Ученик', 'Student')} ${i + 1}`}</td>
              <td className="border border-slate-700 p-1" style={{ background: c || 'var(--color-bg)' }}>
                <input aria-label={t(`${i + 2}-жолдың балы`, `Балл в строке ${i + 2}`, `Score in row ${i + 2}`)} value={v} inputMode="decimal" onChange={e => edit(i, e.target.value)}
                  className={`h-10 w-20 rounded-lg bg-transparent text-center font-mono text-lg font-black ${c ? 'text-black' : 'text-slate-100'}`} /></td>
              <td className="border border-slate-700 bg-slate-950 px-2 font-mono text-sm">{!on ? '' : mode === 'scale' ? `${Math.round(k(nums[i]) * 100)}%` : `${v} ${op} ${x} → ${yes ? 'TRUE' : 'FALSE'}`}</td>
            </tr>; })}</tbody>
        </table>
      </div>

      <Controls p={p} max={vals.length} lang={lang} />
      {!ok ? <Say tone="bad">{t('Барлық ұяшықта сан болуы керек.', 'Во всех ячейках должны быть числа.', 'Every cell must hold a number.')}</Say>
        : p.n === 0 ? <Say>{t('«Қадам» бас: кесте ережені әр ұяшыққа жеке тексереді.', 'Нажми «Шаг»: таблица проверяет правило для каждой ячейки отдельно.', 'Press “Step”: the sheet checks the rule for each cell separately.')}</Say>
        : p.n < vals.length ? (mode === 'one'
          ? <Say tone={test(cv, op, X) ? 'warn' : 'info'}>{t(`${cv} ${OPN[op][0]} ${x}? ${test(cv, op, X) ? `Иә — ұяшық ${NAME[colour][0]} түске боялды.` : 'Жоқ — ұяшық өзгермейді.'}`, `${cv} ${OPN[op][1]} ${x}? ${test(cv, op, X) ? `Да — ячейка стала ${NAME[colour][1]}.` : 'Нет — ячейка не меняется.'}`, `Is ${cv} ${OPN[op][2]} ${x}? ${test(cv, op, X) ? `Yes: the cell turns ${NAME[colour][2]}.` : 'No: the cell stays as it is.'}`)}</Say>
          : <Say>{t(`${cv}: ең кіші ${lo} мен ең үлкен ${hi} арасындағы ${Math.round(k(cv) * 100)}% орны — түсі соған сай.`, `${cv}: стоит на ${Math.round(k(cv) * 100)}% пути от наименьшего ${lo} к наибольшему ${hi} — цвет по этому месту.`, `${cv} sits ${Math.round(k(cv) * 100)}% of the way from the smallest ${lo} to the largest ${hi}: its shade matches.`)}</Say>)
        : mode === 'one'
          ? <Say tone="ok">{t(`Ереже ${hits} ұяшықты бояды. Енді бір балды өзгерт: түс өзі ауысады — қайта бояудың қажеті жоқ.`, `Правило окрасило ${hits} яч. Теперь измени балл: цвет сменится сам, перекрашивать не нужно.`, `The rule painted ${hits} cell(s). Now change a score: the colour follows by itself, no repainting needed.`)}{op === '<' && nums.includes(X) ? t(` Назар аудар: ${x} боялмады, өйткені «<» шекараны қамтымайды.`, ` Заметь: ${x} не окрашено — «<» не включает границу.`, ` Note: ${x} is not painted, because “<” leaves out the boundary.`) : ''}</Say>
          : <Say tone="ok">{t('Шкала барлық ұяшықты бояйды: ең кішісі қызыл, ең үлкені жасыл, ортасы — сары реңк.', 'Шкала красит все ячейки: наименьшее — красное, наибольшее — зелёное, середина — жёлтая.', 'A scale paints every cell: the smallest red, the largest green, the middle yellow.')}</Say>}
    </div>
  );
}
