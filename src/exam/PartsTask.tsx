// The student's side of a «parts» task in an exam: the question, its picture, the workspace (sheet, SQL or Python)
// and the parts. The work is kept as a JSON string (the exam's answer for this task); tokens are made on sending.
// Look (approved design, Dec 2026): «Еске сал» and the data table on the left, the task on the right; a test shows one
// question at a time, a matching task pairs items with a shared list, short answers sit in one list, SQL parts in tabs.
import React, { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Lightbulb, Play, RotateCcw } from 'lucide-react';
import type { SheetApi } from '../sheet/MiniSheet';
import { imgSrc, parseAnswer, type PartsView, type Work } from './parts';
import { isMatching, levelOf, parseTable, partAnswered, splitRecall, type Level, type TextTable } from './look';
import { runPy, warmPy } from '../utils/pyodide';
import { pick, type Lang } from '../lessons/lang';

const MiniSheet = lazy(() => import('../sheet/MiniSheet'));
const SqlBox = lazy(() => import('../sql/SqlBox'));
const L = (k: number) => String.fromCharCode(97 + k);
const inputCls = 'min-h-[44px] w-full rounded-lg border border-border bg-surface px-3 text-base outline-none focus:border-accent';

export function workOf(value: string): Work { return parseAnswer(value)?.w || { p: [] }; }
const pack = (w: Work) => JSON.stringify({ a: [], w });

export function TaskPicture({ src, alt, lang = 'kk' }: { src?: string; alt: string; lang?: Lang }) {
  const [big, setBig] = useState(false);
  if (!src) return null;
  return <button type="button" onClick={() => setBig(b => !b)} className="block w-full cursor-zoom-in" aria-label={big ? pick(lang, 'Суретті кішірейту', 'Уменьшить рисунок', 'Make the picture smaller') : pick(lang, 'Суретті үлкейту', 'Увеличить рисунок', 'Make the picture bigger')}>
    <img src={imgSrc(src)} alt={alt} className={`mx-auto rounded-lg border border-border bg-white ${big ? 'max-h-none w-full' : 'max-h-80 object-contain'}`} /></button>;
}

/* ---------- pieces of the look ---------- */

