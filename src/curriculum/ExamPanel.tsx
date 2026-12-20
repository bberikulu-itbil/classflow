import { useEffect, useState } from 'react';
import { Eye, EyeOff, FlaskConical, Lock, Play, Search, Shuffle, X } from 'lucide-react';
import { ScratchView, type Sheet } from './Scratch';
import { sb } from '../config';
import { Button } from '../ui';
import { loadClasses } from '../journal/store';
import { byName } from '../views/session';
import { LiveView, ResultsView, StudentView, type Data, type Lk } from './ExamMonitor';

// The teacher's side of an exam (071, 107): open it for a class or chosen students, watch it live, see the results and each student's time line.
export type Exam = { id: string; class_id: string | null; opens_at: string; closes_at: string | null; hide_score?: boolean; shuffle?: boolean; student_ids?: string[] | null; lock_after?: number | null; lock_secs?: number | null; block_paste?: boolean; per_student_mins?: number | null };
type Det = { i: number; ok: boolean; pts: number; max: number; v?: string; parts?: number[] };
export type Res = { exam_id: string; student_id: string; points: number; max_points: number; submitted_at: string; answers?: Record<string, string>; detail?: Det[]; profiles?: { full_name: string } | null };
export type Focus = { exam_id: string; student_id: string; kind: string; ms: number | null; at: string; item?: string | null };
import { parseAnswer, type PartView } from '../exam/parts';
import { cellsOf } from '../sheet/engine';

/** One task of one student's paper: their variant's question, their answer, the right answer. Built from the lesson's slides (the teacher may read the keys). */
export function paper(slides: any[], r: Res) {
  return (r.detail || []).map(d => {
    const s = slides[d.i] || {}, vi = d.v ? d.v.charCodeAt(0) - 65 : -1, a = r.answers?.[String(d.i)] ?? '';
    if (s.qvariants) {
      const q = vi >= 0 ? s.qvariants[vi] : null, opt = (k: string) => (k === '' ? '' : `${String.fromCharCode(65 + +k)}. ${q?.options?.[+k] ?? ''}`);
      return { d, title: s.title, prompt: q?.prompt ?? '', mine: opt(a), right: q ? opt(String(q.answer)) : '?' };
    }
    const x = vi >= 0 ? s.xvariants?.[vi] : null, t = vi >= 0 ? s.xtext?.[vi] : null;
    if (s.templateId === 'parts' && t) { // each part: the student's work, what it gave, the key
      const ans = parseAnswer(a), w = ans?.w || { p: [] };
      const parts = (t.parts || []).map((p: PartView, k: number) => {
        const work = p.kind === 'choice' ? (w.p[k] !== undefined && w.p[k] !== '' ? `${String.fromCharCode(65 + +w.p[k])}. ${p.options?.[+w.p[k]] ?? ''}` : '')
          : p.kind === 'check' && t.ws === 'sheet' ? cellsOf(p.cell || '').map(id => `${id}: ${w.cells?.[id] ?? ''}`).join('  ')
          : p.kind === 'check' && t.ws === 'py' ? '' : w.p[k] ?? '';
        const key = x?.parts?.[k]?.accept?.[0] ?? '';
        return { text: p.text, work, got: ans?.a?.[k] ?? '', key: p.kind === 'choice' ? `${String.fromCharCode(65 + +key)}. ${p.options?.[+key] ?? ''}` : key, pts: d.parts?.[k] ?? 0, max: x?.parts?.[k]?.pts ?? p.points, check: p.kind === 'check' };
      });
      return { d, title: s.title, prompt: t.prompt ?? '', mine: '', right: '', parts, code: t.ws === 'py' ? w.code || '' : '' };
    }
    return { d, title: s.title, prompt: t?.prompt ?? '', mine: a, right: x?.accept?.[0] ?? '?' };
  });
}
const when = (iso: string) => new Date(iso).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const live = (e: Exam) => !e.closes_at || new Date(e.closes_at) > new Date();

