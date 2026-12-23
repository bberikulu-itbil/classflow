import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, BookOpen, ChevronDown, ClipboardCheck, Clock, DoorOpen, HelpCircle, Minus, Target, Trash2, TrendingUp, Users, X } from 'lucide-react';
import { ExamPaperDialog } from './ExamPanel';
import { sb } from '../config';
import { addCol, setMark } from '../journal/store';
import { quarterOf, schoolYear } from '../lessons/model';
import { byName } from '../views/session';
import { METHODS, courseTotal, markOf, pctOf, percentiles, type Method } from './grading';
import { gradeOfPct } from '../journal/grades';

// Data: cf_module_results / cf_module_task_stats / cf_delete_session (migration 066).
type Row = { session_id: string; lesson_id: string; class_id: string | null; class_name: string | null; started_at: string; student_id: string; full_name: string; points: number; max_points: number; done: number; tasks: number; /** the partner's name when the work was done in a pair (099) */ pair_with?: string | null };
type Stat = { task_id: string; session_id: string; lesson_id: string; class_id: string | null; kind: string; prompt: string | null; options: string[] | null; points: number; subs: number; correct: number; wrong_answer: string | null; wrong_count: number | null };
type Col = { key: string; session_id: string; lesson_id: string; started_at: string; max: number; tasks: number };
type Me = { id: string; school_id: string };
type Exam = { id: string; kind: 'bzb' | 'tzb'; res: Map<string, { points: number; max: number }> };
const ALL = 'all'; // the whole course; 'q:2' = one quarter's modules

const day = (iso: string) => new Date(iso).toLocaleDateString('ru-RU'); // 04.11.2026, as in the school journal
const avgOf = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);
/** Heatmap colour by percent; the number is always printed on top, so colour is never the only signal. */
const heat = (p: number | null) => (p === null ? '#E2E8F0' : p < 50 ? '#FCA5A5' : p < 70 ? '#FDE68A' : p < 85 ? '#BBF7D0' : '#4ADE80');
const LEGEND: [string, string][] = [['<50', '#FCA5A5'], ['50–69', '#FDE68A'], ['70–84', '#BBF7D0'], ['85+', '#4ADE80'], ['қатыспады', '#E2E8F0']];

