// Filtering and sorting (Informatics 9, lesson 2.4) in three steps: WHERE marks every record ✓ or ✗, the ✗ records leave the result,
// ORDER BY puts the rest in order. The same query is shown as SQL, so the student sees that a filter chooses and a sort only reorders.
// w = { kind: 'sortf', cols: ['title', 'genre', 'year', 'qty', 'rating'], rows: [[…], …], where: { f: 'qty', op: '>', x: '5' }, order: { f: 'qty', dir: 'DESC' } }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, inp, usePlayer } from './kit';

const OPS = ['>', '>=', '<', '<=', '=', '<>'] as const;
type Op = typeof OPS[number];
type V = string | number;
const cmp = (a: V, b: V) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'kk'));

export function SimSortFilter({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const cols: string[] = w.cols || ['title', 'genre', 'year', 'qty', 'rating'];
  const rows: V[][] = w.rows || [];
  const [wf, setWf] = useState<string>(w.where?.f || cols[3]);
  const [op, setOp] = useState<Op>(w.where?.op || '>');
  const [x, setX] = useState<string>(String(w.where?.x ?? '5'));
  const [useWhere, setUseWhere] = useState(true);
  const [of, setOf] = useState<string>(w.order?.f || cols[3]);
  const [dir, setDir] = useState<'ASC' | 'DESC'>(w.order?.dir || 'DESC');
  const p = usePlayer(3);
  const wi = cols.indexOf(wf), oi = cols.indexOf(of);
  const num = rows.length > 0 && typeof rows[0][wi] === 'number';
  const X: V = num ? Number(x) : x;
  const keep = (r: V[]) => { if (!useWhere) return true; const c = cmp(r[wi], X); return op === '>' ? c > 0 : op === '>=' ? c >= 0 : op === '<' ? c < 0 : op === '<=' ? c <= 0 : op === '=' ? c === 0 : c !== 0; };
  const kept = rows.filter(keep);
  const sorted = [...kept].sort((a, b) => (dir === 'ASC' ? 1 : -1) * cmp(a[oi], b[oi]));
  const shown = p.n >= 3 ? sorted : p.n >= 2 ? kept : rows;
  const sql = `SELECT ${cols.join(', ')}\nFROM books${useWhere ? `\nWHERE ${wf} ${op} ${num ? x : `'${x}'`}` : ''}\nORDER BY ${of} ${dir};`;
  const lit = (line: number) => (p.n === 1 && line === 1) || (p.n === 3 && line === 2) ? 'text-amber-300' : 'text-slate-300';
  const sel = (v: string, set: (s: string) => void, label: string, opts: readonly string[]) => <label className="flex flex-col text-xs text-slate-400">{label}
    <select aria-label={label} value={v} onChange={e => { set(e.target.value); p.reset(); }} className={`${inp} w-32`}>{opts.map(o => <option key={o} value={o}>{o}</option>)}</select></label>;

  return (
    <div className="space-y-3">
      <div className={`${box} grid gap-3 md:grid-cols-2`}>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-200"><input type="checkbox" checked={useWhere} onChange={e => { setUseWhere(e.target.checked); p.reset(); }} className="h-5 w-5" />WHERE · {t('сүзу', 'фильтр', 'filter')}</label>
          <div className={`flex flex-wrap items-end gap-2 ${useWhere ? '' : 'opacity-40'}`}>
            {sel(wf, setWf, t('Өріс', 'Поле', 'Field'), cols)}{sel(op, v => setOp(v as Op), t('Белгі', 'Знак', 'Sign'), OPS)}
            <label className="flex flex-col text-xs text-slate-400">{t('Мәні', 'Значение', 'Value')}<input aria-label={t('Мәні', 'Значение', 'Value')} value={x} onChange={e => { setX(e.target.value.slice(0, 24)); p.reset(); }} className={`${inp} w-28`} /></label>
          </div>
          <p className="text-sm font-bold text-slate-200">ORDER BY · {t('сұрыптау', 'сортировка', 'sort')}</p>
          <div className="flex flex-wrap items-end gap-2">{sel(of, setOf, t('Өріс', 'Поле', 'Field'), cols)}
            {(['ASC', 'DESC'] as const).map(d => <button key={d} type="button" aria-pressed={dir === d} onClick={() => { setDir(d); p.reset(); }} className={`${BTN} font-mono ${dir === d ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{d}</button>)}</div>
        </div>
        <pre className="self-start whitespace-pre-wrap rounded-xl bg-slate-950 p-3 font-mono text-base">{sql.split('\n').map((l, i) => <div key={i} className={lit(l.startsWith('WHERE') ? 1 : l.startsWith('ORDER') ? 2 : 0)}>{l}</div>)}</pre>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-600">
        <table className="w-full border-collapse text-left text-base">
          <thead><tr className="bg-slate-800 text-sm text-slate-400">{cols.map((c, i) => <th key={c} className={`px-2 py-1 ${i === wi && useWhere && p.n === 1 ? 'text-amber-300' : i === oi && p.n === 3 ? 'text-amber-300' : ''}`}>{c}{i === oi && p.n === 3 ? (dir === 'ASC' ? ' ▲' : ' ▼') : ''}</th>)}<th className="w-12 px-2 py-1">{p.n === 1 ? 'WHERE' : ''}</th></tr></thead>
          <tbody>{shown.map((r, k) => { const out = p.n === 1 && !keep(r);
            return <tr key={String(r[0]) + k} className={out ? 'bg-danger-soft text-slate-400 line-through' : p.n === 1 ? 'bg-success-soft' : 'bg-slate-950'}>
              {r.map((v, i) => <td key={i} className={`border border-slate-700 px-2 py-1.5 ${typeof v === 'number' ? 'font-mono' : ''} ${(i === wi && p.n === 1) || (i === oi && p.n === 3) ? 'font-black' : ''}`}>{v}</td>)}
              <td className="border border-slate-700 px-2 text-center">{p.n === 1 ? (out ? '✗' : '✓') : ''}</td></tr>; })}</tbody>
        </table>
      </div>

      <Controls p={p} max={3} lang={lang} />
      {p.n === 0 ? <Say>{t(`Кестеде ${rows.length} жазба. «Қадам» бас: алдымен WHERE шарты тексеріледі.`, `В таблице ${rows.length} записей. Нажми «Шаг»: сначала проверяется условие WHERE.`, `The table has ${rows.length} records. Press “Step”: first the WHERE condition is checked.`)}</Say>
        : p.n === 1 ? <Say tone="warn">{useWhere ? t(`Әр жазба үшін «${wf} ${op} ${x}» тексерілді: ${kept.length} жазба ✓, ${rows.length - kept.length} жазба ✗.`, `Для каждой записи проверено «${wf} ${op} ${x}»: ✓ у ${kept.length}, ✗ у ${rows.length - kept.length}.`, `“${wf} ${op} ${x}” was checked for every record: ${kept.length} ✓, ${rows.length - kept.length} ✗.`) : t('WHERE жоқ: барлық жазба қалады.', 'WHERE нет: остаются все записи.', 'No WHERE: every record stays.')}</Say>
        : p.n === 2 ? <Say>{t(`✗ жазбалар нәтижеге кірмеді — ${kept.length} жазба қалды. Кестенің өзінен ештеңе өшірілген жоқ: сүзгі тек көрсетпейді.`, `Записи с ✗ не вошли в результат — осталось ${kept.length}. Из самой таблицы ничего не удалено: фильтр просто не показывает.`, `The ✗ records left the result: ${kept.length} remain. Nothing was deleted from the table itself; a filter just does not show them.`)}</Say>
        : <Say tone="ok">{t(`ORDER BY ${of} ${dir}: ${dir === 'ASC' ? 'кішіден үлкенге (өсу)' : 'үлкеннен кішіге (кему)'}. Жазбалар саны өзгерген жоқ — тек реті ауысты.`, `ORDER BY ${of} ${dir}: ${dir === 'ASC' ? 'от меньшего к большему' : 'от большего к меньшему'}. Число записей не изменилось — поменялся только порядок.`, `ORDER BY ${of} ${dir}: ${dir === 'ASC' ? 'smallest to largest' : 'largest to smallest'}. The number of records did not change; only their order did.`)}</Say>}
    </div>
  );
}