export type Sc = { exam_id: string; student_id: string; sheet: number; strokes: Sheet };
/** One student's paper: each task with the answer and the right one, then the scratch sheets. */
function Paper({ slides, r, scratch }: { slides: any[]; r: Res; scratch: Sc[] }) {
  return <>
    <ol className="space-y-1.5 rounded-xl bg-surface-2 p-3">{paper(slides, r).map(p => (
      <li key={p.d.i} className={`rounded-lg border-l-4 bg-surface p-2 ${p.d.ok ? 'border-success' : p.d.pts > 0 ? 'border-warning' : 'border-danger'}`}>
        <div className="flex flex-wrap items-baseline gap-2"><b>{p.title}</b>{p.d.v && <span className="rounded bg-accent-soft px-1.5 text-xs font-bold text-on-accent-soft">нұсқа {p.d.v}</span>}<span className="ml-auto font-bold tabular-nums">{p.d.pts} / {p.d.max}</span></div>
        {p.prompt && <p className="text-xs text-text-secondary">{p.prompt}</p>}
        {'parts' in p && p.parts ? <>
          {p.code && <pre className="mt-1 max-h-60 overflow-auto rounded bg-surface-2 p-2 font-mono text-xs">{p.code}</pre>}
          <ol className="mt-1 space-y-1 text-sm">{p.parts.map((q: any, k: number) => (
            <li key={k} className={q.pts >= q.max ? 'text-success' : 'text-danger'}><b>{String.fromCharCode(97 + k)})</b> <span className="text-text">{q.text}</span> <b className="tabular-nums">{q.pts}/{q.max}</b>
              {q.work && <div className="font-mono text-xs text-text">{q.work}</div>}
              {q.check ? (q.pts < q.max && <div className="font-mono text-xs text-text-secondary">нәтижесі: {q.got || '—'} · керек: {q.key}</div>)
                : (q.pts < q.max && <div className="text-xs text-text-secondary">дұрысы: {q.key}</div>)}</li>))}</ol>
        </> : <p className="mt-0.5 font-mono text-sm">Жауабы: <b className={p.d.ok ? 'text-success' : 'text-danger'}>{p.mine || '— жоқ'}</b>{!p.d.ok && <> · дұрысы: <b>{p.right}</b></>}</p>}
      </li>))}</ol>
    {(() => { const sh = scratch.filter(x => x.strokes?.length); return sh.length ? <div className="mt-2">
      <p className="mb-1 text-xs font-bold text-text-secondary">Шимай қағаз: {sh.length} парақ</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{sh.map(x => <ScratchView key={x.sheet} sheet={x.strokes} className="w-full" />)}</div></div> : null; })()}
  </>;
}

/** The paper of one student in one БЖБ (its latest attempt), opened from the module analytics. */
export function ExamPaperDialog({ lessonId, studentId, name, title, onClose }: { lessonId: string; studentId: string; name: string; title: string; onClose: () => void }) {
  const [d, setD] = useState<{ slides: any[]; r: Res | null; scratch: Sc[] } | null>(null);
  useEffect(() => { void (async () => {
    const [l, r] = await Promise.all([sb.from('cf_lessons').select('slides').eq('id', lessonId).maybeSingle(),
      sb.from('cf_exam_results').select('exam_id,student_id,points,max_points,submitted_at,answers,detail').eq('lesson_id', lessonId).eq('student_id', studentId).order('submitted_at', { ascending: false }).limit(1)]);
    const res = ((r.data || []) as Res[])[0] || null;
    const sc = res ? (await sb.from('cf_exam_scratch').select('exam_id,student_id,sheet,strokes').eq('exam_id', res.exam_id).eq('student_id', studentId).order('sheet')).data || [] : [];
    setD({ slides: (l.data as any)?.slides || [], r: res, scratch: sc as Sc[] });
  })(); }, [lessonId, studentId]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`${name}: ${title}`} onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-surface p-5 text-text shadow-pop">
        <div className="mb-3 flex items-start gap-2">
          <div className="flex-1"><h3 className="text-lg font-black">{name}</h3><p className="text-sm text-text-secondary">{title}{d?.r ? ` · ${d.r.points} / ${d.r.max_points} · ${when(d.r.submitted_at)}` : ''}</p></div>
          <button type="button" onClick={onClose} aria-label="Жабу" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-surface-2 cursor-pointer"><X size={18} aria-hidden="true" /></button>
        </div>
        {!d ? <p className="text-sm text-text-muted">Жүктелуде…</p> : !d.r ? <p className="text-sm text-text-muted">Нәтиже табылмады.</p> : <Paper slides={d.slides} r={d.r} scratch={d.scratch} />}
      </div>
    </div>
  );
}

