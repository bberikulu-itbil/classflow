// Functions with a condition (Informatics 8, lessons 3.4–3.5): COUNTIF, SUMIF and AVERAGEIF go down the table row by row.
// A row that meets the condition is lit, the counter and the sum grow; at the end AVERAGEIF = sum ÷ count.
// A condition with a comparison sign (">20", "<=50") is checked on the numbers (column B), any other text on the labels (column A).
// w = { kind: 'cntif', rows: [[label, number], …], head?: [Tri, Tri], fn: 'COUNTIF' | 'SUMIF' | 'AVERAGEIF', crit: '8B' }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, inp, tr, usePlayer, type Tri } from './kit';

type Fn = 'COUNTIF' | 'SUMIF' | 'AVERAGEIF';
const CMP = /^(<=|>=|<>|<|>|=)\s*(-?\d+(?:[.,]\d+)?)$/;
const r2 = (x: number) => Math.round(x * 100) / 100;

/** The condition as a test: on the numbers when it is a comparison, otherwise text equality on the labels (case ignored, as in a sheet). */
function cond(c: string) {
  const m = c.trim().match(CMP);
  if (m) { const x = Number(m[2].replace(',', '.')), o = m[1];
    return { onNum: true, ok: (_: string, v: number) => o === '<' ? v < x : o === '<=' ? v <= x : o === '>' ? v > x : o === '>=' ? v >= x : o === '=' ? v === x : v !== x }; }
  const n = c.trim().toLowerCase();
  return { onNum: /^-?\d+([.,]\d+)?$/.test(n), ok: (l: string, v: number) => (/^-?\d+([.,]\d+)?$/.test(n) ? v === Number(n.replace(',', '.')) : l.toLowerCase() === n) };
}

