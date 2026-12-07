// A chart from a summary table (Informatics 9, lesson 2.6): each step draws one row as a bar, a point or a slice and says the arithmetic
// (height = value ÷ max, share = value ÷ total, angle = share × 360°). At the end it says whether the chosen type fits the data.
// w = { kind: 'chart', type?: 'bar' | 'line' | 'pie', sets: [{ name: [kk, ru, en], time?: true, rows: [[label, value], …] }, …] }
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, tr, type Tri, usePlayer } from './kit';
import { deg, fits, heights, pct, slices, total, type Kind, type Row } from './chart';

const INK = ['#2563EB', '#7C3AED', '#10B981', '#B45309', '#DB2777', '#0D9488', '#EA580C', '#64748B'];
type Set = { name: Tri; time?: boolean; rows: Row[] };

export function SimChart({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const sets: Set[] = w.sets || [];
  const [si, setSi] = useState(0);
  const [kind, setKind] = useState<Kind>(w.type || 'bar');
  const [vals, setVals] = useState<number[][]>(sets.map(s => s.rows.map(r => r[1])));
  const set = sets[si], rows: Row[] = set ? set.rows.map((r, i) => [r[0], vals[si][i]]) : [];
  const p = usePlayer(rows.length);
  const H = heights(rows), S = slices(rows), sum = total(rows), max = Math.max(0, ...rows.map(r => r[1]));
  const cur = p.n > 0 ? p.n - 1 : -1, done = p.n >= rows.length;
  const pickSet = (i: number) => { setSi(i); p.reset(); };
  const pickKind = (k: Kind) => { setKind(k); p.reset(); };
  const edit = (i: number, v: string) => { const n = Math.max(0, Math.min(999, Math.round(Number(v) || 0))); setVals(a => a.map((xs, k) => (k === si ? xs.map((x, j) => (j === i ? n : x)) : xs))); };

  const bw = 300 / Math.max(1, rows.length), X = (i: number) => 60 + bw * i + bw / 2, Y = (i: number) => 210 - H[i] * 170;
  const arc = (i: number) => { const s = S[i], P = (a: number) => [200 + 95 * Math.sin(a * Math.PI / 180), 118 - 95 * Math.cos(a * Math.PI / 180)];
    if (s.deg >= 359.99) return <circle key={i} cx={200} cy={118} r={95} fill={INK[i % 8]} />;
    const [x0, y0] = P(s.from), [x1, y1] = P(s.to);
    return <path key={i} d={`M200 118 L${x0} ${y0} A95 95 0 ${s.deg > 180 ? 1 : 0} 1 ${x1} ${y1} Z`} fill={INK[i % 8]} stroke="#0f172a" strokeWidth={2} opacity={i === cur ? 1 : 0.85} />; };
  const shown = rows.slice(0, p.n);

  const say = (i: number) => { const [l, v] = rows[i];
    return kind === 'bar' ? t(`«${l}» = ${v}. Биіктігі: ${v} ÷ ${max} (ең үлкені) = ${pct(H[i])}% бағанның ең биігінен.`, `«${l}» = ${v}. Высота: ${v} ÷ ${max} (наибольшее) = ${pct(H[i])}% от самого высокого столбца.`, `“${l}” = ${v}. Height: ${v} ÷ ${max} (the largest) = ${pct(H[i])}% of the tallest bar.`)
      : kind === 'pie' ? t(`«${l}» = ${v}. Үлесі: ${v} ÷ ${sum} = ${pct(S[i].share)}%, бұрышы: ${pct(S[i].share)}% × 360° ≈ ${deg(S[i].deg)}°.`, `«${l}» = ${v}. Доля: ${v} ÷ ${sum} = ${pct(S[i].share)}%, угол: ${pct(S[i].share)}% × 360° ≈ ${deg(S[i].deg)}°.`, `“${l}” = ${v}. Share: ${v} ÷ ${sum} = ${pct(S[i].share)}%, angle: ${pct(S[i].share)}% × 360° ≈ ${deg(S[i].deg)}°.`)
      : t(`Нүкте (${l}; ${v}). ${i ? `Алдыңғымен сызықпен қосылды: ${v - rows[i - 1][1] >= 0 ? '+' : ''}${v - rows[i - 1][1]}.` : 'Бірінші нүкте.'}`, `Точка (${l}; ${v}). ${i ? `Соединена линией с предыдущей: ${v - rows[i - 1][1] >= 0 ? '+' : ''}${v - rows[i - 1][1]}.` : 'Первая точка.'}`, `Point (${l}; ${v}). ${i ? `Joined to the previous one: ${v - rows[i - 1][1] >= 0 ? '+' : ''}${v - rows[i - 1][1]}.` : 'The first point.'}`); };
  const ok = set ? fits(kind, !!set.time) : true;

  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-2`}>
        {sets.map((s, i) => <button key={i} type="button" aria-pressed={si === i} onClick={() => pickSet(i)} className={`${BTN} ${si === i ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{tr(lang, s.name)}</button>)}
        <span className="mx-1 h-6 w-px bg-slate-600" aria-hidden="true" />
        {(['bar', 'line', 'pie'] as Kind[]).map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => pickKind(k)} className={`${BTN} ${kind === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
          {k === 'bar' ? t('Бағанды', 'Столбчатая', 'Bar') : k === 'line' ? t('Сызықтық', 'Линейная', 'Line') : t('Дөңгелек', 'Круговая', 'Pie')}</button>)}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="overflow-x-auto rounded-2xl border border-slate-600">
          <table className="w-full border-collapse text-left text-base">
            <thead><tr className="bg-slate-800 text-sm text-slate-400"><th className="px-2 py-1">{t('Атауы', 'Название', 'Label')}</th><th className="px-2 py-1">{t('Мәні', 'Значение', 'Value')}</th>
              <th className="px-2 py-1">{kind === 'pie' ? t('Үлес → бұрыш', 'Доля → угол', 'Share → angle') : kind === 'bar' ? t('Биіктік', 'Высота', 'Height') : t('Өзгеріс', 'Изменение', 'Change')}</th></tr></thead>
            <tbody>{rows.map((r, i) => <tr key={i} className={`bg-slate-950 ${i === cur ? 'outline outline-2 -outline-offset-2 outline-amber-300' : ''}`}>
              <td className="border border-slate-700 px-2 py-1 font-bold" style={{ color: INK[i % 8] }}>{r[0]}</td>
              <td className="border border-slate-700 px-1 py-1"><input type="number" min={0} max={999} value={r[1]} onChange={e => edit(i, e.target.value)} aria-label={`${r[0]}: ${t('мәні', 'значение', 'value')}`} className="w-20 rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 font-mono text-slate-100" /></td>
              <td className="border border-slate-700 px-2 py-1 font-mono text-sm text-slate-300">{i < p.n ? (kind === 'pie' ? `${pct(S[i].share)}% → ${deg(S[i].deg)}°` : kind === 'bar' ? `${pct(H[i])}%` : i ? `${r[1] - rows[i - 1][1] >= 0 ? '+' : ''}${r[1] - rows[i - 1][1]}` : '—') : ''}</td></tr>)}
              <tr className="bg-slate-800 text-sm"><td className="px-2 py-1 text-slate-400">{t('Барлығы', 'Всего', 'Total')}</td><td className="px-2 py-1 font-mono font-bold">{sum}</td><td className="px-2 py-1 font-mono text-slate-400">{kind === 'pie' ? '100% = 360°' : ''}</td></tr>
            </tbody>
          </table>
        </div>
        <svg viewBox="0 0 400 240" className="mx-auto max-h-80 w-full rounded-2xl border border-slate-600 bg-white" role="img" aria-label={t('Диаграмма', 'Диаграмма', 'Chart')}>
          {kind !== 'pie' && <><line x1={50} y1={210} x2={370} y2={210} stroke="#CBD5E1" strokeWidth={2} /><text x={44} y={214} fontSize={12} textAnchor="end" fill="#64748B">0</text><text x={44} y={44} fontSize={12} textAnchor="end" fill="#64748B">{max}</text></>}
          {kind === 'bar' && shown.map((r, i) => <g key={i}><rect x={X(i) - bw * 0.32} y={Y(i)} width={bw * 0.64} height={210 - Y(i)} rx={3} fill={INK[i % 8]} stroke={i === cur ? '#F59E0B' : 'none'} strokeWidth={3} /><text x={X(i)} y={Y(i) - 6} fontSize={14} fontWeight={800} textAnchor="middle" fill="#0F172A">{r[1]}</text></g>)}
          {kind === 'line' && <><polyline points={shown.map((_, i) => `${X(i)},${Y(i)}`).join(' ')} fill="none" stroke="#7C3AED" strokeWidth={4} />
            {shown.map((r, i) => <g key={i}><circle cx={X(i)} cy={Y(i)} r={i === cur ? 8 : 6} fill={i === cur ? '#F59E0B' : '#7C3AED'} /><text x={X(i)} y={Y(i) - 12} fontSize={13} fontWeight={800} textAnchor="middle" fill="#0F172A">{r[1]}</text></g>)}</>}
          {kind !== 'pie' && rows.map((r, i) => <text key={i} x={X(i)} y={228} fontSize={11} textAnchor="middle" fill="#64748B">{r[0].length > 10 ? r[0].slice(0, 9) + '…' : r[0]}</text>)}
          {kind === 'pie' && (shown.length ? shown.map((_, i) => arc(i)) : <circle cx={200} cy={118} r={95} fill="none" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 5" />)}
        </svg>
      </div>

      <Controls p={p} max={rows.length} lang={lang} />
      {cur < 0 ? <Say>{t('«Қадам» бас: кестенің әр жолы диаграммада бір баған, нүкте немесе сектор болады. Мәндерді өзгертуге болады.', 'Нажми «Шаг»: каждая строка таблицы станет столбцом, точкой или сектором. Значения можно менять.', 'Press “Step”: each row of the table becomes a bar, a point or a slice. You can change the values.')}</Say>
        : !done ? <Say>{say(cur)}</Say>
        : <Say tone={ok ? 'ok' : 'warn'}>{say(cur)} {ok
          ? t('Бұл деректерге бұл түр жарайды.', 'Для этих данных этот вид подходит.', 'This type fits this data.')
          : set?.time ? t('Бірақ айлар — бүтіннің бөліктері емес, уақыт: дөңгелек диаграмма өзгерісті көрсетпейді. Сызықтық не бағанды таңда.', 'Но месяцы — не части целого, а время: круговая диаграмма не покажет изменение. Выбери линейную или столбчатую.', 'But months are time, not parts of a whole: a pie cannot show change. Choose line or bar.')
          : t('Бірақ жанрлардың арасында уақыт жоқ: сызық олардың арасында «өсу» бар сияқты көрсетеді. Бағанды не дөңгелек таңда.', 'Но между жанрами нет времени: линия создаёт ложный «рост». Выбери столбчатую или круговую.', 'But genres are not time: a line suggests a “growth” between them. Choose bar or pie.')}</Say>}
    </div>
  );
}
