// The teacher's watch over an exam (107): the live view of an opening, the results with a suspicion level,
// and one student's report on a time line (leaves, pastes, the time of each answer).
import { useEffect, useState } from 'react';
import { ArrowLeft, Lock, Plus } from 'lucide-react';
import { sb } from '../config';
import { Button } from '../ui';
import { ScratchView } from './Scratch';
import { paper, type Exam, type Focus, type Res, type Sc } from './ExamPanel';

export type Lk = { exam_id: string; student_id: string; locked: boolean; reason: string | null; locked_at: string };
export type Data = { exams: Exam[]; res: Res[]; focus: Focus[]; locks: Lk[]; scratch: Sc[]; names: Record<string, string>; roster: Record<string, string[]>; slides: any[] };

const AWAY = new Set(['hidden', 'blur', 'fullscreen_exit']);
export const KIND: Record<string, string> = { hidden: 'басқа бетке өтті', blur: 'басқа терезеге өтті', fullscreen_exit: 'толық экраннан шықты', paste: 'мәтін қойды', start: 'бастады' };
export const clock = (iso: string) => new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const hm = (iso: string) => new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
export const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}`;
const mins = (ms: number) => (ms >= 60000 ? `${Math.round(ms / 60000)} мин` : `${Math.round(ms / 1000)} с`);
const short = (n: string) => { const [a, b] = n.split(' '); return b ? `${a} ${b[0]}.` : a; };

/** The items a student answers: a task, or each part of a «parts» task (the same keys the exam page logs). */
export function itemsOf(slides: any[]) {
  return slides.flatMap((s, i) => {
    if (s.type !== 'quiz' && !(s.type === 'task' && !s.criteria && !s.levels && !s.sql)) return [];
    const n = s.templateId === 'parts' ? (s.xtext?.[0]?.parts || s.parts || []).length : 0;
    return n ? Array.from({ length: n }, (_, k) => `${i}.${k}`) : [String(i)];
  });
}

/** Everything about one student in one opening, from the event log. */
export function statOf(d: Data, examId: string, sid: string) {
  const ev = d.focus.filter(x => x.exam_id === examId && x.student_id === sid);
  const res = d.res.find(r => r.exam_id === examId && r.student_id === sid);
  const lock = d.locks.find(x => x.exam_id === examId && x.student_id === sid && x.locked);
  const start = ev.find(x => x.kind === 'start')?.at;
  const leaves = ev.filter(x => AWAY.has(x.kind) && x.ms === null), backs = ev.filter(x => AWAY.has(x.kind) && x.ms !== null);
  const awayMs = backs.reduce((t, x) => t + (x.ms || 0), 0), pastes = ev.filter(x => x.kind === 'paste').length;
  const answers = ev.filter(x => x.kind === 'answer' && x.item);
  const lastAway = [...ev].reverse().find(x => AWAY.has(x.kind));
  const outSince = !res && lastAway && lastAway.ms === null ? lastAway.at : null;
  // an answer right after coming back (within 15 s) is worth a look
  const quick = answers.filter(a => backs.some(b => { const t = +new Date(a.at) - +new Date(b.at); return t >= 0 && t <= 15000; })).length;
  const score = leaves.length + awayMs / 30000 + pastes * 2 + quick * 2;
  const risk = score === 0 ? 0 : score < 5 ? 1 : score < 15 ? 2 : 3;
  return { ev, res, lock, start, leaves: leaves.length, awayMs, pastes, answers, done: new Set(answers.map(a => a.item!)), outSince, risk };
}
export const RISK = [
  { t: 'Жоқ', c: 'bg-success-soft text-text' }, { t: 'Төмен', c: 'bg-surface-2 text-text' },
  { t: 'Орташа', c: 'bg-warning-soft text-text' }, { t: 'Жоғары', c: 'bg-danger text-on-danger' },
];
const Stat = ({ label, value, tone = '' }: { label: string; value: React.ReactNode; tone?: string }) => (
  <div className={`rounded-xl border px-3 py-2 ${tone || 'border-border bg-surface'}`}><p className="text-xs text-text-secondary">{label}</p><p className="text-xl font-bold tabular-nums">{value}</p></div>
);
const Back = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button type="button" onClick={onClick} className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-accent cursor-pointer"><ArrowLeft size={16} aria-hidden="true" />{label}</button>
);

/** One opening while it runs: a tile per student, the latest events, and the teacher's buttons. */
export function LiveView({ d, exam, title, act, busy, back, openStudent }: { d: Data; exam: Exam; title: string; busy: boolean;
  act: (fn: () => PromiseLike<{ error: { message: string } | null }>) => void; back: () => void; openStudent: (sid: string) => void }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const total = itemsOf(d.slides).length || 1, ids = d.roster[exam.id] || [];
  const tiles = ids.map(id => ({ id, name: d.names[id] || '…', s: statOf(d, exam.id, id) }))
    .map(t => ({ ...t, k: t.s.res ? 'ok' : t.s.lock ? 'lock' : t.s.outSince ? 'out' : t.s.start ? 'w' : 'no' }));
  const order = { out: 0, lock: 1, w: 2, no: 3, ok: 4 } as Record<string, number>;
  tiles.sort((a, b) => order[a.k] - order[b.k] || a.name.localeCompare(b.name, 'kk'));
  const n = (k: string) => tiles.filter(t => t.k === k).length;
  const left = exam.closes_at ? +new Date(exam.closes_at) - now : null;
  const feed = d.focus.filter(x => x.exam_id === exam.id).sort((a, b) => a.at.localeCompare(b.at)).slice(-40).reverse().map(x => ({
    ...x, what: x.kind === 'answer' ? `${(x.item || '').replace(/^(\d+)(?:\.(\d+))?$/, (_, t, p) => `${+t + 1}${p !== undefined ? String.fromCharCode(97 + +p) : ''}`)} жауап берді`
      : AWAY.has(x.kind) && x.ms !== null ? `оралды · ${mins(x.ms)} тыс болды` : KIND[x.kind] || x.kind,
    dot: x.kind === 'answer' ? 'bg-accent' : x.kind === 'paste' ? 'bg-violet-500' : AWAY.has(x.kind) ? (x.ms === null ? 'bg-danger' : 'bg-success') : 'bg-border' }));
  const live = !exam.closes_at || +new Date(exam.closes_at) > now;
  return (
    <div className="space-y-4">
      <Back onClick={back} label="Ашылымдар" />
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border p-3">
        <div className="min-w-0 flex-1"><p className="text-xs text-text-secondary">{title} · {hm(exam.opens_at)} басталды</p><h4 className="text-lg font-black">Тікелей бақылау</h4></div>
        {left !== null && <div className="text-right"><p className="text-xs text-text-secondary">{live ? 'Қалды' : 'Жабылды'}</p><p className="font-mono text-2xl font-bold">{live ? mmss(Math.max(0, left)) : hm(exam.closes_at!)}</p></div>}
        {exam.per_student_mins && <div className="text-right"><p className="text-xs text-text-secondary">Әрқайсысына</p><p className="text-2xl font-bold">{exam.per_student_mins} мин</p></div>}
        {live && (exam.closes_at || exam.per_student_mins) && <Button variant="secondary" disabled={busy} onClick={() => act(() => sb.rpc('cf_exam_extend', { p_exam: exam.id, p_minutes: 5 }))} className="gap-1"><Plus size={14} aria-hidden="true" />5 мин</Button>}
        {live && <Button variant="secondary" disabled={busy} onClick={() => act(() => sb.rpc('cf_exam_close', { p_exam: exam.id }))} className="gap-1.5"><Lock size={14} aria-hidden="true" />Жабу</Button>}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        <Stat label="Жазып жатыр" value={n('w')} /><Stat label="Тапсырды" value={n('ok')} />
        <Stat label="Қазір тыс" value={n('out')} tone={n('out') ? 'border-danger bg-danger-soft' : ''} />
        <Stat label="Бұғатталды" value={n('lock')} tone={n('lock') ? 'border-warning bg-warning-soft' : ''} /><Stat label="Кірмеді" value={n('no')} />
      </div>
      <div className="flex flex-wrap items-start gap-4">
        <ul className="grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fill,minmax(250px,1fr))] content-start gap-2">
          {tiles.map(t => { const s = t.s, got = s.res ? total : s.done.size, last = s.ev[s.ev.length - 1]; return (
            <li key={t.id} className={`space-y-2 rounded-xl bg-surface p-3 ${t.k === 'out' ? 'border-2 border-danger' : t.k === 'lock' ? 'border-2 border-warning' : t.k === 'no' ? 'border border-dashed border-border' : 'border border-border'}`}>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => openStudent(t.id)} className="min-w-0 flex-1 truncate text-left text-sm font-semibold hover:underline cursor-pointer">{t.name}</button>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${t.k === 'out' ? 'bg-danger text-on-danger' : t.k === 'lock' ? 'bg-warning-soft' : t.k === 'ok' ? 'bg-success-soft' : t.k === 'w' ? 'bg-accent-soft text-on-accent-soft' : 'bg-surface-2 text-text-secondary'}`}>
                  {t.k === 'out' ? `Қазір тыс · ${mmss(now - +new Date(s.outSince!))}` : t.k === 'lock' ? 'Бұғатталды' : t.k === 'ok' ? 'Тапсырды' : t.k === 'w' ? 'Жазып жатыр' : 'Кірмеді'}</span>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-text-secondary"><span>Жауап</span><span className="tabular-nums">{got} / {total}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2"><div className={`h-1.5 rounded-full ${t.k === 'ok' ? 'bg-success' : 'bg-accent'}`} style={{ width: `${Math.round((got / total) * 100)}%` }} /></div>
              </div>
              <div className="flex justify-between gap-2 text-xs">
                <span className={s.leaves ? 'font-semibold text-danger' : 'text-text-secondary'}>Тыс: {s.leaves ? `${s.leaves} рет${s.awayMs ? ` · ${mmss(s.awayMs)}` : ''}` : 'жоқ'}</span>
                <span className="truncate text-text-secondary">{exam.per_student_mins && s.start && !s.res ? `қалды ${mmss(Math.max(0, +new Date(s.start) + exam.per_student_mins * 60000 - now))}` : last ? hm(last.at) : ''}</span>
              </div>
              {t.k === 'lock' && <><p className="text-xs text-text-secondary">{s.lock?.reason}</p>
                <Button disabled={busy} onClick={() => act(() => sb.rpc('cf_exam_unlock', { p_exam: exam.id, p_student: t.id }))} className="w-full !min-h-[40px] text-sm">Рұқсат беру</Button></>}
            </li>); })}
          {!tiles.length && <li className="text-sm text-text-muted">Оқушылар тізімі бос.</li>}
        </ul>
        <aside className="min-w-0 flex-[1_1_260px] rounded-xl border border-border p-3">
          <h5 className="mb-1 text-sm font-bold">Оқиғалар</h5>
          {!feed.length ? <p className="text-sm text-text-muted">Әлі ештеңе жоқ.</p> : <ol className="max-h-[480px] overflow-auto text-sm">{feed.map((x, i) => (
            <li key={i} className="flex gap-2 border-b border-border/60 py-1.5"><span className="shrink-0 font-mono text-xs text-text-secondary">{clock(x.at)}</span>
              <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${x.dot}`} /><span><b className="font-semibold">{short(d.names[x.student_id] || '…')}</b> {x.what}</span></li>))}</ol>}
        </aside>
      </div>
    </div>
  );
}

/** All results of the lesson: score, time spent, leaves, and the suspicion level; the most suspect first. */
export function ResultsView({ d, back, className, openStudent }: { d: Data; back: () => void; className: (id: string | null) => string; openStudent: (exam: string, sid: string) => void }) {
  const [only, setOnly] = useState(false);
  const rows = d.res.map(r => ({ r, s: statOf(d, r.exam_id, r.student_id) }))
    .sort((a, b) => b.s.risk - a.s.risk || (b.s.leaves - a.s.leaves));
  const shown = only ? rows.filter(x => x.s.risk >= 2) : rows;
  const spent = (x: (typeof rows)[number]) => (x.s.start ? +new Date(x.r.submitted_at) - +new Date(x.s.start) : 0);
  const avg = rows.length ? Math.round(rows.reduce((t, x) => t + (x.r.max_points ? x.r.points / x.r.max_points : 0), 0) / rows.length * 100) : 0;
  const withTime = rows.filter(spent), avgT = withTime.length ? withTime.reduce((t, x) => t + spent(x), 0) / withTime.length : 0;
  const high = rows.filter(x => x.s.risk === 3).length;
  return (
    <div className="space-y-4">
      <Back onClick={back} label="Ашылымдар" />
      <h4 className="text-lg font-black">Нәтижелер</h4>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Тапсырды" value={rows.length} /><Stat label="Орташа" value={`${avg}%`} />
        <Stat label="Орташа уақыт" value={avgT ? mins(avgT) : '—'} /><Stat label="Күдігі жоғары" value={high} tone={high ? 'border-danger bg-danger-soft' : ''} />
      </div>
      <div className="flex flex-wrap gap-2">
        {[['Барлығы', false, rows.length], ['Күдікті', true, rows.filter(x => x.s.risk >= 2).length]].map(([t, v, n]) => (
          <button key={String(t)} type="button" aria-pressed={only === v} onClick={() => setOnly(v as boolean)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-semibold cursor-pointer ${only === v ? 'bg-text text-bg' : 'border border-border bg-surface hover:bg-surface-2'}`}>{t} · {n}</button>))}
      </div>
      {!shown.length ? <p className="text-sm text-text-muted">Нәтиже жоқ.</p> : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="bg-surface-2 text-left text-xs text-text-secondary">
              <th className="px-3 py-2 font-semibold">Оқушы</th><th className="px-3 py-2 font-semibold">Ұпай</th><th className="px-3 py-2 font-semibold">Басталды → Тапсырды</th>
              <th className="px-3 py-2 font-semibold">Жұмсады</th><th className="px-3 py-2 font-semibold">Назардан тыс</th><th className="px-3 py-2 font-semibold">Күдік</th></tr></thead>
            <tbody>{shown.map(({ r, s }) => { const pct = r.max_points ? Math.round((r.points / r.max_points) * 100) : 0, ms = s.start ? +new Date(r.submitted_at) - +new Date(s.start) : 0; return (
              <tr key={r.exam_id + r.student_id} className={`border-t border-border/60 ${s.risk === 3 ? 'bg-danger-soft' : ''}`}>
                <td className="px-3 py-2.5"><button type="button" onClick={() => openStudent(r.exam_id, r.student_id)} className="text-left font-semibold hover:underline cursor-pointer">{r.profiles?.full_name || d.names[r.student_id] || '—'}</button>
                  <div className="text-xs text-text-secondary">{className(d.exams.find(e => e.id === r.exam_id)?.class_id ?? null)}</div></td>
                <td className="px-3 py-2.5"><div className="flex items-center gap-2"><b className="w-14 shrink-0 whitespace-nowrap tabular-nums">{r.points} / {r.max_points}</b>
                  <div className="h-1.5 min-w-[60px] flex-1 rounded-full bg-surface-2"><div className={`h-1.5 rounded-full ${pct >= 75 ? 'bg-success' : pct >= 50 ? 'bg-accent' : 'bg-warning'}`} style={{ width: `${pct}%` }} /></div>
                  <span className="w-10 text-right text-xs text-text-secondary">{pct}%</span></div></td>
                <td className="px-3 py-2.5 tabular-nums">{s.start ? hm(s.start) : '—'} → {hm(r.submitted_at)}</td>
                <td className="px-3 py-2.5 tabular-nums">{ms ? mins(ms) : '—'}</td>
                <td className="px-3 py-2.5"><div className="flex flex-wrap gap-1">
                  {s.leaves > 0 && <span className="rounded-full bg-danger-soft px-2 py-0.5 text-xs font-semibold">{s.leaves} рет</span>}
                  {s.awayMs > 0 && <span className="rounded-full bg-danger-soft px-2 py-0.5 text-xs font-semibold tabular-nums">{mmss(s.awayMs)}</span>}
                  {s.pastes > 0 && <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-800">қою {s.pastes}</span>}
                  {!s.leaves && !s.pastes && <span className="text-text-muted">—</span>}</div></td>
                <td className="px-3 py-2.5"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${RISK[s.risk].c}`}>{RISK[s.risk].t}</span></td>
              </tr>); })}</tbody>
          </table>
        </div>)}
      <p className="text-xs text-text-secondary">Күдік: шығу саны, тыс жүрген уақыт, қойылған мәтін және оралған бойда берілген жауаптар бойынша есептеледі. Оқушы атын басыңыз, толық есеп ашылады.</p>
    </div>
  );
}

/** One student in one opening: a time line from start to sending, then every answer with its time. */
export function StudentView({ d, examId, sid, back }: { d: Data; examId: string; sid: string; back: () => void }) {
  const s = statOf(d, examId, sid), exam = d.exams.find(e => e.id === examId)!, name = d.names[sid] || s.res?.profiles?.full_name || '—';
  const t0 = +new Date(s.start || exam.opens_at), t1 = Math.max(t0 + 60000, +new Date(s.res?.submitted_at || (exam.closes_at && +new Date(exam.closes_at) < Date.now() ? exam.closes_at : new Date().toISOString())));
  const x = (iso: string) => Math.min(100, Math.max(0, ((+new Date(iso) - t0) / (t1 - t0)) * 100));
  const backs = s.ev.filter(e => AWAY.has(e.kind) && e.ms !== null);
  const awayBars = backs.map(e => ({ l: x(new Date(+new Date(e.at) - (e.ms || 0)).toISOString()), r: x(e.at), e }));
  if (s.outSince) awayBars.push({ l: x(s.outSince), r: 100, e: s.ev[s.ev.length - 1] });
  const lastAt: Record<string, string> = {}; s.answers.forEach(a => { lastAt[a.item!] = a.at; });
  const ansTimes = s.answers.map(a => +new Date(a.at)).sort((a, b) => a - b);
  const flag = (iso?: string) => {
    if (!iso) return null; const t = +new Date(iso);
    const b = backs.find(e => { const g = t - +new Date(e.at); return g >= 0 && g <= 15000; });
    const p = s.ev.find(e => e.kind === 'paste' && t - +new Date(e.at) >= 0 && t - +new Date(e.at) <= 15000);
    return b ? { t: `${mins(b.ms || 0)} тыс → оралған соң ${Math.round((t - +new Date(b.at)) / 1000)} с`, c: 'bg-danger-soft' } : p ? { t: 'мәтін қойды', c: 'bg-violet-100 text-violet-800' } : null;
  };
  const think = (iso?: string) => { if (!iso) return ''; const t = +new Date(iso), p = [t0, ...ansTimes].filter(v => v < t).pop() ?? t0; return mmss(t - p); };
  const tasks = s.res ? paper(d.slides, s.res) : [];
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(f => new Date(t0 + f * (t1 - t0)).toISOString());
  const sc = d.scratch.filter(z => z.exam_id === examId && z.student_id === sid && z.strokes?.length);
  return (
    <div className="space-y-4">
      <Back onClick={back} label="Артқа" />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-border p-4">
        <h4 className="min-w-0 flex-1 text-xl font-black">{name}</h4>
        {s.res && <div><p className="text-xs text-text-secondary">Ұпай</p><p className="text-lg font-bold">{s.res.points} / {s.res.max_points}</p></div>}
        <div><p className="text-xs text-text-secondary">Басталды → Тапсырды</p><p className="text-lg font-bold tabular-nums">{s.start ? hm(s.start) : '—'} → {s.res ? hm(s.res.submitted_at) : '…'}</p></div>
        <div><p className="text-xs text-text-secondary">Тыс жүрді</p><p className={`text-lg font-bold ${s.leaves ? 'text-danger' : ''}`}>{s.leaves} рет · {mmss(s.awayMs)}</p></div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${RISK[s.risk].c}`}>Күдік: {RISK[s.risk].t.toLowerCase()}</span>
      </div>
      <section className="space-y-2 rounded-2xl border border-border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><h5 className="font-bold">Уақыт сызығы</h5>
          <div className="flex flex-wrap gap-3 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-3.5 rounded-sm bg-danger" />Назардан тыс</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-violet-600" />Мәтін қойды</span>
            <span className="inline-flex items-center gap-1"><span className="h-3 w-0.5 bg-accent" />Жауап берді</span></div></div>
        <div className="relative h-16 rounded-lg bg-surface-2" role="img" aria-label={`Уақыт сызығы: ${s.leaves} шығу, ${s.pastes} мәтін қою, ${s.answers.length} жауап`}>
          {awayBars.map((b, i) => <div key={'a' + i} title={`${clock(b.e.at)} ${KIND[b.e.kind] || ''}${b.e.ms ? ` · ${mins(b.e.ms)}` : ''}`} className="absolute top-2.5 h-9 rounded bg-danger" style={{ left: `${b.l}%`, width: `${Math.max(0.4, b.r - b.l)}%` }} />)}
          {s.ev.filter(e => e.kind === 'paste').map((e, i) => <div key={'p' + i} title={`${clock(e.at)} мәтін қойды`} className="absolute top-0.5 h-2.5 w-2.5 rotate-45 rounded-sm bg-violet-600" style={{ left: `calc(${x(e.at)}% - 5px)` }} />)}
          {s.answers.map((e, i) => <div key={'q' + i} title={`${clock(e.at)} жауап`} className="absolute bottom-1 h-3 w-0.5 bg-accent" style={{ left: `${x(e.at)}%` }} />)}
        </div>
        <div className="flex justify-between font-mono text-xs text-text-secondary">{ticks.map(t => <span key={t}>{hm(t)}</span>)}</div>
      </section>
      <div className="flex flex-wrap items-start gap-4">
        <section className="min-w-0 flex-[999_1_560px] space-y-4 rounded-2xl border border-border p-4">
          <h5 className="font-bold">Сұрақтар бойынша</h5>
          {!s.res ? <p className="text-sm text-text-muted">Әлі тапсырмады.</p> : tasks.map(p => {
            const rows = 'parts' in p && p.parts ? p.parts.map((q: any, k: number) => ({ k: String.fromCharCode(97 + k), item: `${p.d.i}.${k}`, q: q.text, a: q.work || q.got || '', ok: q.pts >= q.max, pts: `${q.pts}/${q.max}`, right: q.key }))
              : [{ k: '', item: String(p.d.i), q: p.prompt, a: p.mine, ok: p.d.ok, pts: `${p.d.pts}/${p.d.max}`, right: p.right }];
            return (
              <div key={p.d.i} className="space-y-1.5">
                <h6 className="flex flex-wrap items-baseline gap-2 text-sm font-bold">{p.title}{p.d.v && <span className="rounded bg-accent-soft px-1.5 text-xs text-on-accent-soft">нұсқа {p.d.v}</span>}<span className="ml-auto tabular-nums">{p.d.pts} / {p.d.max}</span></h6>
                <div className="overflow-x-auto rounded-lg border border-border">
                  <table className="w-full min-w-[720px] table-fixed text-sm">
                    <thead><tr className="bg-surface-2 text-left text-xs text-text-secondary"><th className="w-8 px-2 py-1.5" /><th className="w-[30%] px-2 py-1.5 font-semibold">Сұрақ</th><th className="w-[24%] px-2 py-1.5 font-semibold">Жауабы</th>
                      <th className="w-[8%] px-2 py-1.5 font-semibold">Ұпай</th><th className="w-[12%] px-2 py-1.5 font-semibold">Жауап берді</th><th className="w-[9%] px-2 py-1.5 font-semibold">Ойланды</th><th className="px-2 py-1.5 font-semibold">Белгі</th></tr></thead>
                    <tbody>{rows.map((r: any) => { const at = lastAt[r.item], f = flag(at); return (
                      <tr key={r.item} className="border-t border-border/60 align-top">
                        <td className="px-2 py-2 font-semibold text-accent">{r.k}</td>
                        <td className="break-words px-2 py-2">{r.q}</td>
                        <td className="break-words px-2 py-2 font-mono text-xs">{r.a || '— жоқ'}{!r.ok && r.right && <div className="font-sans text-text-secondary">дұрысы: {r.right}</div>}</td>
                        <td className={`px-2 py-2 font-bold tabular-nums ${r.ok ? 'text-success' : 'text-danger'}`}>{r.pts}</td>
                        <td className="px-2 py-2 font-mono text-xs">{at ? clock(at) : '—'}</td>
                        <td className="px-2 py-2 font-mono text-xs">{think(at) || '—'}</td>
                        <td className="px-2 py-2">{f ? <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${f.c}`}>{f.t}</span> : <span className="text-text-muted">—</span>}</td>
                      </tr>); })}</tbody>
                  </table>
                </div>
              </div>); })}
        </section>
        <aside className="min-w-0 flex-[1_1_260px] space-y-3 rounded-2xl border border-border p-4">
          <h5 className="font-bold">Шығулар</h5>
          {!s.leaves && !s.pastes ? <p className="text-sm text-text-muted">Шыққан жоқ.</p> : <ol className="text-sm">{s.ev.filter(e => (AWAY.has(e.kind) && e.ms === null) || e.kind === 'paste').map((e, i) => {
            const ret = AWAY.has(e.kind) ? backs.find(b => b.kind === e.kind && +new Date(b.at) >= +new Date(e.at)) : null; return (
              <li key={i} className="flex gap-2 border-b border-border/60 py-1.5"><span className="shrink-0 font-mono text-xs text-text-secondary">{clock(e.at)}</span><span className="flex-1">{KIND[e.kind] || e.kind}</span>
                {ret?.ms != null && <b className="font-mono text-xs text-danger">{mmss(ret.ms)}</b>}</li>); })}</ol>}
          {sc.length > 0 && <><h5 className="pt-2 font-bold">Шимай қағаз: {sc.length} парақ</h5><div className="grid grid-cols-2 gap-2">{sc.map(z => <ScratchView key={z.sheet} sheet={z.strokes} className="w-full" />)}</div></>}
        </aside>
      </div>
    </div>
  );
}
