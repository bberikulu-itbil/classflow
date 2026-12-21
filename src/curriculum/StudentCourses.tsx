import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, ClipboardCheck, Clock, GraduationCap, Languages, Lock } from 'lucide-react';
import { sb, DEMO } from '../config';
import { Card, EmptyState, ErrorBox, Skeleton, inputCls, useLoad } from '../ui';
import { renderSlide } from '../components/Widgets';
import { tr, useLang, pick, LANG_LABEL } from '../lessons/lang';
import { stageName } from '../lessons/stages';

const LabWidget = lazy(() => import('../components/LabWidgets').then(m => ({ default: m.LabWidget })));

// The student reads only through cf_student_courses / cf_course_lesson (058_course_share.sql): the teacher opened the course, answers and notes are stripped.
/** `open`: a lesson the class has had (or a self-study course); an exam open now. `done`: the exam is sent in this opening. (071) */
interface L { id: string; title: string; n: number; exam?: boolean; open?: boolean; done?: boolean; closes_at?: string | null; result?: { points: number; max: number; hidden?: boolean } | null }
interface M { id: string; title: string; kind: 'lesson' | 'course'; quarter: number | null; lessons: L[] }
interface C { id: string; title: string; subject: string | null; grade: number | null; description: string | null; cover_url: string | null; instructor: string | null; modules: M[] }
interface Lesson { title: string; slides: any[] }

const DEMO_COURSES: C[] = [{ id: 'dc', title: 'Информатика 7 [мысал]', subject: 'Информатика', grade: 7, description: 'Алгоритмдер мен бағдарламалау негіздері', cover_url: null, instructor: 'Бағдәулет Е.',
  modules: [{ id: 'dm', title: 'Алгоритмдер', kind: 'lesson', quarter: 2, lessons: [{ id: 'dl', title: 'Алгоритм дегеніміз не?', n: 2 }] }] }];
const DEMO_LESSON: Lesson = { title: 'Алгоритм дегеніміз не?', slides: [{ type: 'title', title: 'Алгоритм дегеніміз не?', subtitle: '7-сынып · Информатика' },
  { type: 'content', title: 'Анықтама', bullets: ['Алгоритм — есепті шешу қадамдарының дәйектілігі', 'Әр қадам нақты және орындалатын болуы керек'] }] };

export type { C as StudentCourse, L as StudentLesson };
export const loadCourses = async (): Promise<C[]> => {
  if (DEMO) return DEMO_COURSES;
  const r = await sb.rpc('cf_student_courses'); if (r.error) throw new Error(r.error.message); return (r.data ?? []) as C[];
};
const loadLesson = async (id: string): Promise<Lesson> => {
  if (DEMO) return DEMO_LESSON;
  const r = await sb.rpc('cf_course_lesson', { p_lesson: id }); if (r.error) throw new Error(r.error.message); return r.data as Lesson;
};

/** My practice of the past lessons (091): lesson → tasks done right / all tasks. */
const loadProgress = async (): Promise<Record<string, { done: number; total: number }>> => {
  if (DEMO) return {};
  const r = await sb.rpc('cf_practice_progress'); if (r.error) return {};
  return Object.fromEntries(((r.data ?? []) as any[]).map(x => [x.lesson_id, { done: x.done, total: x.total }]));
};
/** Opens a past lesson as practice: my own copy where every task is open; it never changes the lesson's results. */
export async function practice(lessonId: string) {
  const r = await sb.rpc('cf_practice_session', { p_lesson: lessonId });
  if (r.error) { alert(r.error.message); return; }
  window.location.hash = 's/' + r.data;
}

/** A lesson the class has had: read it, or do its tasks again (Khan Academy style), with my progress. */
function LessonItem({ l, prog, onRead }: { l: L; prog?: { done: number; total: number }; onRead: () => void }) {
  const [busy, setBusy] = useState(false);
  const full = prog && prog.total > 0 && prog.done >= prog.total;
  return (
    <div className="flex min-h-[48px] w-full items-stretch overflow-hidden rounded-lg border border-border bg-surface">
      <button type="button" disabled={!l.n} onClick={onRead} className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3 py-2 text-left hover:bg-surface-2 disabled:opacity-50">
        <span className="min-w-0 break-words font-medium">{l.title}</span><span className="shrink-0 text-xs text-text-secondary">{l.n ? `${l.n} бет` : 'бос'}</span></button>
      {!!l.n && !DEMO && <button type="button" disabled={busy} onClick={async () => { setBusy(true); await practice(l.id); setBusy(false); }} title="Тапсырмаларды өз бетіңше орында. Сабақтағы нәтижең өзгермейді."
        className={`shrink-0 border-l border-border px-3 text-sm font-semibold ${full ? 'bg-success-soft text-success' : 'text-accent hover:bg-surface-2'} disabled:opacity-50`}>
        {prog && prog.total ? `${full ? '✓ ' : ''}${prog.done}/${prog.total}` : 'Жаттығу'}</button>}
    </div>
  );
}