export function ModuleAnalytics({ me, courseId, modules, titleOf, onChanged, reloadKey = 0 }: {
  /** changes when the page changed sessions (class assigned, deleted) */ reloadKey?: number;
  me: Me; courseId: string; modules: { id: string; title: string; lessonIds: string[]; quarter?: number | null }[]; titleOf: (lessonId: string) => string; onChanged?: () => void;
}) {
  const [modId, setModId] = useState(modules.length > 1 ? ALL : modules[0]?.id || '');
  const [rows, setRows] = useState<Row[] | null>(null);
  const [stats, setStats] = useState<Stat[]>([]);
  const [err, setErr] = useState('');
  const [cls, setCls] = useState(() => { try { return localStorage.getItem('cf_an_class') || ''; } catch { return ''; } });
  const [view, setView] = useState<'class' | 'compare'>('class');
  const [roster, setRoster] = useState<Record<string, { id: string; full_name: string }[]>>({});
  const [grade, setGrade] = useState<Col | null>(null);
  const [peek, setPeek] = useState<{ col: Col; student: string; name: string } | null>(null);
  const [tick, setTick] = useState(0);
  const [paper, setPaper] = useState<{ lessonId: string; student: string; name: string } | null>(null);
  /** БЖБ / ТЖБ of the chosen modules: lesson id → student → latest result */
  const [exams, setExams] = useState<Exam[]>([]);
  const multi = !modules.some(m => m.id === modId);
  const sel = modId === ALL ? modules : modId.startsWith('q:') ? modules.filter(m => m.quarter === +modId.slice(2)) : modules.filter(m => m.id === modId);
  const quarters = [...new Set(modules.map(m => m.quarter).filter((q): q is number => !!q))].sort();

  useEffect(() => {
    if (!modId) return;
    setRows(null);
    (async () => {
      const ids = sel.map(m => m.id); // shortcut: one call per module, fine for courses of a few modules; a course-wide SQL function if courses grow large
      const got = await Promise.all(ids.map(id => Promise.all([sb.rpc('cf_module_results', { p_module: id }), sb.rpc('cf_module_task_stats', { p_module: id })])));
      const bad = got.find(([r]) => r.error);
      if (bad) { setErr(bad[0].error!.message); setRows([]); return; }
      setErr(''); setRows(got.flatMap(([r]) => (r.data || []) as Row[])); setStats(got.flatMap(([, s]) => (s.data || []) as Stat[]));
      const ex = ((await sb.from('cf_curr_lessons').select('lesson_id,module_id,position').in('module_id', ids).eq('exam', true)).data || [])
        .sort((a, b) => ids.indexOf(a.module_id) - ids.indexOf(b.module_id) || a.position - b.position);
      const res = ex.length ? (await sb.from('cf_exam_results').select('lesson_id,student_id,points,max_points,submitted_at').in('lesson_id', ex.map(x => x.lesson_id)).order('submitted_at')).data || [] : [];
      const isT = (x: { lesson_id: string; module_id: string }) => /ТЖБ/i.test(titleOf(x.lesson_id) + ' ' + (modules.find(m => m.id === x.module_id)?.title || '')); // ТЖБ = an exam named so, or in a module named so
      setExams(ex.map(x => ({ id: x.lesson_id as string, kind: isT(x) ? 'tzb' : 'bzb', res: new Map(res.filter(y => y.lesson_id === x.lesson_id).map(y => [y.student_id as string, { points: y.points as number, max: y.max_points as number }])) }))); // ordered by time: the latest attempt wins
    })();
  }, [modId, tick, reloadKey]);

  const classes = useMemo(() => [...new Map((rows || []).map(r => [r.class_id || '-', r.class_name || 'Сыныпсыз'])).entries()].sort((a, b) => byName(a[1], b[1])), [rows]);
  const cur = classes.some(([k]) => k === cls) ? cls : classes[0]?.[0] || '';
  const pickClass = (k: string) => { setCls(k); setView('class'); try { localStorage.setItem('cf_an_class', k); } catch { /* remembered for this visit only */ } };

  useEffect(() => { // the whole class list, so absent students show up too
    if (!cur || cur === '-' || roster[cur]) return;
    void sb.from('profiles').select('id,full_name').eq('role', 'student').eq('class_id', cur).is('removed_at', null)
      .then(({ data }) => setRoster(r => ({ ...r, [cur]: (data || []) as { id: string; full_name: string }[] })));
  }, [cur]);

  const examIds = new Set(exams.map(e => e.id)), planned = [...new Set(sel.flatMap(m => m.lessonIds))].filter(id => !examIds.has(id));
  const mine = (rows || []).filter(r => (r.class_id || '-') === cur);
  const cols: Col[] = [...new Map(mine.map(r => [`${r.session_id}:${r.lesson_id}`, { key: `${r.session_id}:${r.lesson_id}`, session_id: r.session_id, lesson_id: r.lesson_id, started_at: r.started_at, max: r.max_points, tasks: r.tasks }])).values()]
    .sort((a, b) => a.started_at.localeCompare(b.started_at));
  const cell = new Map(mine.map(r => [`${r.student_id}|${r.session_id}:${r.lesson_id}`, r]));
  const names = new Map<string, string>([...(roster[cur] || []).map(s => [s.id, s.full_name] as [string, string]), ...mine.map(r => [r.student_id, r.full_name] as [string, string])]);
  const students = [...names.entries()].sort((a, b) => byName(a[1], b[1]));
  const pct = (sid: string, c: Col) => { const r = cell.get(`${sid}|${c.key}`); return r ? (r.max_points > 0 ? Math.round(pctOf(r.points, r.max_points)) : null) : undefined; };
  const colAvg = cols.map(c => avgOf(students.map(([id]) => pct(id, c)).filter((p): p is number => typeof p === 'number')));

  // the numbers on top: mastery and its change from the lesson before, lessons taught, attendance, who needs attention
  const allP = students.flatMap(([id]) => cols.map(c => pct(id, c))).filter((p): p is number => typeof p === 'number');
  const mastery = avgOf(allP), delta = colAvg.length > 1 ? colAvg[colAvg.length - 1] - colAvg[colAvg.length - 2] : null;
  const taught = new Set(cols.map(c => c.lesson_id)), left = planned.filter(id => !taught.has(id));
  const seen = students.reduce((n, [id]) => n + cols.filter(c => cell.has(`${id}|${c.key}`)).length, 0), slots = students.length * cols.length;
  const attention = students.flatMap(([id, name]) => {
    const ps = cols.map(c => pct(id, c)), missed = ps.filter(p => p === undefined).length, got = ps.filter((p): p is number => typeof p === 'number');
    const low = got.length >= 2 && got.slice(-2).every(p => p < 50);
    return low || missed >= 2 ? [{ id, name, why: [low ? `соңғы 2 сабақта 50%-дан төмен (${got.slice(-2).join('%, ')}%)` : '', missed >= 2 ? `${missed} сабаққа қатыспады` : ''].filter(Boolean).join(' · ') }] : [];
  });
  const trend = (id: string) => {
    const got = cols.map(c => pct(id, c)).filter((p): p is number => typeof p === 'number');
    if (got.length < 2) return 0;
    const last = got[got.length - 1], before = avgOf(got.slice(0, -1));
    return last - before >= 5 ? 1 : before - last >= 5 ? -1 : 0;
  };
  const totalOf = (id: string) => courseTotal(cols.map(c => pct(id, c)).filter((p): p is number => typeof p === 'number'),
    exams.flatMap(e => { const x = e.res.get(id); return x ? [{ kind: e.kind, points: x.points, max: x.max }] : []; }));
  const shownEx = multi ? exams.filter(e => students.some(([id]) => e.res.has(id))) : exams; // course view: hide another class's exam
  const fmt = (p: number | null) => (p === null ? '—' : `${Math.round(p)}%`);
  const hard = stats.filter(s => (s.class_id || '-') === cur && s.subs > 0).map(s => ({ ...s, rate: Math.round((s.correct / s.subs) * 100) }))
    .sort((a, b) => a.rate - b.rate).slice(0, 3);
  const wrongText = (s: Stat) => {
    if (!s.wrong_answer || !s.wrong_count) return '';
    const v = s.kind === 'quiz' && s.options ? s.options[+s.wrong_answer] ?? s.wrong_answer : s.wrong_answer;
    return /^[0-9a-f]{8,}$/.test(v) ? '' : `Жиі қате жауап: «${v.length > 40 ? v.slice(0, 40) + '…' : v}» (${s.wrong_count} оқушы)`;
  };

  if (!modules.length) return null;
  const tabCls = (on: boolean) => `min-h-[40px] rounded-lg px-3 text-sm font-semibold cursor-pointer ${on ? 'bg-surface text-text shadow-sm' : 'text-text-secondary hover:text-text'}`;

  return (
    <section aria-label="Модуль талдауы" className="space-y-4" data-testid="module-analytics">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 flex-col text-xs text-text-muted">Көрсету
          <select value={modId} onChange={e => { setModId(e.target.value); setGrade(null); setPeek(null); }} className="mt-0.5 min-h-[40px] max-w-[22rem] rounded-lg border border-border-input bg-surface px-2 text-sm font-semibold text-text">
            {modules.length > 1 && <option value={ALL}>Бүкіл курс (барлық модуль)</option>}
            {modules.length > 1 && quarters.map(q => <option key={q} value={`q:${q}`}>{q}-тоқсан</option>)}
            <optgroup label="Модульдер">{modules.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</optgroup>
          </select>
        </label>
        {classes.length > 0 && (
          <div className="ml-auto flex flex-wrap items-center gap-1 rounded-xl bg-surface-2 p-1" role="tablist" aria-label="Сынып">
            {classes.map(([k, n]) => <button key={k} type="button" role="tab" aria-selected={view === 'class' && k === cur} onClick={() => pickClass(k)} className={tabCls(view === 'class' && k === cur)}>{n}</button>)}
            {classes.length > 1 && <button type="button" role="tab" aria-selected={view === 'compare'} onClick={() => setView('compare')} className={tabCls(view === 'compare')}>Салыстыру</button>}
          </div>
        )}
      </div>

      {rows === null ? <p className="text-sm text-text-muted">Жүктелуде…</p>
        : err ? <p role="alert" className="text-sm text-danger">{err}</p>
        : !rows.length ? <p className="rounded-xl border border-border bg-surface p-6 text-center text-sm text-text-muted">Бұл модуль бойынша аяқталған сабақ әлі жоқ. Сабақ аяқталғанда нәтижелер осында өздігінен шығады.</p>
        : view === 'compare' ? <Compare rows={rows} classes={classes} titleOf={titleOf} />
        : (<>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Kpi icon={<Target size={14} aria-hidden="true" />} label={multi ? "Меңгерілуі" : "Модуль меңгерілуі"} value={`${mastery}%`}
              sub={delta === null ? 'орташа пайыз' : delta === 0 ? 'алдыңғы сабақпен бірдей' : <span className={`inline-flex items-center gap-0.5 ${delta >= 0 ? 'text-success' : 'text-danger'}`}>{delta >= 0 ? <ArrowUpRight size={12} aria-hidden="true" /> : <ArrowDownRight size={12} aria-hidden="true" />}алдыңғы сабақтан {delta >= 0 ? '+' : '−'}{Math.abs(delta)}%</span>} />
            <Kpi icon={<BookOpen size={14} aria-hidden="true" />} label="Өтілді" value={`${taught.size} / ${planned.length || taught.size}`} sub={left.length ? `қалды: ${left.slice(0, 2).map(titleOf).map(t => t.split(' ')[0]).join(', ')}${left.length > 2 ? '…' : ''}` : multi ? 'барлығы өтілді' : 'модуль толық өтілді'} />
            <Kpi icon={<Users size={14} aria-hidden="true" />} label="Қатысу" value={slots ? `${Math.round((seen / slots) * 100)}%` : '—'} sub={`${students.length} оқушы × ${cols.length} сабақ`} />
            <Kpi icon={<AlertTriangle size={14} aria-hidden="true" />} label="Назар керек" value={String(attention.length)} sub="төмен нәтиже немесе қатыспау" tone={attention.length ? 'text-danger' : 'text-success'} />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-3 rounded-xl border border-border bg-surface p-4 lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold">Оқушылар × сабақтар</h3>
                <div className="ml-auto flex flex-wrap items-center gap-2 text-[11px] text-text-muted">{LEGEND.map(([t, c]) => <span key={t} className="inline-flex items-center gap-1"><i aria-hidden="true" className="h-3 w-3 rounded" style={{ background: c }} />{t}</span>)}<span className="inline-flex items-center gap-1"><i aria-hidden="true" className="h-3 w-3 rounded outline-dashed outline-2 -outline-offset-1 outline-fuchsia-700" />👥 жұппен</span></div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs text-text-secondary">
                      <th className="sticky left-0 bg-surface py-1 pr-2 text-left font-semibold">Оқушы</th>
                      {cols.map(c => (
                        <th key={c.key} className="min-w-[3.5rem] px-0.5 font-semibold">
                          <button type="button" onClick={() => setGrade(c)} title={`${titleOf(c.lesson_id)} · ${day(c.started_at)} — бағалау`}
                            className="w-full rounded-md px-1 py-1 hover:bg-surface-2 cursor-pointer">{titleOf(c.lesson_id).split(' ')[0]}<span className="block text-[10px] font-normal text-text-muted">{day(c.started_at).slice(0, 5)}</span></button>
                        </th>
                      ))}
                      {shownEx.map(e => <th key={e.id} title={titleOf(e.id)} className="min-w-[3.5rem] border-l-2 border-accent/40 px-1 font-semibold text-accent">{e.kind === 'tzb' ? 'ТЖБ' : 'БЖБ'}<span className="block text-[10px] font-normal text-text-muted">{(titleOf(e.id).split(':')[1] || titleOf(e.id)).trim().split(' ')[0]}</span></th>)}
                      <th className="px-1 text-right font-semibold" title="Сабақтардағы орташа пайыз">Орташа</th>
                      {multi && <><th className="px-1 text-right font-semibold" title="БЖБ ұпайларының қосындысы / ең көп ұпай">БЖБ %</th><th className="px-1 text-right font-semibold">ТЖБ %</th>
                        <th className="border-l-2 border-accent/40 px-1 text-right font-semibold" title="Сабақтар 25% + БЖБ 25% + ТЖБ 50%">Қорытынды</th></>}
                      <th className="px-1 font-semibold">Үрдіс</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(([id, name]) => {
                      const got = cols.map(c => pct(id, c)).filter((p): p is number => typeof p === 'number'), t = trend(id), tot = totalOf(id);
                      return (
                        <tr key={id} className="hover:bg-surface-2/40">
                          <td className="sticky left-0 bg-surface py-0.5 pr-2 font-medium whitespace-nowrap">{name}</td>
                          {cols.map(c => {
                            const p = pct(id, c), r = cell.get(`${id}|${c.key}`);
                            return (
                              <td key={c.key} className="p-0.5">
                                <button type="button" disabled={!r} onClick={() => setPeek({ col: c, student: id, name })} aria-label={`${name}, ${titleOf(c.lesson_id)}: ${r ? `${r.points} / ${r.max_points}` : 'қатыспады'}${r?.pair_with ? `, жұппен: ${r.pair_with}` : ''}`} title={r?.pair_with ? `👥 Жұппен: ${r.pair_with}` : undefined}
                                  className={`relative grid h-8 w-full place-items-center rounded-md text-xs font-bold enabled:cursor-pointer enabled:hover:ring-2 enabled:hover:ring-accent ${r?.pair_with ? 'outline-dashed outline-2 -outline-offset-2 outline-fuchsia-700' : ''}`} style={{ background: p === undefined ? '#E2E8F0' : p === null ? '#DBEAFE' : heat(p), color: '#0f172a' }}>{p === undefined ? '—' : p === null ? '✓' : p}{r?.pair_with && <span aria-hidden="true" className="absolute -right-0.5 -top-1 text-[10px]">👥</span>}</button>
                              </td>
                            );
                          })}
                          {shownEx.map(e => { const x = e.res.get(id), p = x && x.max > 0 ? Math.round(pctOf(x.points, x.max)) : undefined;
                            return <td key={e.id} className="border-l-2 border-accent/40 p-0.5"><button type="button" disabled={!x} onClick={() => setPaper({ lessonId: e.id, student: id, name })} aria-label={`${name}, ${titleOf(e.id)}: ${x ? `${x.points} / ${x.max}` : 'тапсырмады'}`} className="grid h-8 w-full place-items-center rounded-md text-xs font-bold tabular-nums enabled:cursor-pointer enabled:hover:ring-2 enabled:hover:ring-accent" style={{ background: p === undefined ? '#E2E8F0' : heat(p), color: '#0f172a' }}>{x ? `${x.points}/${x.max}` : '—'}</button></td>; })}
                          <td className="px-1 text-right font-black tabular-nums">{got.length ? `${avgOf(got)}%` : '—'}</td>
                          {multi && <><td className="px-1 text-right tabular-nums">{fmt(tot.bzb)}</td><td className="px-1 text-right tabular-nums">{fmt(tot.tzb)}</td>
                            <td className="border-l-2 border-accent/40 px-1 text-right tabular-nums" title={tot.total?.provisional ? 'Уақытша: бір бөлігі (мысалы ТЖБ) әлі жоқ' : undefined}>{tot.total ? <><b>{Math.round(tot.total.pct)}%</b> · «{tot.total.grade}»{tot.total.provisional && <span className="text-text-muted">*</span>}</> : '—'}</td></>}
                          <td className="px-1 text-center">{t > 0 ? <ArrowUpRight size={16} className="inline text-success" aria-label="өсуде" /> : t < 0 ? <ArrowDownRight size={16} className="inline text-danger" aria-label="төмендеуде" /> : <Minus size={14} className="inline text-text-muted" aria-label="тұрақты" />}</td>
                        </tr>
                      );
                    })}
                    <tr className="border-t border-border text-xs text-text-secondary">
                      <td className="sticky left-0 bg-surface py-1.5 font-semibold">Сынып орташасы</td>
                      {colAvg.map((a, j) => <td key={j} className="text-center font-bold">{a}%</td>)}
                      {shownEx.map(e => { const ps = students.map(([id]) => e.res.get(id)).filter((x): x is { points: number; max: number } => !!x && x.max > 0).map(x => pctOf(x.points, x.max));
                        return <td key={e.id} className="border-l-2 border-accent/40 text-center font-bold">{ps.length ? `${avgOf(ps)}%` : '—'}</td>; })}<td />
                      {multi && (() => { const ts = students.map(([id]) => totalOf(id)), m = (xs: (number | null)[]) => { const v = xs.filter((x): x is number => x !== null); return v.length ? avgOf(v) : null; };
                        const all = m(ts.map(x => x.total?.pct ?? null));
                        return <><td className="text-right font-bold">{fmt(m(ts.map(x => x.bzb)))}</td><td className="text-right font-bold">{fmt(m(ts.map(x => x.tzb)))}</td><td className="border-l-2 border-accent/40 text-right font-bold">{all === null ? '—' : `${all}% · «${gradeOfPct(all)}»`}</td></>; })()}<td />
                    </tr>
                  </tbody>
                </table>
              </div>
              {multi && <p className="text-[11px] text-text-muted">«Қорытынды» = сабақтардағы орташа пайыз 25% + БЖБ 25% + ТЖБ 50% (сабақ орташасы ҚБ орнына алынады). 0–39% «2», 40–64% «3», 65–84% «4», 85%+ «5». * — уақытша: ТЖБ немесе БЖБ әлі жоқ.</p>}
              <p className="text-[11px] text-text-muted">Сабақ атауын бассаңыз — бағалау терезесі (балл, персентиль, журналға жіберу); ұяшықты бассаңыз — оқушының жауаптары. БЖБ / ТЖБ бағандары «Орташа»-ға кірмейді: олар — ұпай / ең көп ұпай.</p>
            </div>

            <div className="space-y-4">
              <div className={`rounded-xl border p-4 ${attention.length ? 'border-danger/40 bg-danger-soft' : 'border-border bg-surface'}`}>
                <h3 className={`flex items-center gap-2 font-bold ${attention.length ? 'text-danger' : ''}`}><AlertTriangle size={16} aria-hidden="true" />Назар керек</h3>
                {attention.length ? (
                  <ul className="mt-2 space-y-2 text-sm">{attention.map(a => <li key={a.id} className="rounded-lg bg-surface p-2"><b>{a.name}</b><br /><span className="text-xs text-text-secondary">{a.why}</span></li>)}</ul>
                ) : <p className="mt-1 text-sm text-text-secondary">Барлығы қалыпты.</p>}
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <h3 className="flex items-center gap-2 font-bold"><TrendingUp size={16} aria-hidden="true" />Сынып динамикасы</h3>
                <Spark vals={colAvg} labels={cols.map(c => titleOf(c.lesson_id).split(' ')[0])} />
                {colAvg.length > 1 && <p className="text-xs text-text-secondary">Бірінші сабақ {colAvg[0]}% → соңғы {colAvg[colAvg.length - 1]}%</p>}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <h3 className="font-bold">Ең қиын тапсырмалар <span className="text-xs font-normal text-text-muted">— толық дұрыс орындағандар үлесі бойынша</span></h3>
            {hard.length ? (
              <div className="mt-3 grid gap-2 md:grid-cols-3">
                {hard.map(s => (
                  <div key={s.task_id} className="rounded-lg border border-border p-3">
                    <div className="flex items-start justify-between gap-2 text-sm font-semibold"><span className="line-clamp-2">{titleOf(s.lesson_id).split(' ')[0]} · {s.prompt || 'Тапсырма'}</span><span className={s.rate < 50 ? 'text-danger' : 'text-warning'}>{s.rate}%</span></div>
                    <div className="mt-1 h-1.5 rounded bg-surface-2"><div className={`h-1.5 rounded ${s.rate < 50 ? 'bg-danger' : 'bg-warning'}`} style={{ width: `${s.rate}%` }} /></div>
                    <p className="mt-2 text-xs text-text-secondary">{s.correct} / {s.subs} оқушы толық дұрыс</p>
                    {wrongText(s) && <p className="text-xs text-text-secondary">{wrongText(s)}</p>}
                  </div>
                ))}
              </div>
            ) : <p className="mt-1 text-sm text-text-muted">Тапсырма жауаптары әлі жоқ.</p>}
          </div>
        </>)}

      {grade && <GradeDialog me={me} courseId={courseId} col={grade} classId={cur} title={titleOf(grade.lesson_id)} rows={mine.filter(r => `${r.session_id}:${r.lesson_id}` === grade.key)}
        onClose={() => setGrade(null)} onDeleted={() => { setGrade(null); setTick(n => n + 1); onChanged?.(); }} />}
      {paper && <ExamPaperDialog lessonId={paper.lessonId} studentId={paper.student} name={paper.name} title={titleOf(paper.lessonId)} onClose={() => setPaper(null)} />}
      {peek && <Answers col={peek.col} student={peek.student} name={peek.name} title={titleOf(peek.col.lesson_id)} onClose={() => setPeek(null)} />}
    </section>
  );
}

