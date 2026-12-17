// The student's side of a «parts» task in an exam: the question, its picture, the workspace (sheet, SQL or Python)
// and one answer field per part. The work is kept as a JSON string (the exam's answer for this task); tokens are made on sending.
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import type { SheetApi } from '../sheet/MiniSheet';
import { imgSrc, parseAnswer, type PartsView, type Work } from './parts';
import { runPy, warmPy } from '../utils/pyodide';
import type { Lang } from '../lessons/lang';

const MiniSheet = lazy(() => import('../sheet/MiniSheet'));
const SqlBox = lazy(() => import('../sql/SqlBox'));
const L = (k: number) => String.fromCharCode(97 + k);
const inputCls = 'min-h-[44px] w-full rounded-lg border border-border bg-surface px-3 text-base outline-none focus:border-accent';

export function workOf(value: string): Work { return parseAnswer(value)?.w || { p: [] }; }
const pack = (w: Work) => JSON.stringify({ a: [], w });

export function TaskPicture({ src, alt }: { src?: string; alt: string }) {
  const [big, setBig] = useState(false);
  if (!src) return null;
  return <button type="button" onClick={() => setBig(b => !b)} className="block w-full cursor-zoom-in" aria-label={big ? 'Суретті кішірейту' : 'Суретті үлкейту'}>
    <img src={imgSrc(src)} alt={alt} className={`mx-auto rounded-lg border border-border bg-white ${big ? 'max-h-none w-full' : 'max-h-80 object-contain'}`} /></button>;
}