const LV_DOT: Record<Level, string> = { e: 'bg-success', m: 'bg-warning', h: 'bg-danger' };
const LV_BG: Record<Level, string> = { e: 'bg-success-soft', m: 'bg-warning-soft', h: 'bg-danger-soft' };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** The level and points of a part: a coloured chip instead of «(оңай) (1 балл)». */
export function LevelChip({ level, word, points, lang = 'kk' }: { level?: Level; word?: string; points?: number; lang?: Lang }) {
  return <span className="inline-flex flex-wrap items-center gap-2">
    {level && <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-text ${LV_BG[level]}`}><span aria-hidden="true" className={`h-2 w-2 rounded-full ${LV_DOT[level]}`} />{cap(word || '')}</span>}
    {points != null && <span className="whitespace-nowrap text-xs font-medium text-text-secondary">{points} {pick(lang, 'балл', points === 1 ? 'балл' : points! < 5 ? 'балла' : 'баллов', points === 1 ? 'mark' : 'marks')}</span>}
  </span>;
}

const Letter = ({ k, on }: { k: number; on?: boolean }) =>
  <span aria-hidden="true" className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-bold ${on ? 'bg-accent text-on-accent' : 'bg-surface-2 text-text-secondary'}`}>{L(k)}</span>;

function DataTable({ t }: { t: TextTable }) {
  const hl = t.bar && t.sheet ? { col: t.head.indexOf(t.bar.cell.replace(/\d+$/, '')), row: t.bar.cell.replace(/^[A-Z]+/, '') } : null;
  const hd = 'border-b border-border bg-surface-2 px-2 py-1.5 text-xs font-semibold text-text-secondary';
  return <div className="space-y-2">
    {t.bar && <p className="flex items-center gap-2 rounded-lg bg-surface-2 px-3 py-1.5 font-mono text-sm"><b className="text-accent">{t.bar.cell}</b><span className="text-text-muted">fx</span>{t.bar.formula}</p>}
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-sm">
        <thead><tr>{t.head.map((h, j) => <th key={j} scope="col" className={`${hd} ${t.sheet ? 'text-center' : 'text-left'}`}>{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i} className="border-b border-border last:border-0">{r.map((c, j) => {
          const num = c !== '' && !Number.isNaN(Number(c)), on = hl && j === hl.col && r[0] === hl.row;
          if (t.sheet && j === 0) return <th key={j} scope="row" className="w-8 bg-surface-2 px-2 py-1.5 text-center text-xs font-semibold text-text-secondary">{c}</th>;
          return <td key={j} className={`px-2 py-1.5 ${num ? 'text-right tabular-nums' : ''} ${t.sheet && i === 0 ? 'font-semibold' : ''} ${on ? 'bg-accent-soft font-bold outline outline-2 -outline-offset-2 outline-accent' : ''}`}>{c}</td>;
        })}</tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export interface Nav { prev?: () => void; next?: () => void; prevLabel: string; nextLabel: string }
export function NavBar({ nav }: { nav: Nav }) {
  return <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-4">
    <button type="button" disabled={!nav.prev} onClick={nav.prev} className="min-h-[48px] rounded-xl border border-border bg-surface px-4 font-semibold disabled:opacity-40 cursor-pointer hover:bg-surface-2">← {nav.prevLabel}</button>
    <button type="button" disabled={!nav.next} onClick={nav.next} className="min-h-[48px] rounded-xl bg-accent px-5 font-bold text-on-accent hover:bg-accent-hover disabled:opacity-40 cursor-pointer">{nav.nextLabel} →</button>
  </div>;
}

/** One task on screen: the note and the data on the left (stacked on a phone), the task with its buttons on the right. */
export function Frame({ label, prompt, code, img, aside, nav, children, lang = 'kk' }: { label: string; prompt?: string; code?: string; img?: string; aside?: ReactNode; nav: Nav; children: ReactNode; lang?: Lang }) {
  const { recall, text } = splitRecall(prompt || ''), t = code ? parseTable(code) : null;
  const side = !!(recall || t || aside);
  return (
    <div className={side ? 'grid items-start gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]' : ''}>
      {side && <aside className="space-y-3">
        {recall && <section className="space-y-1.5 rounded-2xl bg-warning-soft p-4">
          <h3 className="flex items-center gap-2 text-sm font-bold"><Lightbulb size={17} aria-hidden="true" />{pick(lang, 'Еске сал', 'Вспомни', 'Remember')}</h3>
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{recall}</p></section>}
        {t && <section className="rounded-2xl border border-border bg-surface p-3"><DataTable t={t} /></section>}
        {aside}
      </aside>}
      <section className="flex min-h-[420px] min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">{label}</p>
          {text && <p className="whitespace-pre-wrap text-text-secondary">{text}</p>}
        </div>
        {img && <TaskPicture src={img} alt={pick(lang, 'Тапсырманың суреті', 'Рисунок к заданию', 'Picture for the task')} lang={lang} />}
        {code && !t && <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2 p-3 font-mono text-sm">{code}</pre>}
        {children}
        <NavBar nav={nav} />
      </section>
    </div>
  );
}

/* ---------- the task ---------- */

export default function PartsTask({ v, value, onChange, storageKey, lang, label, nav = { prevLabel: 'Алдыңғы', nextLabel: 'Келесі' } }: { v: PartsView; value: string; onChange: (f: (old: string) => string) => void; storageKey: string; lang: Lang; label: string; nav?: Nav }) {
  const w = workOf(value);
  const T = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const Q = (k: number) => T(`${L(k)} сұрақ`, `вопрос ${L(k)}`, `question ${L(k)}`);
  const set = (f: (w: Work) => Work) => onChange(old => pack(f(workOf(old))));
  const setP = (k: number, x: string) => set(w => { const p = [...w.p]; while (p.length < v.parts.length) p.push(''); p[k] = x; return { ...w, p }; });
  const api = useRef<SheetApi | null>(null);
  // the sheet is the student's from the start; its cells reach the answer on every change
  const onSheet = () => { const d = api.current?.doc?.(); if (d) set(w => ({ ...w, cells: d.cells, fmt: Object.fromEntries(Object.entries(d.fmt).filter(([, f]) => f.b).map(([id]) => [id, { b: true }])), ...(d.rules?.length ? { rules: d.rules } : { rules: undefined }) })); };
  const [code, setCode] = useState(() => w.code ?? v.starter ?? '');
  const [out, setOut] = useState<{ ok: boolean; out: string } | null>(null), [running, setRunning] = useState(false);
  const [sub, setSub] = useState(0), [sel, setSel] = useState<number | null>(null);
  useEffect(() => { if (v.ws === 'py') warmPy(); }, [v.ws]);
  useEffect(() => { if (v.ws === 'py' && code !== (w.code ?? v.starter ?? '')) set(w => ({ ...w, code })); }, [code]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (v.ws === 'py' && w.code === undefined) set(w => ({ ...w, code: v.starter ?? '' })); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const run = async () => { setRunning(true); setOut(await runPy(code)); setRunning(false); };

  const parts = v.parts.map((p, k) => ({ ...p, ...levelOf(p.text), k, done: partAnswered(v, w, k) }));
  const n = parts.length, many = n > 1;
  const mode = isMatching(v) ? 'match' : v.ws === 'none' && parts.every(p => p.kind === 'choice') ? 'test'
    : v.ws === 'none' && parts.every(p => p.kind === 'text') ? 'short' : v.ws === 'sql' && many ? 'tabs' : v.ws === 'sheet' ? 'sheet' : 'list';
  // a test and SQL tabs go part by part: the buttons step through the parts before leaving the task
  const stepped = (mode === 'test' || mode === 'tabs') && many;
  const go = (k: number) => setSub(Math.max(0, Math.min(n - 1, k)));
  const navHere: Nav = !stepped ? nav : {
    prev: sub > 0 ? () => go(sub - 1) : nav.prev, prevLabel: sub > 0 ? Q(sub - 1) : nav.prevLabel,
    next: sub < n - 1 ? () => go(sub + 1) : nav.next, nextLabel: sub < n - 1 ? Q(sub + 1) : nav.nextLabel,
  };
  const subHead = (p: typeof parts[number]) => <div className="flex flex-wrap items-center gap-2">
    {many && <span className="text-sm font-bold">{T(`${L(p.k)} сұрақ`, `Вопрос ${L(p.k)}`, `Question ${L(p.k)}`)} <span className="font-normal text-text-secondary">· {T(`${n}-тен ${p.k + 1}-сі`, `${p.k + 1} из ${n}`, `${p.k + 1} of ${n}`)}</span></span>}
    <span className="flex-1" /><LevelChip level={p.level} word={p.word} points={p.points} lang={lang} /></div>;

  let aside: ReactNode = null, body: ReactNode;

  if (mode === 'test') {
    const p = parts[sub];
    if (many) aside = <nav aria-label={T('Сұрақтар', 'Вопросы', 'Questions')} className="space-y-1 rounded-2xl border border-border bg-surface p-2">
      <p className="px-2 py-1 text-xs font-bold text-text-secondary">{T(`${n} сұрақ · ${parts.filter(x => x.done).length} жауап берілді`, `Вопросов: ${n} · отвечено: ${parts.filter(x => x.done).length}`, `${n} questions · ${parts.filter(x => x.done).length} answered`)}</p>
      {parts.map(x => <button key={x.k} type="button" onClick={() => go(x.k)} aria-current={x.k === sub ? 'step' : undefined}
        className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border-2 px-2.5 py-1.5 text-left text-sm cursor-pointer ${x.k === sub ? 'border-accent bg-accent-soft' : 'border-transparent hover:bg-surface-2'}`}>
        <Letter k={x.k} on={x.done} /><span className="min-w-0 flex-1">{x.text}</span>
        {x.level && <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${LV_DOT[x.level]}`} />}<span className="sr-only">{x.done ? T('жауап бар', 'есть ответ', 'answered') : T('жауап жоқ', 'нет ответа', 'not answered')}</span></button>)}
    </nav>;
    body = <div key={sub} className="space-y-4">
      {subHead(p)}
      <h3 className="whitespace-pre-wrap text-2xl font-bold leading-snug sm:text-3xl">{p.text}</h3>
      <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={p.text}>
        {(p.options || []).map((o, j) => { const on = w.p[p.k] === String(j); return (
          <label key={j} className={`flex min-h-[64px] cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 ${on ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
            <input type="radio" className="sr-only" name={`${storageKey}-p${p.k}`} checked={on} onChange={() => setP(p.k, String(j))} />
            <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-extrabold ${on ? 'bg-accent text-on-accent' : 'bg-surface-2'}`}>{String.fromCharCode(65 + j)}</span>
            <span className="min-w-0 flex-1 text-lg font-semibold">{o}</span>{on && <Check size={18} aria-hidden="true" className="shrink-0 text-accent" />}
          </label>); })}
      </div>
      {many && <p className="text-sm text-text-secondary">{T('Жауапты кейін өзгертуге болады. Тізімнен кез келген сұраққа өтіңіз.', 'Ответ можно изменить позже. Из списка можно перейти к любому вопросу.', 'You can change an answer later. Use the list to go to any question.')}</p>}
    </div>;
  } else if (mode === 'match') {
    const opts = v.parts[0].options || [];
    const owner = (j: number) => parts.findIndex(x => w.p[x.k] === String(j));
    const pick = (j: number) => {
      const k = sel ?? parts.find(x => !x.done)?.k; if (k == null) return;
      set(old => { const p = [...old.p]; while (p.length < n) p.push(''); p.forEach((x, i) => { if (x === String(j)) p[i] = ''; }); p[k] = String(j); return { ...old, p };});
      const nextFree = parts.find(x => x.k !== k && !x.done && w.p[x.k] !== String(j));
      setSel(nextFree ? nextFree.k : null);
    };
    const long = opts.some(o => o.length > 6);
    body = <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,auto)]">
      <div className="space-y-2">
        <p className="text-xs font-bold text-text-secondary">{T('Сол жағын таңдаңыз, содан кейін оң жақтан жауабын басыңыз', 'Выберите слева, затем нажмите ответ справа', 'Choose an item on the left, then click its answer on the right')}</p>
        {parts.map(x => { const on = sel === x.k, j = w.p[x.k]; return (
          <div key={x.k} className={`flex flex-wrap items-center gap-3 rounded-2xl border-2 p-2.5 ${on ? 'border-accent bg-accent-soft' : 'border-border'}`}>
            <button type="button" onClick={() => setSel(on ? null : x.k)} aria-pressed={on} className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3 text-left cursor-pointer">
              <Letter k={x.k} /><span className="min-w-0 flex-1 font-mono font-semibold">{x.text}</span><LevelChip level={x.level} word={x.word} lang={lang} /></button>
            {j ? <button type="button" onClick={() => setP(x.k, '')} aria-label={`${L(x.k)}: ${opts[+j]}. ${T('Жұпты бұзу', 'Убрать пару', 'Remove the pair')}`} className="min-h-[44px] max-w-[220px] rounded-xl bg-accent px-3 text-left font-bold text-on-accent cursor-pointer">{opts[+j]}</button>
              : <span className={`grid min-h-[44px] min-w-[72px] place-items-center rounded-xl border-2 border-dashed px-3 text-sm font-semibold ${on ? 'border-accent text-accent' : 'border-border text-text-muted'}`}>{on ? T('таңда', 'выбери', 'pick') : '?'}</span>}
          </div>); })}
      </div>
      <div className="space-y-2 md:w-[260px]">
        <p className="text-xs font-bold text-text-secondary">{T('Жауаптар', 'Ответы', 'Answers')}</p>
        <div className={`grid gap-2 ${long ? '' : 'grid-cols-2'}`}>
          {opts.map((o, j) => { const by = owner(j); return (
            <button key={j} type="button" onClick={() => pick(j)} aria-label={`${o}${by >= 0 ? `, ${T(`${L(by)} сұрағына берілді`, `отдан вопросу ${L(by)}`, `given to question ${L(by)}`)}` : ''}`}
              className={`relative min-h-[52px] rounded-xl border-2 px-3 py-2 font-bold cursor-pointer ${long ? 'text-left text-sm' : 'text-xl'} ${by >= 0 ? 'border-border bg-surface-2 text-text-muted' : 'border-border bg-surface hover:border-accent'}`}>
              {o}{by >= 0 && <span className="absolute right-1.5 top-1 text-xs font-semibold text-text-secondary">→ {L(by)}</span>}</button>); })}
        </div>
        <p className="text-xs leading-relaxed text-text-secondary">{T('Қолданылған жауап сұр түске боялады. Жұпты бұзу үшін сол жақтағы жауапты қайта басыңыз.', 'Использованный ответ становится серым. Чтобы убрать пару, нажмите на ответ слева ещё раз.', 'A used answer turns grey. To remove a pair, click the answer on the left again.')}</p>
      </div>
    </div>;
  } else if (mode === 'short') {
    body = <ol className="space-y-2.5">{parts.map(x => (
      <li key={x.k} className="flex flex-wrap items-center gap-3 rounded-2xl border border-border p-3 sm:flex-nowrap">
        {many && <Letter k={x.k} on={x.done} />}
        <div className="min-w-0 flex-1 space-y-1.5"><label htmlFor={`${storageKey}-p${x.k}`} className="block whitespace-pre-wrap font-semibold">{x.text}</label><LevelChip level={x.level} word={x.word} points={x.points} lang={lang} /></div>
        <input id={`${storageKey}-p${x.k}`} className={`${inputCls} font-mono font-semibold sm:w-56`} value={w.p[x.k] ?? ''} onChange={e => setP(x.k, e.target.value)} placeholder={T('Жауап', 'Ответ', 'Answer')} />
      </li>))}</ol>;
  } else if (mode === 'sheet') {
    aside = <ol aria-label={T('Тапсырмалар', 'Задания', 'Tasks')} className="space-y-1.5 rounded-2xl border border-border bg-surface p-2">{parts.map(x => (
      <li key={x.k} className="flex items-start gap-2.5 rounded-xl border border-border p-2.5">
        {many && <Letter k={x.k} on={x.done} />}
        <div className="min-w-0 flex-1 space-y-1"><p className="whitespace-pre-wrap text-sm font-semibold">{x.cell ? x.text.replace(/^\s*\$?[A-Z]+\$?\d+(:\$?[A-Z]+\$?\d+)?\s*:\s*/i, '') : x.text}</p>
          <div className="flex flex-wrap items-center gap-2">{x.cell && <span className="rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-xs font-bold text-on-accent-soft">{x.bold ? T('қалың: ', 'жирный: ', 'bold: ') : x.rule ? T('шартты пішім: ', 'усл. формат: ', 'conditional: ') : ''}{x.cell}</span>}<LevelChip level={x.level} word={x.word} points={x.points} lang={lang} /></div>
          {x.kind === 'text' && <input className={inputCls} value={w.p[x.k] ?? ''} onChange={e => setP(x.k, e.target.value)} placeholder={T('Жауап', 'Ответ', 'Answer')} aria-label={T(`${L(x.k)} бөлімінің жауабы`, `Ответ на часть ${L(x.k)}`, `Answer to part ${L(x.k)}`)} />}
          {x.kind === 'choice' && <select className={inputCls} value={w.p[x.k] ?? ''} onChange={e => setP(x.k, e.target.value)} aria-label={T(`${L(x.k)} бөлімінің жауабы`, `Ответ на часть ${L(x.k)}`, `Answer to part ${L(x.k)}`)}><option value="">—</option>{(x.options || []).map((o, j) => <option key={j} value={String(j)}>{String.fromCharCode(65 + j)}. {o}</option>)}</select>}
        </div></li>))}</ol>;
    body = <div className="space-y-1">
      <p className="text-sm text-text-secondary">{T('Ұяшықты таңдап, формуланы (= белгісінен бастап) жазыңыз, Enter басыңыз. Жауап ұяшықтары сол жақта көрсетілген. Жұмысыңыз автоматты түрде сақталады.', 'Выберите ячейку, введите формулу (начиная со знака =) и нажмите Enter. Ячейки для ответов указаны слева. Работа сохраняется автоматически.', 'Select a cell, type the formula (starting with =) and press Enter. The answer cells are listed on the left. Your work is saved automatically.')}</p>
      <Suspense fallback={<p className="text-sm">{T('Кесте жүктелуде…', 'Таблица загружается…', 'Loading the spreadsheet…')}</p>}>
        <MiniSheet cfg={{ rows: v.grid?.rows, cols: v.grid?.cols, cells: v.grid?.cells, fmt: v.grid?.fmt as any }} storageKey={`${storageKey}:sheet`} lang={lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'kk'} apiRef={api} onChange={onSheet} />
      </Suspense>
    </div>;
  } else {
    // SQL in tabs (all mounted, so a query and its result stay when you switch) or a plain list (Python, mixed)
    const one = (x: typeof parts[number]) => <>
      {x.kind === 'text' && <input className={inputCls} value={w.p[x.k] ?? ''} onChange={e => setP(x.k, e.target.value)} placeholder={T('Жауабыңыз', 'Ваш ответ', 'Your answer')} aria-label={T(`${L(x.k)} бөлімінің жауабы`, `Ответ на часть ${L(x.k)}`, `Answer to part ${L(x.k)}`)} />}
      {x.kind === 'choice' && (
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={x.text}>
          {(x.options || []).map((o, j) => (
            <label key={j} className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 px-3 ${w.p[x.k] === String(j) ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
              <input type="radio" name={`${storageKey}-p${x.k}`} checked={w.p[x.k] === String(j)} onChange={() => setP(x.k, String(j))} /><b>{String.fromCharCode(65 + j)}.</b> {o}
            </label>))}
        </div>)}
      {x.kind === 'check' && v.ws === 'sheet' && <p className="text-sm text-text-secondary">{T('Жауапты кестедегі ұяшыққа жазыңыз:', 'Запишите ответ в ячейку таблицы:', 'Write the answer in the cell:')} <b className="font-mono text-text">{x.cell}</b></p>}
      {x.kind === 'check' && v.ws === 'py' && <p className="text-sm text-text-secondary">{T('Жоғарыдағы кодыңыз тексеріледі.', 'Проверяется ваш код выше.', 'Your code above is checked.')}</p>}
      {x.kind === 'check' && v.ws === 'sql' && (
        <Suspense fallback={<p className="text-sm">{T('Деректер қоры жүктелуде…', 'База данных загружается…', 'Loading the database…')}</p>}>
          <SqlBox cfg={{ setup: v.setup || '', start: x.start, ordered: x.ordered }} lang={lang} storageKey={`${storageKey}:q${x.k}`} onResult={r => { if (r) setP(x.k, r.sql); }} />
          {w.p[x.k] && <p className="text-xs text-text-secondary">{T('Жіберілетін сұраныс:', 'Будет отправлен запрос:', 'Query to send:')} <code className="font-mono">{w.p[x.k]}</code></p>}
        </Suspense>)}
    </>;
    body = <>
      {v.ws === 'py' && (
        <div className="space-y-2 rounded-xl border border-border bg-surface p-3">
          <label htmlFor={`${storageKey}-code`} className="text-sm font-semibold">{T('Python коды (бастапқы кодты толықтырыңыз)', 'Код Python (дополните начальный код)', 'Python code (complete the starter code)')}</label>
          <textarea id={`${storageKey}-code`} value={code} spellCheck={false} onChange={e => setCode(e.target.value)}
            onKeyDown={e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.currentTarget, a = t.selectionStart, b = t.selectionEnd; const n = code.slice(0, a) + '    ' + code.slice(b); setCode(n); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + 4; }); } if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); void run(); } }}
            className="h-56 w-full resize-y rounded-lg border border-border bg-bg p-3 font-mono text-sm leading-snug outline-none focus:border-accent" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => void run()} disabled={running} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-accent px-4 text-sm font-bold text-on-accent disabled:opacity-50 cursor-pointer"><Play size={15} aria-hidden="true" />{running ? T('Орындалуда…', 'Выполняется…', 'Running…') : T('Іске қосу', 'Запустить', 'Run')}</button>
            <button type="button" onClick={() => { if (window.confirm(T('Кодты бастапқы күйге қайтарасыз ба?', 'Вернуть начальный код?', 'Restore the starter code?'))) setCode(v.starter ?? ''); }} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border px-4 text-sm font-semibold cursor-pointer hover:bg-surface-2"><RotateCcw size={15} aria-hidden="true" />{T('Бастапқы код', 'Начальный код', 'Starter code')}</button>
            <span className="self-center text-xs text-text-secondary">Ctrl + Enter. {T('Код жібергенде өзі тексеріледі.', 'Код проверяется при отправке.', 'The code is checked when you send it.')}</span>
          </div>
          {out && <pre aria-live="polite" className={`max-h-56 overflow-auto rounded-lg p-3 font-mono text-sm ${out.ok ? 'bg-surface-2' : 'bg-danger-soft text-danger'}`}>{out.out || T('(ештеңе шықпады)', '(ничего не выведено)', '(no output)')}</pre>}
        </div>
      )}
      {mode === 'tabs' ? <>
        <div role="tablist" aria-label={T('Сұрақтар', 'Вопросы', 'Questions')} className="flex flex-wrap gap-2">{parts.map(x => (
          <button key={x.k} type="button" role="tab" aria-selected={x.k === sub} onClick={() => go(x.k)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 px-4 font-bold cursor-pointer ${x.k === sub ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
            {L(x.k)}<span aria-hidden="true" className={`h-2 w-2 rounded-full ${x.done ? 'bg-accent' : 'bg-border'}`} /><span className="sr-only">{x.done ? T('жауап бар', 'есть ответ', 'answered') : T('жауап жоқ', 'нет ответа', 'not answered')}</span></button>))}</div>
        {parts.map(x => <div key={x.k} role="tabpanel" hidden={x.k !== sub} className="space-y-3">
          {subHead(x)}<h3 className="whitespace-pre-wrap text-xl font-bold leading-snug">{x.text}</h3>{one(x)}</div>)}
      </> : <ol className="space-y-3">{parts.map(x => (
        <li key={x.k} className="space-y-2 rounded-2xl border border-border p-3">
          <div className="flex flex-wrap items-start gap-2">{many && <Letter k={x.k} on={x.done} />}<p className="min-w-0 flex-1 whitespace-pre-wrap font-semibold">{x.text}</p><LevelChip level={x.level} word={x.word} points={x.points} lang={lang} /></div>
          {one(x)}</li>))}</ol>}
    </>;
  }

  return <Frame label={label} prompt={v.prompt} code={v.code} img={v.img} aside={aside} nav={navHere} lang={lang}>{body}</Frame>;
}