const Kpi = ({ icon, label, value, sub, tone = '' }: { icon: React.ReactNode; label: string; value: string; sub: React.ReactNode; tone?: string }) => (
  <div className="rounded-xl border border-border bg-surface p-4">
    <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">{icon}{label}</div>
    <p className={`mt-1 text-3xl font-black ${tone}`}>{value}</p>
    <p className="text-[11px] text-text-muted">{sub}</p>
  </div>
);

function Spark({ vals, labels }: { vals: number[]; labels: string[] }) {
  if (vals.length < 2) return <p className="mt-2 text-sm text-text-muted">Динамика екі сабақтан кейін көрінеді.</p>;
  const W = 280, H = 80, lo = Math.max(0, Math.min(...vals) - 10), hi = Math.min(100, Math.max(...vals) + 10);
  const x = (j: number) => 12 + (j * (W - 24)) / (vals.length - 1), y = (v: number) => H - 16 - ((v - lo) / Math.max(1, hi - lo)) * (H - 28);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={`Сынып орташасы: ${vals.join(', ')}`}>
      <polyline fill="none" stroke="var(--color-accent)" strokeWidth="2.5" points={vals.map((v, j) => `${x(j)},${y(v)}`).join(' ')} />
      {vals.map((v, j) => <g key={j}><circle cx={x(j)} cy={y(v)} r="3.5" fill="var(--color-accent)"><title>{labels[j]}: {v}%</title></circle><text x={x(j)} y={H - 2} fontSize="9" textAnchor="middle" fill="currentColor" opacity=".6">{labels[j]}</text></g>)}
    </svg>
  );
}