export function SimCountif({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const rows: [Tri, number][] = w.rows || [['8A', 21], ['8B', 18], ['8A', 25], ['8C', 15], ['8B', 20], ['8A', 22], ['8C', 17], ['8B', 26]];
  const head: [Tri, Tri] = w.head || [['Сынып', 'Класс', 'Class'], ['Ұпай', 'Баллы', 'Points']];
  const [fn, setFn] = useState<Fn>(w.fn || 'COUNTIF');
  const [crit, setCrit] = useState<string>(w.crit ?? '8B');
  const p = usePlayer(rows.length);
  const c = cond(crit), last = rows.length + 1;
  const range = c.onNum ? `B2:B${last}` : `A2:A${last}`;
  const formula = fn === 'COUNTIF' ? `=COUNTIF(${range};"${crit}")` : `=${fn}(${range};"${crit}";B2:B${last})`;
  const seen = rows.slice(0, p.n), match = seen.map(([l, v]) => c.ok(tr(lang, l), v));
  const cnt = match.filter(Boolean).length, sum = seen.reduce((s, [, v], i) => s + (match[i] ? v : 0), 0);
  const result = fn === 'COUNTIF' ? cnt : fn === 'SUMIF' ? sum : cnt ? r2(sum / cnt) : '#DIV/0!';
  const cur = p.n > 0 ? rows[p.n - 1] : null, hit = p.n > 0 && match[p.n - 1];
  const tab = (f: Fn) => <button key={f} type="button" aria-pressed={fn === f} onClick={() => { setFn(f); p.reset(); }}
    className={`${BTN} font-mono ${fn === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{f}</button>;

  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <div className="flex flex-wrap gap-2">{(['COUNTIF', 'SUMIF', 'AVERAGEIF'] as Fn[]).map(tab)}</div>
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col text-xs text-slate-400">{t('Шарт (мысалы 8A, >20, <=15)', 'Условие (например 8A, >20, <=15)', 'Condition (e.g. 8A, >20, <=15)')}
            <input aria-label={t('Шарт', 'Условие', 'Condition')} value={crit} onChange={e => { setCrit(e.target.value.slice(0, 12)); p.reset(); }} className={`${inp} w-40`} /></label>
          {(w.presets || []).map((x: string) => <button key={x} type="button" onClick={() => { setCrit(x); p.reset(); }} className={`${BTN} font-mono ${x === crit ? 'bg-amber-400 text-slate-900' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}>{x}</button>)}
        </div>
        <p className="font-mono text-xl font-black text-amber-300 break-all">{formula}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="overflow-x-auto rounded-2xl border border-slate-600">
          <table className="w-full border-collapse text-center font-mono text-base">
            <thead><tr className="bg-slate-800 text-sm text-slate-400"><th className="w-10" /><th className={`px-2 py-1 ${!c.onNum ? 'text-amber-300' : ''}`}>A · {tr(lang, head[0])}</th><th className={`px-2 py-1 ${c.onNum || fn !== 'COUNTIF' ? 'text-amber-300' : ''}`}>B · {tr(lang, head[1])}</th><th className="px-2 py-1">{t('Шарт', 'Условие', 'Match')}</th></tr></thead>
            <tbody>{rows.map(([l, v], i) => { const on = i < p.n, m = on && match[i], now = i === p.n - 1;
              return <tr key={i} className={now ? 'outline outline-2 outline-amber-300 -outline-offset-2' : ''}>
                <td className="border border-slate-700 bg-slate-800 text-sm text-slate-400">{i + 2}</td>
                <td className={`border border-slate-700 px-2 py-1.5 ${m && !c.onNum ? 'bg-success-soft font-black' : 'bg-slate-950'}`}>{tr(lang, l)}</td>
                <td className={`border border-slate-700 px-2 py-1.5 ${m && (c.onNum || fn !== 'COUNTIF') ? 'bg-success-soft font-black' : 'bg-slate-950'}`}>{v}</td>
                <td className="border border-slate-700 bg-slate-950 px-2 text-sm">{on ? (m ? '✓' : '—') : ''}</td>
              </tr>; })}</tbody>
          </table>
        </div>
        <div className="space-y-2 self-start">
          {[[t('Санауыш', 'Счётчик', 'Count'), cnt, fn !== 'SUMIF'], [t('Қосынды', 'Сумма', 'Sum'), sum, fn !== 'COUNTIF']].map(([h, v, use], i) => (
            <div key={i} className={`rounded-xl border px-4 py-2 ${use ? 'border-slate-500 bg-slate-900' : 'border-dashed border-slate-700 opacity-40'}`}>
              <div className="text-xs font-bold uppercase tracking-wide text-slate-400">{h as string}</div><div className="font-mono text-3xl font-black">{v as number}</div></div>))}
          <div className={`rounded-xl border px-4 py-2 ${p.n >= rows.length ? 'border-emerald-400 bg-success-soft' : 'border-dashed border-slate-700'}`}>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-300">{t('Нәтиже', 'Результат', 'Result')}</div><div className="font-mono text-3xl font-black">{p.n >= rows.length ? result : '…'}</div></div>
        </div>
      </div>

      <Controls p={p} max={rows.length} lang={lang} />
      {!crit.trim() ? <Say tone="bad">{t('Шартты жаз.', 'Впиши условие.', 'Type a condition.')}</Say>
        : !cur ? <Say>{t('«Қадам» бас: функция кестені жоғарыдан төмен қарай бір жолдан тексереді.', 'Нажми «Шаг»: функция проверяет таблицу по одной строке сверху вниз.', 'Press “Step”: the function checks the table one row at a time, top to bottom.')}</Say>
        : p.n < rows.length ? <Say tone={hit ? 'ok' : 'info'}>{hit
          ? t(`${p.n + 1}-жол шартқа сай: ${fn === 'COUNTIF' ? 'санауыш 1-ге артты' : fn === 'SUMIF' ? `${cur[1]} қосындыға қосылды` : `санауыш та, қосынды да өсті`}.`, `Строка ${p.n + 1} подходит: ${fn === 'COUNTIF' ? 'счётчик вырос на 1' : fn === 'SUMIF' ? `${cur[1]} добавлено в сумму` : 'выросли и счётчик, и сумма'}.`, `Row ${p.n + 1} matches: ${fn === 'COUNTIF' ? 'the count goes up by 1' : fn === 'SUMIF' ? `${cur[1]} is added to the sum` : 'both the count and the sum grow'}.`)
          : t(`${p.n + 1}-жол шартқа сай емес — өткізіп жіберіледі.`, `Строка ${p.n + 1} не подходит и пропускается.`, `Row ${p.n + 1} does not match and is skipped.`)}</Say>
        : <Say tone="ok">{fn === 'AVERAGEIF'
          ? (cnt ? t(`AVERAGEIF = қосынды ÷ санауыш = ${sum} ÷ ${cnt} = ${result}. Шартқа сай емес жолдар орташаға кірмеді.`, `AVERAGEIF = сумма ÷ счётчик = ${sum} ÷ ${cnt} = ${result}. Неподходящие строки в среднее не вошли.`, `AVERAGEIF = sum ÷ count = ${sum} ÷ ${cnt} = ${result}. Rows that did not match are left out of the mean.`)
            : t('Бірде-бір жол сай келмеді: 0-ге бөлуге болмайды, сондықтан #DIV/0! шықты.', 'Ни одна строка не подошла: делить на 0 нельзя, поэтому #DIV/0!.', 'No row matched: you cannot divide by 0, so the answer is #DIV/0!.'))
          : t(`${formula.slice(1)} = ${result}. Шартты өзгертіп көр: жауап бірден өзгереді.`, `${formula.slice(1)} = ${result}. Измени условие — ответ изменится сразу.`, `${formula.slice(1)} = ${result}. Change the condition and the answer changes at once.`)}</Say>}
    </div>
  );
}