export default function PartsTask({ v, value, onChange, storageKey, lang }: { v: PartsView; value: string; onChange: (f: (old: string) => string) => void; storageKey: string; lang: Lang }) {
  const w = workOf(value);
  const set = (f: (w: Work) => Work) => onChange(old => pack(f(workOf(old))));
  const setP = (k: number, x: string) => set(w => { const p = [...w.p]; while (p.length < v.parts.length) p.push(''); p[k] = x; return { ...w, p }; });
  const api = useRef<SheetApi | null>(null);
  // the sheet is the student's from the start; its cells reach the answer on every change
  const onSheet = () => { const d = api.current?.doc?.(); if (d) set(w => ({ ...w, cells: d.cells, fmt: Object.fromEntries(Object.entries(d.fmt).filter(([, f]) => f.b).map(([id]) => [id, { b: true }])) })); };
  const [code, setCode] = useState(() => w.code ?? v.starter ?? '');
  const [out, setOut] = useState<{ ok: boolean; out: string } | null>(null), [running, setRunning] = useState(false);
  useEffect(() => { if (v.ws === 'py') warmPy(); }, [v.ws]);
  useEffect(() => { if (v.ws === 'py' && code !== (w.code ?? v.starter ?? '')) set(w => ({ ...w, code })); }, [code]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (v.ws === 'py' && w.code === undefined) set(w => ({ ...w, code: v.starter ?? '' })); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const run = async () => { setRunning(true); setOut(await runPy(code)); setRunning(false); };

  return (
    <div className="space-y-3">
      {v.img && <TaskPicture src={v.img} alt="Тапсырманың суреті" />}
      {v.code && <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2 p-3 font-mono text-sm">{v.code}</pre>}
      {v.ws === 'sheet' && (
        <div className="space-y-1">
          <p className="text-sm text-text-secondary">Кестеде жұмыс істеңіз: ұяшықты таңдап, мәнді немесе формуланы (= белгісінен бастап) жазыңыз, Enter басыңыз. Жұмысыңыз автоматты түрде сақталады.</p>
          <Suspense fallback={<p className="text-sm">Кесте жүктелуде…</p>}>
            <MiniSheet cfg={{ rows: v.grid?.rows, cols: v.grid?.cols, cells: v.grid?.cells, fmt: v.grid?.fmt as any }} storageKey={`${storageKey}:sheet`} lang={lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'kk'} apiRef={api} onChange={onSheet} />
          </Suspense>
        </div>
      )}
      {v.ws === 'py' && (
        <div className="space-y-2 rounded-xl border border-border bg-surface p-3">
          <label htmlFor={`${storageKey}-code`} className="text-sm font-semibold">Python коды (бастапқы кодты толықтырыңыз)</label>
          <textarea id={`${storageKey}-code`} value={code} spellCheck={false} onChange={e => setCode(e.target.value)}
            onKeyDown={e => { if (e.key === 'Tab') { e.preventDefault(); const t = e.currentTarget, a = t.selectionStart, b = t.selectionEnd; const n = code.slice(0, a) + '    ' + code.slice(b); setCode(n); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = a + 4; }); } if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); void run(); } }}
            className="h-56 w-full resize-y rounded-lg border border-border bg-bg p-3 font-mono text-sm leading-snug outline-none focus:border-accent" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => void run()} disabled={running} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-accent px-4 text-sm font-bold text-on-accent disabled:opacity-50 cursor-pointer"><Play size={15} aria-hidden="true" />{running ? 'Орындалуда…' : 'Іске қосу'}</button>
            <button type="button" onClick={() => { if (window.confirm('Кодты бастапқы күйге қайтарасыз ба?')) setCode(v.starter ?? ''); }} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border px-4 text-sm font-semibold cursor-pointer hover:bg-surface-2"><RotateCcw size={15} aria-hidden="true" />Бастапқы код</button>
            <span className="self-center text-xs text-text-secondary">Ctrl + Enter. Код жібергенде өзі тексеріледі.</span>
          </div>
          {out && <pre aria-live="polite" className={`max-h-56 overflow-auto rounded-lg p-3 font-mono text-sm ${out.ok ? 'bg-surface-2' : 'bg-danger-soft text-danger'}`}>{out.out || '(ештеңе шықпады)'}</pre>}
        </div>
      )}
      <ol className="space-y-3">
        {v.parts.map((p, k) => (
          <li key={k} className="space-y-1.5 rounded-xl border border-border p-3">
            <p className="whitespace-pre-wrap font-semibold">{v.parts.length > 1 ? `${L(k)}) ` : ''}{p.text} <span className="text-xs font-normal text-text-muted">({p.points} балл)</span></p>
            {p.kind === 'text' && <input className={inputCls} value={w.p[k] ?? ''} onChange={e => setP(k, e.target.value)} placeholder="Жауабыңыз" aria-label={`${L(k)} бөлімінің жауабы`} />}
            {p.kind === 'choice' && (
              <div className="grid gap-1.5" role="radiogroup" aria-label={p.text}>
                {(p.options || []).map((o, j) => (
                  <label key={j} className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3 ${w.p[k] === String(j) ? 'border-accent bg-accent-soft' : 'border-border hover:bg-surface-2'}`}>
                    <input type="radio" name={`${storageKey}-p${k}`} checked={w.p[k] === String(j)} onChange={() => setP(k, String(j))} />{String.fromCharCode(65 + j)}. {o}
                  </label>))}
              </div>)}
            {p.kind === 'check' && v.ws === 'sheet' && <p className="text-sm text-text-secondary">{p.bold ? <>Кестеде <b className="font-mono text-text">{p.cell}</b> ұяшықтарын қалың (B) етіңіз.</> : <>Жауапты кестедегі <b className="font-mono text-text">{p.cell}</b> {(p.cell || '').includes(':') ? 'ұяшықтарына' : 'ұяшығына'} {p.fn !== undefined ? 'формуламен' : ''} жазыңыз.</>}</p>}
            {p.kind === 'check' && v.ws === 'py' && <p className="text-sm text-text-secondary">Жоғарыдағы кодыңыз тексеріледі.</p>}
            {p.kind === 'check' && v.ws === 'sql' && (
              <Suspense fallback={<p className="text-sm">Деректер қоры жүктелуде…</p>}>
                <p className="text-sm text-text-secondary">Сұранысты жазып, «Орындау» батырмасын басыңыз. Соңғы орындалған сұраныс жіберіледі.</p>
                <SqlBox cfg={{ setup: v.setup || '', start: p.start, ordered: p.ordered }} lang={lang} storageKey={`${storageKey}:q${k}`} onResult={r => { if (r) setP(k, r.sql); }} />
                {w.p[k] && <p className="text-xs text-text-secondary">Жіберілетін сұраныс: <code className="font-mono">{w.p[k]}</code></p>}
              </Suspense>)}
          </li>))}
      </ol>
    </div>
  );
}