/** One lesson across classes: the class average of each lesson, side by side. */
function Compare({ rows, classes, titleOf }: { rows: Row[]; classes: [string, string][]; titleOf: (id: string) => string }) {
  const lessons = [...new Set(rows.map(r => r.lesson_id))].sort((a, b) => byName(titleOf(a), titleOf(b)));
  const avg = (lid: string, cid: string) => { const xs = rows.filter(r => r.lesson_id === lid && (r.class_id || '-') === cid && r.max_points > 0).map(r => pctOf(r.points, r.max_points)); return xs.length ? avgOf(xs) : null; };
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface p-4">
      <table className="w-full text-sm">
        <thead><tr className="text-xs text-text-secondary"><th className="py-1 text-left font-semibold">Сабақ</th>{classes.map(([k, n]) => <th key={k} className="px-2 text-left font-semibold">{n}</th>)}</tr></thead>
        <tbody className="divide-y divide-border/60">
          {lessons.map(l => (
            <tr key={l}>
              <td className="py-2 pr-3 font-medium">{titleOf(l)}</td>
              {classes.map(([k]) => { const a = avg(l, k); return (
                <td key={k} className="min-w-[8rem] px-2">{a === null ? <span className="text-xs text-text-muted">өтілмеген</span> : (
                  <div className="flex items-center gap-2"><div className="h-2 flex-1 rounded bg-surface-2"><div className="h-2 rounded" style={{ width: `${a}%`, background: heat(a) }} /></div><b className="w-10 text-right tabular-nums">{a}%</b></div>
                )}</td>
              ); })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Overlay = ({ label, onClose, children, wide = false }: { label: string; onClose: () => void; children: React.ReactNode; wide?: boolean | 'xl' }) => {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()} className={`max-h-[90vh] w-full ${wide === 'xl' ? 'max-w-5xl' : wide ? 'max-w-3xl' : 'max-w-lg'} overflow-auto rounded-2xl bg-surface p-5 text-text shadow-pop`}>
        <div className="mb-3 flex items-start gap-2"><h3 className="flex-1 text-lg font-black">{label}</h3>
          <button type="button" onClick={onClose} aria-label="Жабу" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-surface-2 cursor-pointer"><X size={18} aria-hidden="true" /></button></div>
        {children}
      </div>
    </div>
  );
};

/** End-of-lesson grading: points → percent → percentile → a 1-10 formative mark by the chosen method; marks can be edited, then go to the journal as one ҚБ column. */
export function GradeDialog({ me, courseId, col, classId, title, rows, onClose, onDeleted }: {
  me: Me; courseId: string; col: Col; classId: string; title: string; rows: Row[]; onClose: () => void; onDeleted: () => void;
}) {
  const key = 'cf_grading_' + courseId;
  const [m, setM] = useState<Method>(() => { try { return (localStorage.getItem(key) as Method) || 'scale'; } catch { return 'scale'; } });
  const [edit, setEdit] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(''), [msg, setMsg] = useState('');
  const list = [...rows].sort((a, b) => byName(a.full_name, b.full_name));
  const pc = list.map(r => pctOf(r.points, r.max_points)), pr = percentiles(list.map(r => r.points));
  const auto = list.map((_, i) => markOf(m, pc[i], pr[i]));
  const final = list.map((r, i) => { const e = edit[r.student_id]; return e === undefined ? auto[i] : e === '' ? null : Math.min(10, Math.max(1, Math.round(+e))) || null; });
  const dist = Array.from({ length: 10 }, (_, k) => final.filter(x => x === 10 - k).length);
  const choose = (k: Method) => { setM(k); setEdit({}); try { localStorage.setItem(key, k); } catch { /* not remembered */ } };
  const info = useLessonInfo(col);
  const [sortBy, setSortBy] = useState<'name' | 'points' | 'attention'>('name');
  const [open, setOpen] = useState<string | null>(null);
  const flags = (id: string) => { const p = info?.parts.get(id); return (p?.att === 'late' ? 1 : 0) + (p?.away_count ? 1 : 0) + (info?.qs.get(id)?.length ? 1 : 0) + (p ? 0 : 2); };
  const order = list.map((r, i) => i).sort((a, b) => sortBy === 'points' ? list[b].points - list[a].points || byName(list[a].full_name, list[b].full_name)
    : sortBy === 'attention' ? flags(list[b].student_id) - flags(list[a].student_id) || list[a].points - list[b].points : 0);
  const nextInput = (i: number) => { const k = order.indexOf(i); const el = document.querySelector<HTMLInputElement>(`[data-mark="${order[k + 1]}"]`); el?.focus(); el?.select(); };

  const send = async () => {
    if (classId === '-') { setMsg('Сабақ сыныпқа байланбаған — журналға жіберу мүмкін емес.'); return; }
    setBusy('send'); setMsg('');
    try {
      const d = new Date(col.started_at), held_on = d.toISOString().slice(0, 10), t = `ҚБ: ${title}`.slice(0, 60);
      const ex = await sb.from('cf_assessments').select('id').eq('class_id', classId).eq('held_on', held_on).eq('title', t).maybeSingle();
      const id = ex.data?.id || (await addCol(me, { class_id: classId, school_year: schoolYear(d), quarter: quarterOf(d), kind: 'kb', title: t, held_on, max_points: 10 })).id;
      for (const [i, r] of list.entries()) await setMark(me, id, r.student_id, final[i]);
      setMsg(`Журналға жіберілді: «${t}», ${final.filter(x => x !== null).length} балл.`);
    } catch (e) { setMsg((e as Error).message); } finally { setBusy(''); }
  };
  const del = async () => {
    if (!window.confirm(`«${title}» (${day(col.started_at)}) сабағын өшіресіз бе?\nОсы сабақтағы барлық тапсырма, жауап және ұпай біржола жойылады.`)) return;
    setBusy('del');
    const { error } = await sb.rpc('cf_delete_session', { p_session: col.session_id });
    setBusy('');
    if (error) setMsg(error.message); else onDeleted();
  };

  return (
    <Overlay label={`Бағалау: ${title} · ${day(col.started_at)}`} onClose={onClose} wide="xl">
      <div className="grid gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Бағалау әдісі">
        {METHODS.map(x => (
          <button key={x.k} type="button" role="radio" aria-checked={m === x.k} onClick={() => choose(x.k)}
            className={`rounded-xl border p-2.5 text-left cursor-pointer ${m === x.k ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
            <b className="text-sm">{x.name}</b><span className="block text-[11px] leading-tight text-text-secondary">{x.hint}</span>
          </button>
        ))}
      </div>
      {m !== 'points' && (
        <div className="mt-3 flex items-end gap-1" aria-label="Балл бөлінісі">
          {dist.map((n, k) => <div key={k} className="flex flex-1 flex-col items-center gap-0.5 text-[10px] text-text-muted"><span>{n || ''}</span><div className="w-full rounded-t bg-accent" style={{ height: `${4 + n * 10}px`, opacity: n ? 1 : 0.15 }} /><span className="font-bold text-text-secondary">{10 - k}</span></div>)}
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-text-secondary">Сұрыптау:</span>
        {([['name', 'Аты-жөні'], ['points', 'Ұпайы'], ['attention', 'Назар керек']] as const).map(([k, n]) => (
          <button key={k} type="button" aria-pressed={sortBy === k} onClick={() => setSortBy(k)} className={`min-h-[32px] rounded-full border px-3 font-semibold cursor-pointer ${sortBy === k ? 'border-accent bg-accent-soft text-accent' : 'border-border hover:bg-surface-2'}`}>{n}</button>))}
        <span className="ml-auto flex flex-wrap items-center gap-3 text-text-muted">
          <span className="inline-flex items-center gap-1"><i style={{ width: 12, height: 12 }} className="inline-block rounded-sm bg-success" />дұрыс</span>
          <span className="inline-flex items-center gap-1"><i style={{ width: 12, height: 12 }} className="inline-block rounded-sm bg-amber-400" />жартылай</span>
          <span className="inline-flex items-center gap-1"><i style={{ width: 12, height: 12 }} className="inline-block rounded-sm bg-danger" />қате</span>
          <span className="inline-flex items-center gap-1"><i style={{ width: 12, height: 12 }} className="inline-block rounded-sm border border-border bg-surface-2" />жауап жоқ</span>
        </span>
      </div>
      <div className="mt-2 overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-border text-xs text-text-secondary">
          <th className="py-1.5 text-left font-semibold">Оқушы</th><th className="px-2 text-left font-semibold">Тапсырмалар</th><th className="px-2 text-left font-semibold">Қатысуы</th>
          <th className="text-right font-semibold">Ұпай</th><th className="text-right font-semibold">%</th><th className="text-right font-semibold" title="Персентиль: сыныптың неше пайызынан жоғары">PR</th><th className="text-right font-semibold">Балл</th></tr></thead>
        <tbody className="divide-y divide-border/60">
          {order.map(i => { const r = list[i], p = info?.parts.get(r.student_id), q = info?.qs.get(r.student_id) || [], cells = info?.units.map(u => info.cell(u, r.student_id)) || [], isOpen = open === r.student_id; return (
            <React.Fragment key={r.student_id}>
            <tr className={isOpen ? 'bg-surface-2/60' : ''}>
              <td className="py-1.5 pr-2">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : r.student_id)} className="inline-flex min-h-[36px] items-center gap-1 text-left font-medium hover:text-accent cursor-pointer">
                  <ChevronDown size={14} aria-hidden="true" className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />{r.full_name}</button>
              </td>
              <td className="px-2"><div className="flex flex-wrap gap-0.5" aria-label="Тапсырмалар">{cells.map((c, k) => (
                <i key={k} title={`${k + 1}. ${info!.units[k].prompt} — ${c.label}`} style={{ width: 12, height: 16 }} className={`inline-block rounded-sm ${c.tone}`} />))}</div></td>
              <td className="px-2 whitespace-nowrap text-xs">
                {!info ? '…' : !p ? <span className="font-semibold text-danger">кірмеген</span> : (
                  <span className="inline-flex items-center gap-2">
                    {p.att === 'late' && <span title="Кешікті" className="inline-flex items-center gap-0.5 text-danger"><Clock size={14} aria-hidden="true" />кешікті</span>}
                    {!!p.away_count && <span title={`Беттен ${p.away_count} рет шықты, ${p.away_seconds || 0} сек`} className="inline-flex items-center gap-0.5 text-amber-700"><DoorOpen size={14} aria-hidden="true" />{p.away_count}</span>}
                    {q.length > 0 && <span title={`${q.length} сұрақ қойды`} className="inline-flex items-center gap-0.5 text-accent"><HelpCircle size={14} aria-hidden="true" />{q.length}</span>}
                    {p.att !== 'late' && !p.away_count && !q.length && <span className="text-success">✓</span>}
                  </span>)}
              </td>
              <td className="text-right tabular-nums">{r.points} / {r.max_points}</td>
              <td className="text-right tabular-nums">{Math.round(pc[i])}</td>
              <td className="text-right tabular-nums text-text-secondary">{Math.round(pr[i])}</td>
              <td className="text-right">
                {m === 'points' ? <span className="text-text-muted">—</span> : (
                  <input type="number" min={1} max={10} inputMode="numeric" data-mark={i} aria-label={`${r.full_name}: балл`} value={edit[r.student_id] ?? String(auto[i] ?? '')}
                    onChange={e => setEdit(x => ({ ...x, [r.student_id]: e.target.value }))} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); nextInput(i); } }}
                    className={`h-9 w-16 rounded-lg border px-2 text-right font-bold ${edit[r.student_id] !== undefined ? 'border-accent' : 'border-border-input'} bg-surface`} />
                )}
              </td>
            </tr>
            {isOpen && info && (
              <tr className="bg-surface-2/60"><td colSpan={7} className="px-2 pb-3">
                <div className="grid gap-3 md:grid-cols-[1fr_16rem]">
                  <ul className="space-y-1">{info.units.map((u, k) => { const c = cells[k]; return (
                    <li key={k} className="flex gap-2 rounded-lg bg-surface px-2 py-1.5 text-xs">
                      <i style={{ width: 12, height: 12 }} className={`mt-0.5 inline-block shrink-0 rounded-sm ${c.tone}`} />
                      <span className="min-w-0 flex-1"><b className="font-semibold">{k + 1}. {u.prompt}</b>{c.answer && <span className="block break-words font-mono text-text-secondary">{c.answer}</span>}</span>
                      <span className="shrink-0 tabular-nums">{c.points ?? 0} / {u.points}{c.retry && <span className="ml-1 text-amber-700" title="Қайта жіберген">↻</span>}</span>
                    </li>); })}</ul>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg bg-surface p-2">
                      <b>Қатысуы</b>
                      {!p ? <p className="text-danger">Сабаққа кірмеген</p> : <>
                        <p>Кірді: {p.joined_at ? new Date(p.joined_at).toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit', hour12: false }) : '—'}{p.att === 'late' && <b className="text-danger"> · кешікті</b>}</p>
                        <p>Беттен шықты: {p.away_count ? `${p.away_count} рет, ${p.away_seconds || 0} сек` : 'жоқ'}</p></>}
                    </div>
                    <div className="rounded-lg bg-surface p-2">
                      <b>Сұрақтары ({q.length})</b>
                      {q.length ? <ul className="mt-1 space-y-1">{q.map(x => <li key={x.id}><span className="text-text-muted">{x.slide_index + 1}-слайд:</span> {x.body}{x.resolved && <span className="text-success"> ✓</span>}</li>)}</ul> : <p className="text-text-muted">Сұрақ қоймаған</p>}
                    </div>
                  </div>
                </div>
              </td></tr>)}
            </React.Fragment>); })}
        </tbody>
      </table>
      </div>
      <p className="mt-2 text-xs text-text-muted">Аты-жөнін бассаңыз, жауаптары мен сұрақтары ашылады. Балл өрісінде Enter — келесі оқушы.</p>
      {msg && <p role="status" className="mt-3 text-sm text-text-secondary">{msg}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={del} disabled={!!busy} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-semibold text-danger hover:bg-danger-soft cursor-pointer disabled:opacity-50"><Trash2 size={16} aria-hidden="true" />Сабақты өшіру</button>
        <button type="button" onClick={send} disabled={!!busy || m === 'points' || !list.length} className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent cursor-pointer disabled:opacity-50"><ClipboardCheck size={16} aria-hidden="true" />{busy === 'send' ? 'Жіберілуде…' : 'Журналға жіберу (ҚБ)'}</button>
      </div>
    </Overlay>
  );
}

type Unit = { prompt: string; points: number; ids: string[]; kind: string; options: string[] | null };
type Sub = { task_id: string; student_id: string; answer: string; meta: any; is_correct: boolean | null; points: number | null };
/** Everything about a lesson of a session for grading: its tasks (one unit per slide and level, however often sent), every answer, attendance, questions. */
function useLessonInfo(col: Col) {
  const [v, setV] = useState<null | {
    units: Unit[]; parts: Map<string, { att: string | null; joined_at: string | null; away_count: number | null; away_seconds: number | null }>;
    qs: Map<string, { id: string; slide_index: number; body: string; resolved: boolean }[]>;
    cell: (u: Unit, student: string) => { tone: string; label: string; answer: string; points: number | null; retry: boolean };
  }>(null);
  useEffect(() => { void (async () => {
    const t = await sb.from('cf_tasks').select('id,prompt,kind,options,points,slide_index,level').eq('session_id', col.session_id).eq('lesson_id', col.lesson_id).order('slide_index').order('level');
    const tasks = (t.data || []) as any[];
    const units: Unit[] = [], byKey = new Map<string, Unit>();
    for (const x of tasks) { const k = `${x.slide_index}:${x.level ?? ''}`; let u = byKey.get(k);
      if (!u) { u = { prompt: (x.level ? `L${x.level} · ` : '') + (x.prompt || 'Тапсырма'), points: x.points || 0, ids: [], kind: x.kind, options: x.options }; byKey.set(k, u); units.push(u); }
      u.ids.push(x.id); u.points = Math.max(u.points, x.points || 0); }
    const ids = tasks.map(x => x.id);
    const [s, pa, q] = await Promise.all([
      ids.length ? sb.from('cf_submissions').select('task_id,student_id,answer,meta,is_correct,points').in('task_id', ids) : Promise.resolve({ data: [] }),
      sb.from('cf_participants').select('student_id,att,joined_at,away_count,away_seconds').eq('session_id', col.session_id),
      sb.from('cf_questions').select('id,student_id,slide_index,body,resolved').eq('session_id', col.session_id).order('created_at'),
    ]);
    const subs = (s.data || []) as Sub[];
    const parts = new Map(((pa.data || []) as any[]).map(x => [x.student_id, x]));
    const qs = new Map<string, any[]>(); for (const x of (q.data || []) as any[]) qs.set(x.student_id, [...(qs.get(x.student_id) || []), x]);
    const cell = (u: Unit, st: string) => {
      const mine = subs.filter(b => b.student_id === st && u.ids.includes(b.task_id));
      if (!mine.length) return { tone: 'border border-border bg-surface-2', label: 'жауап жоқ', answer: '', points: null, retry: false };
      const b = mine.reduce((a, c) => ((c.points ?? 0) > (a.points ?? 0) ? c : a));
      const full = b.is_correct === true || (b.points ?? 0) >= u.points && u.points > 0, some = (b.points ?? 0) > 0;
      const answer = b.meta?.sql || (u.kind === 'quiz' && u.options ? u.options[+b.answer] ?? b.answer : u.kind === 'sheet' ? 'кесте' : b.answer);
      return { tone: full ? 'bg-success' : some ? 'bg-amber-400' : b.is_correct === null ? 'bg-text-muted' : 'bg-danger', label: full ? 'дұрыс' : some ? 'жартылай' : b.is_correct === null ? 'тексерілмеген' : 'қате',
        answer, points: b.points, retry: mine.length > 1 || !!b.meta?.retry };
    };
    setV({ units, parts, qs, cell });
  })(); }, [col.key]);
  return v;
}

/** One student's answers in one lesson of a session. */
function Answers({ col, student, name, title, onClose }: { col: Col; student: string; name: string; title: string; onClose: () => void }) {
  const [list, setList] = useState<{ id: string; prompt: string; kind: string; options: string[] | null; answer: string; meta: any; is_correct: boolean | null; points: number | null; max: number }[] | null>(null);
  const [part, setPart] = useState<{ att: string | null; joined_at: string | null; away_count: number | null; away_seconds: number | null } | null | undefined>(undefined);
  const [qs, setQs] = useState<{ id: string; slide_index: number; body: string; resolved: boolean }[]>([]);
  useEffect(() => { void (async () => {
    const [pa, q] = await Promise.all([
      sb.from('cf_participants').select('att,joined_at,away_count,away_seconds').eq('session_id', col.session_id).eq('student_id', student).maybeSingle(),
      sb.from('cf_questions').select('id,slide_index,body,resolved').eq('session_id', col.session_id).eq('student_id', student).order('created_at'),
    ]);
    setPart(pa.data ?? null); setQs((q.data || []) as any);
  })(); }, [col.key, student]);
  useEffect(() => { void (async () => {
    const t = await sb.from('cf_tasks').select('id,prompt,kind,options,points,slide_index').eq('session_id', col.session_id).eq('lesson_id', col.lesson_id).order('slide_index');
    const ids = (t.data || []).map((x: any) => x.id);
    const s = ids.length ? await sb.from('cf_submissions').select('task_id,answer,meta,is_correct,points').eq('student_id', student).in('task_id', ids) : { data: [] };
    const by = new Map((s.data || []).map((x: any) => [x.task_id, x]));
    setList((t.data || []).map((x: any) => { const b: any = by.get(x.id); return { id: x.id, prompt: x.prompt || 'Тапсырма', kind: x.kind, options: x.options, answer: b?.answer ?? '', meta: b?.meta, is_correct: b ? b.is_correct : null, points: b ? b.points : null, max: x.points }; }));
  })(); }, [col.key, student]);
  const shown = (a: { kind: string; options: string[] | null; answer: string; meta: any }) =>
    a.meta?.sql || (a.kind === 'quiz' && a.options ? a.options[+a.answer] ?? a.answer : a.kind === 'sheet' ? 'кесте' : a.answer);
  return (
    <Overlay label={`${name} · ${title}`} onClose={onClose}>
      {part !== undefined && (
        <section aria-label="Қатысуы" className="mb-3 rounded-lg border border-border p-2.5 text-sm">
          <h3 className="mb-1 font-bold">Қатысуы</h3>
          {!part ? <p className="text-danger">Сабаққа кірмеген</p> : (
            <ul className="space-y-0.5 text-text-secondary">
              <li>Кірген уақыты: <b className="text-text">{part.joined_at ? new Date(part.joined_at).toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit', hour12: false }) : '—'}</b>{part.att === 'late' && <b className="ml-1 text-danger">· кешікті</b>}</li>
              <li>Беттен шыққаны: <b className={part.away_count ? 'text-danger' : 'text-text'}>{part.away_count ? `${part.away_count} рет, барлығы ${Math.round((part.away_seconds || 0) / 60) ? `${Math.round((part.away_seconds || 0) / 60)} мин` : `${part.away_seconds || 0} сек`}` : 'шықпаған'}</b></li>
            </ul>)}
        </section>)}
      {qs.length > 0 && (
        <section aria-label="Қойған сұрақтары" className="mb-3 rounded-lg border border-border p-2.5 text-sm">
          <h3 className="mb-1 font-bold">Қойған сұрақтары ({qs.length})</h3>
          <ul className="space-y-1">{qs.map(q => (
            <li key={q.id} className="flex gap-2"><span className="shrink-0 tabular-nums text-text-muted">{q.slide_index + 1}-слайд</span><span className="min-w-0 flex-1 break-words">{q.body}</span>{q.resolved && <span className="shrink-0 text-success">✓ жауап берілді</span>}</li>))}</ul>
        </section>)}
      {!list ? <p className="text-sm text-text-muted">Жүктелуде…</p> : !list.length ? <p className="text-sm text-text-muted">Бұл сабақта тапсырма болмаған.</p> : (
        <ul className="space-y-2">{list.map(a => (
          <li key={a.id} className={`rounded-lg border p-2.5 text-sm ${a.is_correct === null ? 'border-border' : a.is_correct ? 'border-success/40 bg-success-soft' : 'border-danger/40 bg-danger-soft'}`}>
            <div className="flex gap-2"><span className="flex-1 font-semibold">{a.prompt}</span><span className="tabular-nums text-text-secondary">{a.points ?? 0} / {a.max}</span></div>
            <p className="mt-1 break-words font-mono text-xs text-text-secondary">{a.is_correct === null ? 'жауап бермеді' : shown(a)}</p>
          </li>
        ))}</ul>
      )}
    </Overlay>
  );
}