type View = { k: 'open' } | { k: 'live'; exam: string } | { k: 'results' } | { k: 'student'; exam: string; sid: string; from: View };
type Stu = { id: string; full_name: string };

export function ExamDialog({ lessonId, title, onClose }: { lessonId: string; title: string; onClose: () => void }) {
  const [classes, setClasses] = useState<{ id: string; name: string }[]>([]);
  const [cls, setCls] = useState(''), [mins, setMins] = useState(45), [hide, setHide] = useState(false), [mix, setMix] = useState(false);
  // who: the whole class, or chosen students of it (107)
  const [one, setOne] = useState(false), [pick, setPick] = useState<Set<string>>(new Set()), [kids, setKids] = useState<Stu[]>([]), [q, setQ] = useState('');
  const [lockOn, setLockOn] = useState(true), [lockN, setLockN] = useState(3), [lockS, setLockS] = useState(30), [noPaste, setNoPaste] = useState(false);
  const [own, setOwn] = useState(false); // timer mode (108): each student from their own start, or everyone from the opening
  const [d, setD] = useState<Data>({ exams: [], res: [], focus: [], locks: [], scratch: [], names: {}, roster: {}, slides: [] });
  const [view, setView] = useState<View>({ k: 'open' });
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const name = (id: string | null) => (id ? classes.find(c => c.id === id)?.name || 'сынып' : 'Барлығы');

  // the builder's time (cf_lessons.plan.exam.minutes) is the default
  useEffect(() => { sb.from('cf_lessons').select('plan,slides').eq('id', lessonId).maybeSingle().then(({ data }: any) => { const m = data?.plan?.exam?.minutes; if (m > 0) setMins(m); setD(x => ({ ...x, slides: data?.slides || [] })); }); }, [lessonId]);
  useEffect(() => { setPick(new Set()); if (cls) sb.from('profiles').select('id,full_name').eq('role', 'student').eq('class_id', cls).is('removed_at', null).order('full_name').then(({ data }: any) => setKids(data || [])); else setKids([]); }, [cls]);
  const load = async () => {
    const e = await sb.from('cf_exams').select('id,class_id,opens_at,closes_at,hide_score,shuffle,student_ids,lock_after,lock_secs,block_paste,per_student_mins').eq('lesson_id', lessonId).order('opens_at', { ascending: false });
    if (e.error) { setErr(/cf_exams/.test(e.error.message) ? 'Емтихан базада әлі қосылмаған (071 миграциясы керек).' : e.error.message); return; }
    const exams = (e.data || []) as Exam[], ids = exams.map(x => x.id);
    const [r, f, lk, sc] = await Promise.all([
      sb.from('cf_exam_results').select('exam_id,student_id,points,max_points,submitted_at,answers,detail,profiles:student_id(full_name)').eq('lesson_id', lessonId),
      ids.length ? sb.from('cf_exam_focus').select('exam_id,student_id,kind,ms,at,item').in('exam_id', ids).order('at').limit(20000) : Promise.resolve({ data: [] }),
      ids.length ? sb.from('cf_exam_locks').select('exam_id,student_id,locked,reason,locked_at').in('exam_id', ids) : Promise.resolve({ data: [] }),
      ids.length ? sb.from('cf_exam_scratch').select('exam_id,student_id,sheet,strokes').in('exam_id', ids).order('sheet') : Promise.resolve({ data: [] }),
    ]);
    const focus = ((f as any).data || []) as Focus[], res = ((r.data || []) as any[]).sort((a, b) => byName(a.profiles?.full_name || '', b.profiles?.full_name || '')) as Res[];
    // the roster of each opening: its chosen students, or its class
    const clsIds = [...new Set(exams.filter(x => !x.student_ids && x.class_id).map(x => x.class_id!))];
    const members = clsIds.length ? (((await sb.from('profiles').select('id,full_name,class_id').eq('role', 'student').in('class_id', clsIds).is('removed_at', null)).data || []) as any[]) : [];
    const roster: Record<string, string[]> = {};
    for (const x of exams) roster[x.id] = [...new Set([...(x.student_ids || (x.class_id ? members.filter(m => m.class_id === x.class_id).map(m => m.id) : [])), ...focus.filter(z => z.exam_id === x.id).map(z => z.student_id)])];
    const names: Record<string, string> = Object.fromEntries(members.map(m => [m.id, m.full_name]));
    const miss = [...new Set(Object.values(roster).flat())].filter(id => !names[id]);
    if (miss.length) ((await sb.from('profiles').select('id,full_name').in('id', miss)).data || []).forEach((p: any) => { names[p.id] = p.full_name; });
    setD(x => ({ ...x, exams, res, focus, locks: ((lk as any).data || []) as Lk[], scratch: ((sc as any).data || []) as Sc[], names, roster }));
  };
  useEffect(() => { void loadClasses().then(cs => { setClasses(cs); setCls(c => c || cs[0]?.id || ''); }).catch(() => {}); void load(); }, [lessonId]);
  // while an opening is live, refresh: every 5 s on the live view, else every 15 s
  useEffect(() => { if (!d.exams.some(live)) return; const t = setInterval(() => void load(), view.k === 'live' ? 5000 : 15000); return () => clearInterval(t); }, [d.exams, view.k]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);

  const act = async (fn: () => PromiseLike<{ error: { message: string } | null }>) => {
    setBusy(true); setErr('');
    const { error } = await fn();
    setBusy(false);
    if (error) setErr(error.message); else await load();
  };
  const doneHere = (sid: string) => d.res.find(r => r.student_id === sid);
  const shown = kids.filter(k => k.full_name.toLowerCase().includes(q.trim().toLowerCase()));
  const openIt = () => act(async () => {
    const r = await sb.rpc('cf_exam_open', { p_lesson: lessonId, p_class: cls || null, p_minutes: mins, p_hide: hide, p_shuffle: mix,
      p_students: one ? [...pick] : null, p_lock_after: lockOn ? lockN : null, p_lock_secs: lockOn ? lockS : null, p_block_paste: noPaste, p_own_timer: own });
    if (!r.error && r.data) setView({ k: 'live', exam: (r.data as any).id });
    return r;
  });
  const chk = 'h-[18px] w-[18px] shrink-0 accent-[var(--color-accent)]';
  const card = 'rounded-2xl border border-border p-4';

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={`Емтихан: ${title}`} onClick={e => e.stopPropagation()} className="max-h-[92vh] w-full max-w-6xl overflow-auto rounded-2xl bg-surface p-5 text-text shadow-pop">
        <div className="mb-3 flex items-start gap-2">
          <div className="flex-1"><p className="text-xs font-semibold text-text-secondary">Емтихан</p><h3 className="text-xl font-black">{title}</h3></div>
          <button type="button" onClick={onClose} aria-label="Жабу" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-surface-2 cursor-pointer"><X size={18} aria-hidden="true" /></button>
        </div>
        {err && <p role="alert" className="mb-2 rounded-lg bg-danger-soft px-3 py-2 text-sm">{err}</p>}

        {view.k === 'live' && d.exams.find(e => e.id === view.exam) ? (
          <LiveView d={d} exam={d.exams.find(e => e.id === view.exam)!} title={name(d.exams.find(e => e.id === view.exam)!.class_id)} act={act} busy={busy}
            back={() => setView({ k: 'open' })} openStudent={sid => setView({ k: 'student', exam: view.exam, sid, from: view })} />
        ) : view.k === 'results' ? (
          <ResultsView d={d} back={() => setView({ k: 'open' })} className={name} openStudent={(exam, sid) => setView({ k: 'student', exam, sid, from: view })} />
        ) : view.k === 'student' && d.exams.some(e => e.id === view.exam) ? (
          <StudentView d={d} examId={view.exam} sid={view.sid} back={() => setView(view.from)} />
        ) : <>
          <p className="mb-3 text-sm text-text-secondary">Оқушылар емтиханды курста көреді, бірақ сіз ашқан уақытта ғана тапсырады. Әр ашылымда бір-ақ рет; тест пен қысқа жауаптарды сервер өзі тексереді.</p>
          <div className="flex flex-wrap items-start gap-4">
            <section className={`${card} min-w-0 flex-[1_1_440px] space-y-3`}>
              <h4 className="font-bold">Кімге ашамыз?</h4>
              <div role="radiogroup" aria-label="Кімге" className="grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1">
                {[['Бүкіл сынып', false], ['Жеке оқушы(лар)', true]].map(([t, v]) => (
                  <button key={String(t)} type="button" role="radio" aria-checked={one === v} onClick={() => setOne(v as boolean)}
                    className={`min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer ${one === v ? 'bg-surface shadow-card' : 'text-text-secondary'}`}>{t}</button>))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs font-medium text-text-secondary">Сынып
                  <select value={cls} onChange={e => setCls(e.target.value)} className="h-11 rounded-lg border border-border-input bg-surface px-2 text-sm text-text">
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}{!one && <option value="">Курсты көретін барлығы</option>}
                  </select></label>
                <label className="flex flex-col gap-1 text-xs font-medium text-text-secondary">Уақыты
                  <select value={mins} onChange={e => setMins(+e.target.value)} className="h-11 rounded-lg border border-border-input bg-surface px-2 text-sm text-text">
                    {[...new Set([15, 20, 25, 30, 40, 45, 60, 90, mins || 45])].sort((a, b) => a - b).map(m => <option key={m} value={m}>{m} минут</option>)}<option value={0}>Мен жапқанша</option>
                  </select></label>
              </div>
              {mins > 0 && <fieldset className="space-y-1.5">
                <legend className="mb-1 text-xs font-medium text-text-secondary">Уақыт қашаннан саналады</legend>
                {[[false, 'Ашылған сәттен, бәріне бірдей', 'Кеш кірген оқушының уақыты аз болады'], [true, 'Әр оқушы «Бастау» басқан сәттен', `Әрқайсысына өз ${mins} минуты; ашылым сіз жапқанша тұрады`]].map(([v, t, h]) => (
                  <label key={String(v)} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-2.5 text-sm ${own === v ? 'border-accent bg-accent-soft' : 'border-border'}`}>
                    <input type="radio" name="timer" className={chk + ' mt-0.5'} checked={own === v} onChange={() => setOwn(v as boolean)} />
                    <span><b className="font-semibold">{t}</b><br /><span className="text-text-secondary">{h}</span></span></label>))}
              </fieldset>}
              {one ? <>
                <label className="flex min-h-[44px] items-center gap-2 rounded-lg border border-border-input px-3"><Search size={16} aria-hidden="true" className="text-text-muted" />
                  <input value={q} onChange={e => setQ(e.target.value)} placeholder="Оқушыны іздеу…" aria-label="Оқушыны іздеу" className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>
                <ul className="max-h-72 overflow-auto rounded-xl border border-border">{shown.map(k => { const r = doneHere(k.id), on = pick.has(k.id); return (
                  <li key={k.id}><label className={`flex min-h-[44px] cursor-pointer items-center gap-3 border-b border-border/60 px-3 text-sm ${on ? 'bg-accent-soft' : ''}`}>
                    <input type="checkbox" className={chk} checked={on} onChange={() => setPick(p => { const n = new Set(p); if (n.has(k.id)) n.delete(k.id); else n.add(k.id); return n; })} />
                    <span className="flex-1">{k.full_name}</span>
                    <span className={`text-xs ${r ? 'text-text-secondary' : 'text-warning'}`}>{r ? `тапсырған · ${r.max_points ? Math.round((r.points / r.max_points) * 100) : 0}%` : 'тапсырмаған'}</span>
                  </label></li>); })}
                  {!shown.length && <li className="p-3 text-sm text-text-muted">Оқушы табылмады.</li>}</ul>
                <p className="text-sm text-text-secondary">Таңдалды: <b className="text-text">{pick.size} оқушы</b>. Басқалар бұл ашылымды көрмейді.</p>
              </> : <p className="rounded-xl bg-surface-2 p-3 text-sm text-text-secondary">{cls ? `${name(cls)} сыныбының барлық оқушысы бірден тапсырады.` : 'Курсты көретін барлық оқушы тапсырады.'} Біреуін қайта тапсырту үшін «Жеке оқушы» бөлімін пайдаланыңыз.</p>}
            </section>
            <section className={`${card} min-w-0 flex-[1_1_320px] space-y-3`}>
              <h4 className="font-bold">Қадағалау</h4>
              <p className="text-sm text-text-secondary">Емтихан толық экранда өтеді; әр шығу, мәтін қою және әр жауаптың уақыты жазылады.</p>
              <div className={`space-y-2 rounded-xl border p-3 ${lockOn ? 'border-warning bg-warning-soft' : 'border-border'}`}>
                <label className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" className={chk + ' mt-0.5'} checked={lockOn} onChange={e => setLockOn(e.target.checked)} />
                  <span><b className="font-semibold">Бұғаттау</b><br /><span className="text-text-secondary">Шегінен асса, емтихан тоқтайды. Сіз «Рұқсат беру» баспайынша жалғаспайды.</span></span></label>
                {lockOn && <div className="flex flex-wrap gap-3 pl-8 text-sm">
                  <label className="flex items-center gap-2">шығу саны<input type="number" min={1} max={50} value={lockN} onChange={e => setLockN(Math.max(1, Math.min(50, +e.target.value || 1)))} className="h-10 w-16 rounded-lg border border-border-input bg-surface px-2" /></label>
                  <label className="flex items-center gap-2">не бір шығу, с<input type="number" min={5} max={3600} value={lockS} onChange={e => setLockS(Math.max(5, Math.min(3600, +e.target.value || 5)))} className="h-10 w-20 rounded-lg border border-border-input bg-surface px-2" /></label>
                </div>}
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" className={chk + ' mt-0.5'} checked={noPaste} onChange={e => setNoPaste(e.target.checked)} />
                <span><b className="font-semibold">Мәтін қоюға тыйым</b><br /><span className="text-text-secondary">Қою істемейді; әрекет бәрібір жазылады</span></span></label>
              <hr className="border-border" />
              <label className="flex min-h-[36px] cursor-pointer items-center gap-3 text-sm" title="Әр оқушыға сұрақтар өз ретімен шығады. Ұпай топтары болса (олимпиада), сұрақтар топ ішінде ауысады."><input type="checkbox" className={chk} checked={mix} onChange={e => setMix(e.target.checked)} />Сұрақтардың орнын ауыстыру</label>
              <label className="flex min-h-[36px] cursor-pointer items-center gap-3 text-sm"><input type="checkbox" className={chk} checked={hide} onChange={e => setHide(e.target.checked)} />Нәтижені оқушыға көрсетпеу</label>
            </section>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button onClick={() => void openIt()} loading={busy} disabled={one && !pick.size} className="gap-1.5 !min-h-[48px] px-5"><Play size={15} aria-hidden="true" />
              Ашу · {one ? `${pick.size} оқушыға` : name(cls || null)} · {mins ? `${mins} мин${own ? ' әрқайсысына' : ''}` : 'жапқанша'}</Button>
            <a href={'#exam-try/' + lessonId} className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-surface-2"><FlaskConical size={15} aria-hidden="true" />Демо оқушы ретінде тапсыру</a>
            {d.res.length > 0 && <button type="button" onClick={() => setView({ k: 'results' })} className="ml-auto min-h-[48px] rounded-lg bg-accent-soft px-4 text-sm font-semibold text-on-accent-soft cursor-pointer">Нәтижелер · {d.res.length} →</button>}
          </div>

          <h4 className="mt-5 mb-2 font-bold">Ашылымдар</h4>
          {!d.exams.length ? <p className="text-sm text-text-muted">Әлі ашылмаған.</p> : (
            <ul className="space-y-2">{d.exams.map(e => { const n = d.res.filter(r => r.exam_id === e.id).length, on = live(e), roster = d.roster[e.id] || [];
              const locked = d.locks.filter(x => x.exam_id === e.id && x.locked).length; return (
              <li key={e.id} className={`flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border px-3 py-2.5 text-sm ${on ? 'border-success bg-surface' : 'border-border'}`}>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${on ? 'bg-success-soft' : 'bg-surface-2 text-text-secondary'}`}>{on ? 'Жүріп жатыр' : 'Жабылды'}</span>
                <b>{e.student_ids ? `Жеке: ${e.student_ids.map(id => d.names[id] || '…').join(', ')}` : name(e.class_id)}</b>
                <span className="text-text-secondary">{when(e.opens_at)} → {e.closes_at ? when(e.closes_at) : 'жабылғанша'} · тапсырды {n}{roster.length ? ` / ${roster.length}` : ''}</span>
                {e.shuffle && <span className="inline-flex items-center gap-1 text-xs text-text-secondary"><Shuffle size={13} aria-hidden="true" />орны ауысады</span>}
                {e.per_student_mins && <span className="text-xs text-text-secondary">әрқайсысына {e.per_student_mins} мин</span>}
                {e.lock_after && <span className="inline-flex items-center gap-1 text-xs text-text-secondary"><Lock size={13} aria-hidden="true" />{e.lock_after} рет / {e.lock_secs} с</span>}
                {locked > 0 && <span className="text-xs font-semibold text-danger">{locked} бұғатталды</span>}
                <button type="button" onClick={() => act(() => sb.rpc('cf_exam_set_hidden', { p_exam: e.id, p_hide: !e.hide_score }))} disabled={busy}
                  title={e.hide_score ? 'Оқушылар ұпайын көрмейді. Басып, көрсетіңіз.' : 'Оқушылар ұпайын көреді. Басып, жасырыңыз.'}
                  className={`inline-flex min-h-[36px] items-center gap-1 rounded-full px-2.5 text-xs font-semibold cursor-pointer ${e.hide_score ? 'bg-warning-soft text-text' : 'bg-surface-2 text-text-secondary'} hover:opacity-80`}>
                  {e.hide_score ? <><EyeOff size={13} aria-hidden="true" />Нәтиже жасырын · көрсету</> : <><Eye size={13} aria-hidden="true" />Нәтиже көрінеді · жасыру</>}</button>
                <button type="button" onClick={() => setView({ k: 'live', exam: e.id })} className={`ml-auto inline-flex min-h-[40px] items-center rounded-lg px-4 text-sm font-semibold cursor-pointer ${on ? 'bg-accent text-on-accent' : 'bg-surface-2'}`}>{on ? 'Бақылау →' : 'Барысы →'}</button>
              </li>); })}</ul>
          )}
        </>}
      </div>
    </div>
  );
}
