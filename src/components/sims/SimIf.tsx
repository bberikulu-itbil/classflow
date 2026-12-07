// IF and nested IF row by row (Informatics 7·3.7, 8·3.7): each step takes one value, checks the conditions in order (FALSE → the next one),
// and the first TRUE gives the result; when none is true, the last value. Thresholds can be edited; a second preset shows nested IF.
// w = { kind: 'iffn', values: number[], names?: Tri[], col?: 'B', sets: [{ name: Tri, rules: [['>=', 75, 'Pass']], else: 'Fail' }, …] }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, tr, type Tri, usePlayer } from './kit';
import { formula, run, type Rule } from './iffn';

type Set = { name: Tri; rules: Rule[]; else: string };

export function SimIf({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const sets: Set[] = w.sets || [], vals: number[] = w.values || [], col: string = w.col || 'B';
  const [si, setSi] = useState(0);
  const [xs, setXs] = useState<number[][]>(sets.map(s => s.rules.map(r => r[1])));
  const set = sets[si], rules: Rule[] = set ? set.rules.map((r, i) => [r[0], xs[si][i], r[2]]) : [];
  const p = usePlayer(vals.length);
  const cur = p.n > 0 ? p.n - 1 : -1;
  const res = vals.map(v => run(rules, set?.else ?? '', v));
  const edit = (i: number, v: string) => { const n = Math.round(Number(v) || 0); setXs(a => a.map((r, k) => (k === si ? r.map((x, j) => (j === i ? n : x)) : r))); };
  const now = cur >= 0 ? res[cur] : null, v = cur >= 0 ? vals[cur] : 0, row = cur + 2;

  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-2`}>
        {sets.length > 1 && sets.map((s, i) => <button key={i} type="button" aria-pressed={si === i} onClick={() => { setSi(i); p.reset(); }}
          className={`${BTN} ${si === i ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{tr(lang, s.name)}</button>)}
        <code className="ml-auto break-all font-mono text-base text-amber-300">{formula(rules, set?.else ?? '', `${col}${cur >= 0 ? row : 2}`)}</code>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="overflow-x-auto rounded-2xl border border-slate-600">
          <table className="w-full border-collapse text-left text-base">
            <thead><tr className="bg-slate-800 text-sm text-slate-400"><th className="px-2 py-1">#</th>{w.names && <th className="px-2 py-1">{t('Аты', 'Имя', 'Name')}</th>}<th className="px-2 py-1">{col}</th><th className="px-2 py-1">IF</th></tr></thead>
            <tbody>{vals.map((x, i) => <tr key={i} className={`bg-slate-950 ${i === cur ? 'outline outline-2 -outline-offset-2 outline-amber-300' : ''}`}>
              <td className="border border-slate-700 px-2 py-1 text-slate-400">{i + 2}</td>
              {w.names && <td className="border border-slate-700 px-2 py-1">{tr(lang, w.names[i])}</td>}
              <td className="border border-slate-700 px-2 py-1 font-mono">{x}</td>
              <td className="border border-slate-700 px-2 py-1 font-mono font-bold text-emerald-300">{i < p.n ? res[i].out : ''}</td></tr>)}</tbody>
          </table>
        </div>
        <ol className="space-y-2" aria-label={t('Шарттар', 'Условия', 'Conditions')}>
          {rules.map((r, i) => { const step = now?.path.find(q => q.i === i), on = !!step;
            return <li key={i} className={`flex flex-wrap items-center gap-2 rounded-xl border-2 p-2 ${!on ? 'border-slate-700' : step!.ok ? 'border-emerald-400 bg-success-soft' : 'border-red-400 bg-danger-soft'}`}>
              <span className="font-mono text-slate-300">{i ? t('әйтпесе', 'иначе', 'else') + ' ' : ''}IF {col}{cur >= 0 ? row : ''} {r[0]}</span>
              <input type="number" value={r[1]} onChange={e => edit(i, e.target.value)} aria-label={t(`${i + 1}-шарттың саны`, `Число ${i + 1}-го условия`, `Number of condition ${i + 1}`)} className="w-20 rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 font-mono text-slate-100" />
              <span className="font-mono text-slate-300">→ «{r[2]}»</span>
              {on && <b className={`ml-auto font-mono ${step!.ok ? 'text-emerald-300' : 'text-red-300'}`}>{v} {r[0]} {r[1]}: {step!.ok ? 'TRUE' : 'FALSE'}</b>}
            </li>; })}
          <li className={`rounded-xl border-2 p-2 font-mono ${now && now.path.every(q => !q.ok) ? 'border-emerald-400 bg-success-soft' : 'border-slate-700'} text-slate-300`}>{t('әйтпесе', 'иначе', 'else')} → «{set?.else}»</li>
        </ol>
      </div>

      <Controls p={p} max={vals.length} lang={lang} />
      {!now ? <Say>{t('«Қадам» бас: әр жолдың мәні шарттармен ретімен тексеріледі. Шарттағы санды өзгертуге болады.', 'Нажми «Шаг»: значение каждой строки проверяется условиями по порядку. Число в условии можно менять.', 'Press “Step”: each row’s value is checked against the conditions in order. You can change the numbers.')}</Say>
        : <Say tone={p.n >= vals.length ? 'ok' : 'info'}>{now.path.some(q => q.ok)
          ? t(`${col}${row} = ${v}: ${now.path.length > 1 ? `алдыңғы ${now.path.length - 1} шарт жалған, ` : ''}${now.path.length}-шарт рас → «${now.out}». Қалған шарттар тексерілмейді.`, `${col}${row} = ${v}: ${now.path.length > 1 ? `первые ${now.path.length - 1} усл. ложны, ` : ''}условие ${now.path.length} истинно → «${now.out}». Остальные не проверяются.`, `${col}${row} = ${v}: ${now.path.length > 1 ? `the first ${now.path.length - 1} false, ` : ''}condition ${now.path.length} is true → “${now.out}”. The rest are not checked.`)
          : t(`${col}${row} = ${v}: бірде-бір шарт рас емес → соңғы мән «${now.out}».`, `${col}${row} = ${v}: ни одно условие не истинно → последнее значение «${now.out}».`, `${col}${row} = ${v}: no condition is true → the last value “${now.out}”.`)}</Say>}
    </div>
  );
}
