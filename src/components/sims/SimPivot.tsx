// A pivot table / GROUP BY (Informatics 9, lesson 2.5): the records are read one by one and each drops into the box of its group,
// where SUM, COUNT, MAX or AVG is updated. At the end every group gives one row of the result, as SELECT genre, SUM(qty) … GROUP BY genre does.
// w = { kind: 'pivot', rows: [[title, group, number], …], group: 'genre', field: 'qty', agg: 'SUM', table?: 'books', label?: 'title' }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, usePlayer } from './kit';

type Agg = 'SUM' | 'COUNT' | 'MAX' | 'AVG';
const INK = ['#0284C7', '#DB2777', '#D97706', '#059669', '#7C3AED', '#EA580C'];
const r2 = (x: number) => Math.round(x * 100) / 100;

export function SimPivot({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const rows: [string, string, number][] = w.rows || [];
  const g: string = w.group || 'genre', f: string = w.field || 'qty';
  const [agg, setAgg] = useState<Agg>(w.agg || 'SUM');
  const p = usePlayer(rows.length);
  const groups = [...new Set(rows.map(r => r[1]))];
  const ink = (k: string) => INK[groups.indexOf(k) % INK.length];
  const seen = rows.slice(0, p.n);
  const val = (k: string) => { const xs = seen.filter(r => r[1] === k).map(r => r[2]);
    return !xs.length ? null : agg === 'SUM' ? xs.reduce((a, b) => a + b, 0) : agg === 'COUNT' ? xs.length : agg === 'MAX' ? Math.max(...xs) : r2(xs.reduce((a, b) => a + b, 0) / xs.length); };
  const expr = agg === 'COUNT' ? 'COUNT(*)' : `${agg}(${f})`;
  const sql = `SELECT ${g}, ${expr}\nFROM ${w.table || 'books'}\nGROUP BY ${g};`;
  const cur = p.n > 0 ? rows[p.n - 1] : null;
  const done = p.n >= rows.length;

  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-3`}>
        <div className="flex flex-wrap gap-2">{(['SUM', 'COUNT', 'MAX', 'AVG'] as Agg[]).map(a => <button key={a} type="button" aria-pressed={agg === a} onClick={() => setAgg(a)}
          className={`${BTN} font-mono ${agg === a ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{a}</button>)}</div>
        <pre className="ml-auto whitespace-pre-wrap font-mono text-base text-amber-300">{sql}</pre>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="overflow-x-auto rounded-2xl border border-slate-600">
          <table className="w-full border-collapse text-left text-base">
            <thead><tr className="bg-slate-800 text-sm text-slate-400"><th className="px-2 py-1">{w.label || 'title'}</th><th className="px-2 py-1">{g}</th><th className="px-2 py-1">{f}</th></tr></thead>
            <tbody>{rows.map((r, i) => { const on = i < p.n, now = i === p.n - 1;
              return <tr key={i} className={`${now ? 'outline outline-2 outline-amber-300 -outline-offset-2' : ''} ${on ? 'opacity-50' : ''} bg-slate-950`}>
                <td className="border border-slate-700 px-2 py-1">{r[0]}</td>
                <td className="border border-slate-700 px-2 py-1 font-bold" style={{ color: ink(r[1]) }}>{r[1]}</td>
                <td className="border border-slate-700 px-2 py-1 font-mono">{r[2]}</td></tr>; })}</tbody>
          </table>
        </div>
        <div className="grid grid-cols-2 gap-2 self-start">
          {groups.map(k => { const v = val(k), mine = seen.filter(r => r[1] === k), hot = cur?.[1] === k;
            return <div key={k} className={`rounded-xl border-2 p-3 transition ${hot ? 'scale-[1.02]' : ''}`} style={{ borderColor: ink(k), background: hot ? 'rgba(245,158,11,0.12)' : 'transparent' }}>
              <div className="font-bold" style={{ color: ink(k) }}>{k}</div>
              <div className="min-h-[1.5rem] font-mono text-sm text-slate-400">{mine.map(r => (agg === 'COUNT' ? '1' : String(r[2]))).join(agg === 'SUM' || agg === 'COUNT' ? ' + ' : ', ')}</div>
              <div className="font-mono text-3xl font-black">{v ?? '—'}</div></div>; })}
        </div>
      </div>

      <Controls p={p} max={rows.length} lang={lang} />
      {!cur ? <Say>{t(`${rows.length} жазба, ${groups.length} топ (${g}). «Қадам» бас: әр жазба өз тобының қорабына түседі.`, `${rows.length} записей, ${groups.length} групп (${g}). Нажми «Шаг»: каждая запись попадёт в коробку своей группы.`, `${rows.length} records, ${groups.length} groups (${g}). Press “Step”: each record drops into the box of its group.`)}</Say>
        : !done ? <Say tone="info">{t(`«${cur[0]}» → ${cur[1]} тобы. ${agg === 'SUM' ? `${f} = ${cur[2]} қосындыға қосылды` : agg === 'COUNT' ? 'топтағы жазбалар саны 1-ге артты' : agg === 'MAX' ? `${cur[2]} топтағы ең үлкен мәнмен салыстырылды` : 'топтың орташасы қайта есептелді'}.`, `«${cur[0]}» → группа ${cur[1]}. ${agg === 'SUM' ? `${f} = ${cur[2]} добавлено к сумме` : agg === 'COUNT' ? 'число записей группы выросло на 1' : agg === 'MAX' ? `${cur[2]} сравнили с наибольшим в группе` : 'среднее группы пересчитано'}.`, `“${cur[0]}” → group ${cur[1]}. ${agg === 'SUM' ? `${f} = ${cur[2]} is added to the sum` : agg === 'COUNT' ? 'the group count goes up by 1' : agg === 'MAX' ? `${cur[2]} is compared with the group's largest` : 'the group mean is worked out again'}.`)}</Say>
        : <Say tone="ok">{t(`Дайын: ${rows.length} жазбадан ${groups.length} жол шықты — әр топқа бір жол. Басқа функцияны таңдап, қайта ойнат.`, `Готово: из ${rows.length} записей получилось ${groups.length} строк — по одной на группу. Выбери другую функцию и запусти снова.`, `Done: ${rows.length} records became ${groups.length} rows, one per group. Pick another function and play again.`)}</Say>}
    </div>
  );
}