/** Pages a student has opened in this lesson, kept in this browser. shortcut: per device, move to the DB if teachers need to see it. */
const seenKey = (id: string) => 'cf-read-' + id;
const loadSeen = (id: string): number[] => { try { return JSON.parse(localStorage.getItem(seenKey(id)) || '[]'); } catch { return []; } };

/** A lesson on its own page (#read/<id>, App.tsx): no menus around it, «back» returns to the course. */
export function Reader({ lesson, back }: { lesson: Pick<L, 'id' | 'title'>; back: () => void }) {
  const [lang, flip] = useLang(), [i, setI] = useState(0);
  const [seen, setSeen] = useState<number[]>(() => loadSeen(lesson.id));
  const q = useLoad(() => loadLesson(lesson.id), [lesson.id]);
  const slides = q.data?.slides ?? [], last = Math.max(0, slides.length - 1), go = (n: number) => setI(Math.min(Math.max(n, 0), last));
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (/^(INPUT|SELECT|TEXTAREA)$/.test((e.target as HTMLElement).tagName)) return; if (e.key === 'ArrowRight') go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  useEffect(() => {
    if (!slides.length || seen.includes(i)) return;
    const next = [...seen, i]; setSeen(next);
    try { localStorage.setItem(seenKey(lesson.id), JSON.stringify(next)); } catch { /* private mode: progress is just not kept */ }
  }, [i, slides.length]);
  const backBtn = <button type="button" onClick={back} className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-accent"><ArrowLeft size={16} aria-hidden="true" />Курсқа оралу</button>;
  if (q.loading && !q.data) return <div className="space-y-3">{backBtn}<Skeleton /></div>;
  if (q.error) return <div className="space-y-3">{backBtn}<ErrorBox message={q.error} onRetry={q.reload} /></div>;
  const s = tr(slides[Math.min(i, last)], lang);
  const title = (k: number) => { const x = tr(slides[k], lang) as any; return String(x?.title || x?.prompt || x?.type || '').replace(/\n/g, ' '); };
  // Runs of pages with the same stage, in order: the contents list is grouped like the lesson plan.
  const groups: { k: string; from: number; to: number }[] = [];
  slides.forEach((x: any, k: number) => { const st = x.stage || ''; const g = groups[groups.length - 1]; if (g && g.k === st) g.to = k; else groups.push({ k: st, from: k, to: k }); });
  const done = slides.filter((_: any, k: number) => seen.includes(k)).length, pct = slides.length ? Math.round(done / slides.length * 100) : 0;
  const toc = (
    <nav aria-label="Дәріс мазмұны" className="space-y-3">
      {groups.map(g => {
        const n = g.to - g.from + 1, d = Array.from({ length: n }, (_, j) => g.from + j).filter(k => seen.includes(k)).length;
        return (
          <div key={g.from}>
            <div className="flex items-center justify-between px-2 pb-1 text-xs font-bold uppercase tracking-wide text-text-secondary"><span>{stageName(g.k, lang) || (g.from === 0 ? 'Басы' : 'Беттер')}</span><span className="font-semibold normal-case tabular-nums">{d}/{n}</span></div>
            <ol className="space-y-0.5">
              {Array.from({ length: n }, (_, j) => g.from + j).map(k => (
                <li key={k}><button type="button" onClick={() => go(k)} aria-current={k === i ? 'page' : undefined}
                  className={`flex min-h-[40px] w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm ${k === i ? 'bg-accent-soft font-bold text-text' : 'text-text-secondary hover:bg-surface-2'}`}>
                  <span aria-hidden="true" className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${seen.includes(k) && k !== i ? 'border-accent bg-accent text-on-accent' : k === i ? 'border-accent bg-surface text-accent' : 'border-border'}`}>{seen.includes(k) && k !== i ? '✓' : k + 1}</span>
                  <span className="min-w-0 break-words">{title(k) || `${k + 1}-бет`}</span>{seen.includes(k) && k !== i && <span className="sr-only">(оқылды)</span>}
                </button></li>))}
            </ol>
          </div>);
      })}
    </nav>
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-surface px-3 py-2">
        {backBtn}
        <h2 className="min-w-0 flex-1 basis-60 break-words text-lg font-bold">{lesson.title || (q.data as any)?.title}</h2>
        {!!slides.length && <div className="flex min-w-[10rem] flex-1 basis-40 items-center gap-2" title={`${pct}% оқылды`}>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label="Оқылды" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-accent" style={{ width: pct + '%' }} /></div>
          <span className="text-sm font-semibold tabular-nums text-text-secondary">{i + 1} / {slides.length}</span></div>}
        {slides.some((x: any) => x.ru || x.en) && <button type="button" onClick={flip} aria-label={`Слайд тілі / Язык: ${LANG_LABEL[lang]}`} className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-border bg-surface px-3 text-sm font-semibold hover:bg-surface-2"><Languages size={16} aria-hidden="true" />{LANG_LABEL[lang]}</button>}
        {!DEMO && <button type="button" onClick={() => practice(lesson.id)} className="inline-flex min-h-[44px] items-center gap-1 rounded-md bg-accent px-3 text-sm font-semibold text-on-accent hover:opacity-90">Тапсырмаларды орындау</button>}
      </div>
      {!s ? <EmptyState text="Бұл дәрісте әзірге бет жоқ." /> : (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          <aside className="hidden w-72 shrink-0 rounded-xl border border-border bg-surface p-3 lg:block">{toc}</aside>
          <details className="rounded-xl border border-border bg-surface lg:hidden">
            <summary className="flex min-h-[44px] cursor-pointer items-center px-3 text-sm font-semibold">Мазмұн · {stageName(slides[i]?.stage, lang) || `${i + 1}-бет`}</summary>
            <div className="border-t border-border p-3">{toc}</div>
          </details>
          <div className="min-w-0 flex-1 space-y-3">
            <div data-theme={(s as any).read ? undefined : 'light'} role="region" aria-label={`Бет ${i + 1} / ${slides.length}`} className={`min-h-[18rem] overflow-x-auto rounded-xl text-text ${(s as any).read ? '' : 'bg-slate-950 py-4'}`}>{renderSlide(s, { mode: 'student', lang, noOptions: true, paper: true })}</div>
            <div className="flex flex-wrap items-stretch justify-between gap-2">
              <button type="button" disabled={i === 0} onClick={() => go(i - 1)} className="inline-flex min-h-[48px] min-w-0 max-w-full items-center gap-1 rounded-lg border border-border bg-surface px-3 text-left text-sm font-semibold hover:bg-surface-2 disabled:invisible">
                <ChevronLeft size={18} aria-hidden="true" className="shrink-0" /><span className="sr-only">Алдыңғы бет: </span><span className="truncate">{i > 0 ? title(i - 1) : ''}</span></button>
              <button type="button" disabled={i === last} onClick={() => go(i + 1)} className="inline-flex min-h-[48px] min-w-0 max-w-full items-center gap-1 rounded-lg bg-accent px-4 text-left text-sm font-bold text-on-accent hover:opacity-90 disabled:opacity-40">
                <span className="sr-only">Келесі бет: </span><span className="truncate">{i < last ? 'Келесі: ' + title(i + 1) : 'Соңғы бет'}</span><ChevronRight size={18} aria-hidden="true" className="shrink-0" /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Opens a lesson on its own page; the course stays remembered (cf_open) so «Курсқа оралу» comes back to it. */
const read = (course: string, lesson: string) => { try { sessionStorage.setItem('cf_open', JSON.stringify({ course })); } catch { /* private mode */ } window.location.hash = 'read/' + lesson; };

export function StudentCourses() {
  const { data, error, loading, reload } = useLoad(loadCourses, []);
  const prog = useLoad(loadProgress, []);
  // The home page can send the student straight to a course (and an exam in it): sessionStorage cf_open = {course, lesson?}.
  const [want] = useState<{ course?: string; lesson?: string }>(() => { try { const v = JSON.parse(sessionStorage.getItem('cf_open') || '{}'); sessionStorage.removeItem('cf_open'); return v; } catch { return {}; } });
  const [cid, setCid] = useState(want.course || ''), [les, setLes] = useState<L | null>(null);
  // an exam the teacher opens after this page was loaded shows up without a manual reload
  const waiting = !!data?.some(c => c.modules.some(m => m.lessons.some(l => l.exam && !l.done)));
  useEffect(() => { if (!waiting || les) return; const t = setInterval(reload, 20000); return () => clearInterval(t); }, [waiting, les]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (want.lesson && data && !les) { const l = data.find(c => c.id === want.course)?.modules.flatMap(m => m.lessons).find(x => x.id === want.lesson); if (l) { if (l.exam) window.location.hash = 'exam-take/' + l.id; else read(want.course!, l.id); } } }, [data]);
  if (loading && !data) return <Skeleton rows={3} />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  const course = data?.find(c => c.id === cid);
  if (course && les) return les.exam ? <ExamTaker lesson={les} back={() => { setLes(null); reload(); }} /> : <Reader lesson={les} back={() => setLes(null)} />;
  if (course) return (
    <div className="space-y-3">
      <button type="button" onClick={() => setCid('')} className="inline-flex min-h-[44px] items-center gap-1 text-sm text-accent underline"><ArrowLeft size={16} aria-hidden="true" />Барлық курстар</button>
      <div><h2 className="text-xl font-bold">{course.title}</h2><p className="text-sm text-text-secondary">{[course.subject, course.grade && `${course.grade}-сынып`, course.instructor].filter(Boolean).join(' · ')}</p>{course.description && <p className="mt-1 text-text-secondary">{course.description}</p>}</div>
      {course.modules.length === 0 ? <EmptyState text="Бұл курста әзірге модуль жоқ." /> : course.modules.map(m => (
        <section key={m.id} aria-label={m.title} className="space-y-2"><h3 className="font-semibold">{m.title}{m.quarter ? <span className="ml-2 text-sm font-normal text-text-secondary">{m.quarter}-тоқсан</span> : null}</h3>
          {m.lessons.length === 0 ? <p className="text-sm text-text-secondary">Дәріс жоқ.</p> : <ul className="grid gap-2 sm:grid-cols-2">{m.lessons.map(l => (
            <li key={l.id}>{l.exam ? <ExamItem l={l} onTake={() => { window.location.hash = 'exam-take/' + l.id; }} /> : l.open === false ? <div className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-lg border border-dashed border-border bg-surface-2/50 px-3 py-2 text-text-muted" title="Сыныпта өтілгеннен кейін ашылады"><span className="min-w-0 truncate">{l.title}</span><Lock size={15} aria-hidden="true" className="shrink-0" /><span className="sr-only">сыныпта өткен соң ашылады</span></div> : <LessonItem l={l} prog={prog.data?.[l.id]} onRead={() => read(course.id, l.id)} />}</li>))}</ul>}
        </section>))}
    </div>
  );
  if (!data?.length) return <EmptyState text="Мұғалім әзірге ешқандай курсты ашпаған. Ол ашқанда осында көрінеді." />;
  // progress of a course: lectures the class has had / all lectures (exams aside); the next one = the first opened lecture whose practice is not finished
  const lect = (c: C) => c.modules.flatMap(m => m.lessons).filter(l => !l.exam);
  const full = (l: L) => { const p = prog.data?.[l.id]; return !!p && p.total > 0 && p.done >= p.total; };
  const next = data.flatMap(c => lect(c).filter(l => l.open !== false && l.n > 0 && !full(l)).map(l => ({ c, l })))[0];
  const exam = data.flatMap(c => c.modules.flatMap(m => m.lessons).filter(l => l.exam && l.open && !l.done).map(l => ({ c, l })))[0];
  return (
    <div className="space-y-4">
      {exam && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-warning/40 bg-warning-soft p-4">
          <ClipboardCheck size={22} aria-hidden="true" className="shrink-0 text-warning" />
          <p className="min-w-0 flex-1 font-semibold">Ашық БЖБ: {exam.l.title} <span className="font-normal text-text-secondary">· {exam.c.title}</span></p>
          <button type="button" onClick={() => { window.location.hash = 'exam-take/' + exam.l.id; }} className="min-h-[40px] rounded-lg bg-accent px-3.5 text-sm font-semibold text-on-accent cursor-pointer">Тапсыру</button>
        </div>)}
      {next && (
        <div className="flex flex-wrap items-center gap-5 rounded-2xl bg-accent p-5 text-on-accent">
          <div className="min-w-0 flex-1 basis-64">
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Келесі сабақ</p>
            <p className="mt-1 text-xl font-extrabold break-words">{next.l.title}</p>
            <p className="text-sm opacity-90">{next.c.title}{prog.data?.[next.l.id]?.total ? ` · жаттығу ${prog.data[next.l.id].done}/${prog.data[next.l.id].total}` : ''}</p>
          </div>
          <button type="button" onClick={() => read(next.c.id, next.l.id)} className="min-h-[44px] rounded-xl bg-surface px-5 font-bold text-on-accent-soft cursor-pointer hover:opacity-90">Жалғастыру</button>
        </div>)}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{data.map(c => {
        const ls = lect(c), had = ls.filter(l => l.open !== false).length, p = ls.length ? Math.round((had / ls.length) * 100) : 0;
        return (
          <button key={c.id} type="button" onClick={() => setCid(c.id)} aria-label={`Ашу: ${c.title}`} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface text-left hover:border-accent/50">
            <div className="h-28 w-full shrink-0 bg-accent-soft">{c.cover_url ? <img src={c.cover_url} alt="" className="h-full w-full object-cover" /> : <div aria-hidden="true" className="grid h-full w-full place-items-center text-on-accent-soft"><GraduationCap size={40} strokeWidth={1.5} /></div>}</div>
            <div className="flex flex-1 flex-col gap-2 p-3">
              <h3 className="line-clamp-2 font-semibold leading-tight">{c.title}</h3>
              <p className="text-xs text-text-secondary">{[c.subject, c.grade && `${c.grade}-сынып`].filter(Boolean).join(' · ')}</p>
              <div className="mt-auto space-y-1">
                <span className="block h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label="Өтілген дәрістер" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}><span className="block h-full rounded-full bg-accent" style={{ width: `${p}%` }} /></span>
                <p className="text-xs text-text-muted">{had} / {ls.length} дәріс өтілді · {c.modules.length} модуль</p>
              </div>
            </div>
          </button>);
      })}</div>
    </div>
  );
}

/** An exam in the course list: locked until the teacher opens it, then «Тапсыру»; after it, the result. */
function ExamItem({ l, onTake }: { l: L; onTake: () => void }) {
  const res = l.result ? (l.result.hidden ? 'тапсырылды' : `${l.result.points} / ${l.result.max}`) : '';
  return (
    <div className={`flex min-h-[48px] w-full flex-wrap items-center gap-2 rounded-lg border px-3 py-2 ${l.open && !l.done ? 'border-violet-400 bg-violet-50' : 'border-border bg-surface'}`}>
      <ClipboardCheck size={16} aria-hidden="true" className="shrink-0 text-violet-700" />
      <span className="min-w-0 flex-1 font-medium">{l.title} <span className="ml-1 rounded bg-violet-100 px-1.5 py-0.5 text-xs font-bold text-violet-800">Емтихан</span></span>
      {l.open && !l.done ? <button type="button" onClick={onTake} className="min-h-[40px] rounded-lg bg-violet-600 px-3 text-sm font-semibold text-white hover:bg-violet-700 cursor-pointer">Тапсыру{l.closes_at ? ` · ${new Date(l.closes_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })} дейін` : ''}</button>
        : <span className="inline-flex items-center gap-1 text-xs text-text-muted">{res ? <>Нәтиже: <b className="text-text">{res}</b></> : <><Lock size={13} aria-hidden="true" />Мұғалім ашқанда тапсырасың</>}</span>}
    </div>
  );
}

/** Taking an exam: the questions of my variant on one page, a countdown to the closing time, one submission. */
import { shuffled } from './shuffle';
type ExamData = { title?: string; closes_at: string | null; shuffle?: boolean; slides: any[] };
/** `load` / `submit` replace the server calls (the teacher's demo run: their own variant, scored in the browser, nothing saved). */
export function ExamTaker({ lesson, back, onDone, load, submit, onAnswer, closesAt }: { lesson: L; back: () => void; onDone?: () => void;
  load?: () => Promise<ExamData>; submit?: (answers: Record<string, string>) => Promise<{ points: number; max: number; hidden?: boolean }>;
  /** an item ('<task>' or '<task>.<part>') got a new answer; `closesAt`: a later closing time from the server */
  onAnswer?: (item: string) => void; closesAt?: string | null }) {
  const [lang, flip] = useLang();
  const T = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const q = useLoad(async () => { if (load) return load(); const r = await sb.rpc('cf_exam_get', { p_lesson: lesson.id }); if (r.error) throw new Error(r.error.message); return r.data as ExamData; }, [lesson.id, load]);
  const key = `cf_exam_${lesson.id}`;
  // Answers survive a reload or a dropped connection until the exam is sent.
  const [ans, setAnsRaw] = useState<Record<number, string>>(() => { try { return JSON.parse(sessionStorage.getItem(key) || '{}'); } catch { return {}; } });
  const setAns = (f: (a: Record<number, string>) => Record<number, string>) => setAnsRaw(a => { const n = f(a); try { sessionStorage.setItem(key, JSON.stringify(n)); } catch { /* private mode */ } return n; });
  const prev = useRef(ans);
  useEffect(() => { // which items changed: a task, or each part of a «parts» task
    const was = prev.current; prev.current = ans;
    if (!onAnswer || !q.data) return;
    for (const k of Object.keys(ans)) {
      if (ans[+k] === was[+k]) continue;
      const s = q.data.slides[+k];
      if (s?.templateId !== 'parts') { onAnswer(k); continue; }
      const a = workOf(ans[+k] ?? ''), b = workOf(was[+k] ?? '');
      (s.parts || []).forEach((p: any, j: number) => {
        const sig = (w: any) => JSON.stringify([w.p?.[j], p.cell ? cellsOf(p.cell).map((id: string) => w.cells?.[id]) : null, p.kind === 'check' && !p.cell ? w.code : null]);
        if (sig(a) !== sig(b)) onAnswer(`${k}.${j}`);
      });
    }
  }, [ans]); // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = useState(0); // the task on screen; items.length = the review page
  const [result, setResult] = useState<{ points: number; max: number; hidden?: boolean } | null>(null);
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false), [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const backBtn = <button type="button" onClick={back} className="inline-flex min-h-[44px] items-center gap-1 text-sm text-accent underline"><ArrowLeft size={16} aria-hidden="true" />{T('Курсқа оралу', 'Назад к курсу', 'Back to the course')}</button>;
  if (q.loading && !q.data) return <div className="space-y-3">{backBtn}<Skeleton /></div>;
  if (q.error) return <div className="space-y-3">{backBtn}<ErrorBox message={q.error} onRetry={q.reload} /></div>;
  const items = shuffled((q.data?.slides || []).map((s, i) => ({ s: tr(s, lang) as any, i })).filter(x => x.s.type === 'quiz' || (x.s.type === 'task' && !x.s.criteria && !x.s.levels && !x.s.sql)), key, !!q.data?.shuffle);
  const intro = (q.data?.slides || []).map(s => tr(s, lang) as any).find(s => s.intro);
  const close = closesAt || q.data?.closes_at, left = close ? new Date(close).getTime() - now : null;
  const send = async () => {
    setBusy(true); setErr('');
    let answers: Record<string, string>;
    try { // a «parts» task: its work becomes one token per part here (sheet values, query results, program output)
      answers = Object.fromEntries(await Promise.all(Object.entries(ans).map(async ([k, v]) => {
        const it = items.find(y => String(y.i) === k);
        if (it?.s.templateId !== 'parts') return [k, v];
        const w = workOf(v), { browserEngines } = await import('../exam/engines');
        return [k, JSON.stringify({ a: await partTokens(it.s, w, browserEngines), w })];
      })));
    } catch (e: any) { setBusy(false); setErr(T('Жауаптарды тексеру кезінде қате: ', 'Ошибка при проверке ответов: ', 'Error while checking the answers: ') + String(e?.message || e)); return; }
    const r = submit ? await submit(answers).then(data => ({ data, error: null }), (e: Error) => ({ data: null, error: e })) : await sb.rpc('cf_exam_submit', { p_lesson: lesson.id, p_answers: answers });
    setBusy(false);
    if (r.error) setErr(r.error.message); else { setResult(r.data as { points: number; max: number; hidden?: boolean }); onDone?.(); try { sessionStorage.removeItem(key); Object.keys(localStorage).filter(k => k.startsWith(key + '_')).forEach(k => localStorage.removeItem(k)); } catch { /* ignore */ } }
  };
  if (result) return <div className="space-y-3">{backBtn}<Card className="text-center"><p className="text-sm text-text-secondary">{T('Емтихан тапсырылды', 'Экзамен сдан', 'Exam submitted')}</p>{result.hidden ? <p className="mt-1 text-text-secondary">{T('Нәтижені мұғалім кейін көрсетеді.', 'Результат учитель покажет позже.', 'Your teacher will show the result later.')}</p> : <p className="text-4xl font-black">{result.points} / {result.max}</p>}</Card></div>;
  const parts = (x: { s: any; i: number }) => x.s.templateId === 'parts';
  const done = (x: { s: any; i: number }) => parts(x) ? partsDone(x.s, ans[x.i] ?? '') : (ans[x.i] ?? '').trim() !== '' && !(x.s.match && (ans[x.i] ?? '').includes('-'));
  /** The dots of a step: one per part (answered or not); a task without parts is one dot. */
  const dots = (x: { s: any; i: number }) => parts(x) ? (x.s.parts as any[]).map((_, k) => partAnswered(x.s, workOf(ans[x.i] ?? ''), k)) : [done(x)];
  const answered = items.filter(done).length;
  const review = at >= items.length, x = items[Math.min(at, items.length - 1)];
  const go = (n: number) => { setAt(Math.max(0, Math.min(items.length, n))); window.scrollTo({ top: 0 }); };
  const nav = { prev: at > 0 ? () => go(at - 1) : undefined, prevLabel: at > 0 ? `${at}. ${shortName(items[at - 1].s.title)}` : T('Алдыңғы', 'Назад', 'Back'),
    next: () => go(at + 1), nextLabel: at + 1 < items.length ? `${at + 2}. ${shortName(items[at + 1].s.title)}` : T('Тексеріп жіберу', 'Проверить и отправить', 'Review and send') };
  const label = x ? `${x.s.title || T(`${at + 1}-тапсырма`, `Задание ${at + 1}`, `Task ${at + 1}`)}${x.s.variant ? ` · ${T('нұсқа', 'вариант', 'version')} ${x.s.variant}` : ''}` : '';
  return (
    <div className="space-y-4">
      {backBtn}
      <div className="sticky top-0 z-10 space-y-3 rounded-2xl border border-border bg-surface p-3 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="w-full min-w-0 break-words text-lg font-bold sm:w-auto sm:flex-1">{lesson.title || q.data?.title}</h2>
          <span className="flex-1 sm:hidden" />
          {left !== null && <span className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold ${left < 60000 ? 'bg-danger text-on-danger' : 'bg-accent-soft text-on-accent-soft'}`}><Clock size={15} aria-hidden="true" />{T('Қалды', 'Осталось', 'Left')} <span className="font-mono">{left > 0 ? `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, '0')}` : '0:00'}</span></span>}
          <button type="button" onClick={flip} aria-label={`${T('Тіл', 'Язык', 'Language')}: ${LANG_LABEL[lang]}`} className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-border bg-surface px-3 text-sm font-semibold"><Languages size={15} aria-hidden="true" />{LANG_LABEL[lang]}</button>
        </div>
        {intro && <p className="w-full rounded-lg bg-accent-soft p-2 text-sm">{(intro.bullets || []).join(' ')}</p>}
        <nav aria-label={T('Тапсырмалар', 'Задания', 'Tasks')} className="flex gap-2 overflow-x-auto">
          {items.map((y, k) => { const d = dots(y), on = k === at, full = d.every(Boolean), got = d.filter(Boolean).length; return (
            <button key={y.i} type="button" onClick={() => go(k)} aria-current={on ? 'step' : undefined} aria-label={`${T(`${k + 1}-тапсырма`, `Задание ${k + 1}`, `Task ${k + 1}`)}, ${shortName(y.s.title)}: ${got} / ${d.length}`}
              className={`flex min-h-[56px] min-w-[150px] flex-1 items-center gap-2.5 rounded-xl px-3 py-2 text-left cursor-pointer ${on ? 'border-2 border-accent bg-accent-soft' : 'border border-border bg-surface hover:bg-surface-2'}`}>
              <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${on ? 'bg-accent text-on-accent' : full ? 'bg-success-soft text-text' : 'bg-surface-2 text-text-secondary'}`}>{full && !on ? <Check size={15} /> : k + 1}</span>
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex items-baseline justify-between gap-2 text-sm"><b className="truncate">{shortName(y.s.title) || T(`${k + 1}-тапсырма`, `Задание ${k + 1}`, `Task ${k + 1}`)}</b><span className="shrink-0 text-xs text-text-secondary">{got}/{d.length}</span></span>
                <span aria-hidden="true" className="flex gap-1">{d.map((z, j) => <span key={j} className={`h-2 w-2 rounded-full ${z ? 'bg-accent' : 'bg-border'}`} />)}</span>
              </span>
            </button>); })}
          <button type="button" onClick={() => go(items.length)} aria-current={review ? 'step' : undefined}
            className={`min-h-[56px] shrink-0 rounded-xl px-4 text-sm font-bold cursor-pointer ${review ? 'border-2 border-accent bg-accent-soft' : 'border border-border bg-surface hover:bg-surface-2'}`}>✓ {answered}/{items.length}</button>
        </nav>
      </div>
      {review ? (
        <Card className="space-y-3">
          <p className="font-semibold">{T('Жауап берілген', 'Отвечено', 'Answered')}: {answered} / {items.length}</p>
          {answered < items.length && <p className="text-sm text-text-secondary">{T('Жауапсыз', 'Без ответа', 'Not answered')}: {items.map((y, k) => done(y) ? null : k + 1).filter(Boolean).join(', ')}. {T('Нөмірін басып, қайта оралуға болады.', 'Нажмите на номер, чтобы вернуться.', 'Click a number to go back.')}</p>}
          {err && <p role="alert" className="text-sm text-danger">{err}</p>}
          <button type="button" disabled={busy} onClick={() => { if (answered < items.length && !window.confirm(T(`${items.length - answered} сұраққа жауап жоқ. Жібересің бе?`, `Без ответа: ${items.length - answered}. Отправить?`, `${items.length - answered} not answered. Send anyway?`))) return; void send(); }}
            className="min-h-[48px] w-full rounded-xl bg-accent px-4 font-bold text-on-accent hover:bg-accent-hover disabled:opacity-50 cursor-pointer">{busy ? T('Жіберілуде…', 'Отправляется…', 'Sending…') : T('Емтиханды жіберу (бір-ақ рет)', 'Отправить экзамен (только один раз)', 'Send the exam (once only)')}</button>
        </Card>
      ) : x && (parts(x)
        ? <PartsTask key={x.i} v={x.s} value={ans[x.i] ?? ''} onChange={f => setAns(a => ({ ...a, [x.i]: f(a[x.i] ?? '') }))} storageKey={`${key}_${x.i}`} lang={lang} label={label} nav={nav} />
        : <Frame key={x.i} label={label} prompt={x.s.prompt || x.s.q} code={x.s.code} img={x.s.img} nav={nav} lang={lang}>
          {x.s.widget && <Suspense fallback={<Skeleton />}><LabWidget w={x.s.widget} lang={lang} /></Suspense>}
          {x.s.match ? <Match m={x.s.match} value={ans[x.i] ?? ''} onChange={v => setAns(a => ({ ...a, [x.i]: v }))} label={x.s.title} />
          : x.s.type === 'quiz' ? (
            <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={x.s.title}>
              {(x.s.options || []).map((o: string, j: number) => (
                <label key={j} className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 ${ans[x.i] === String(j) ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
                  <input type="radio" name={`q${x.i}`} checked={ans[x.i] === String(j)} onChange={() => setAns(a => ({ ...a, [x.i]: String(j) }))} /><b>{String.fromCharCode(65 + j)}.</b> {o}
                </label>))}
            </div>
          ) : <input className={inputCls} value={ans[x.i] ?? ''} onChange={e => setAns(a => ({ ...a, [x.i]: e.target.value }))} onKeyDown={e => { if (e.key === 'Enter') go(at + 1); }} placeholder={T('Жауабың', 'Твой ответ', 'Your answer')} aria-label={x.s.title} />}
        </Frame>)}
    </div>
  );
}

import { Match } from './Match';
import PartsTask, { Frame, workOf } from '../exam/PartsTask';
import { partAnswered, shortName } from '../exam/look';
import { partsDone, tokens as partTokens } from '../exam/parts';
import { cellsOf } from '../sheet/engine';
export { Match };
