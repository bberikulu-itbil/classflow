import React, { useEffect, useRef, useState } from 'react';
import { CheckCheck, Lightbulb, Play, Send } from 'lucide-react';
import { IoPanes, ExamplesTable, type Out } from '../components/CodeIO';
import { norm, runPy, sha256, warmPy } from '../utils/pyodide';
import { Button } from '../ui';
import type { ActivityView } from './types';

interface Row { ok: boolean; label: string; hidden: boolean; input: string; want: string | null; got: string }

export interface IdeProps {
  activity: ActivityView; initial: string; readOnly?: boolean; canSubmit: boolean;
  onEdit?: (code: string, pasted: number, typed: number) => void;
  onSubmit: (code: string, passed: number | null, total: number | null) => Promise<void>;
}

export function HomeworkIDE({ activity, initial, readOnly, canSubmit, onEdit, onSubmit }: IdeProps) {
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState<string>(activity.checks.find(c => !c.hidden && c.out != null)?.input || '');
  const [cons, setCons] = useState<Out>(null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [summary, setSummary] = useState('');
  const [busy, setBusy] = useState(false);
  const [hints, setHints] = useState(0);
  const [tab, setTab] = useState<'task' | 'code' | 'out'>('code');
  const pendingPaste = useRef(0);
  const checks = activity.checks;
  const hs = activity.content.hints || [];

  useEffect(() => { setCode(initial); }, [initial]);
  useEffect(() => { warmPy(); }, []);

  const edit = (next: string) => {
    const inserted = next.length - code.length, p = Math.min(pendingPaste.current, Math.max(0, inserted));
    pendingPaste.current = 0;
    setCode(next);
    onEdit?.(next, p, Math.max(0, inserted - p));
  };

  const run = async () => {
    setBusy(true); setTab('out'); setCons(null);
    const r = await runPy(code, stdin.replace(/\\n/g, '\n'));
    setCons({ ok: r.ok, text: r.out || '(шығыс жоқ)' }); setBusy(false);
  };

  const check = async (): Promise<{ passed: number; total: number } | null> => {
    if (!checks.length) { setRows(null); setSummary('Бұл тапсырмада автотест жоқ, мұғалім өзі бағалайды.'); return null; }
    setBusy(true); setTab('out'); setSummary('⏳ Тексерілуде...'); setRows(null);
    const out: Row[] = []; let passed = 0;
    let stuck = false;
    for (const c of checks) {
      const r = stuck ? { ok: false, out: '⏱ Алдыңғы тест тоқтап қалды', timedOut: true } : await runPy(code, c.input);
      if (r.timedOut) stuck = true;
      const ok = r.ok && (await sha256(c.s + norm(r.out))) === c.h;
      if (ok) passed++;
      out.push({ ok, label: c.label || (c.hidden ? 'Жасырын тест' : 'Тест'), hidden: c.hidden, input: c.input, want: c.out, got: norm(r.out).slice(0, 300) });
    }
    setRows(out); setSummary(passed === checks.length ? `🎉 Барлық тест өтті (${passed}/${checks.length})` : `${passed}/${checks.length} тест өтті`);
    setBusy(false);
    return { passed, total: checks.length };
  };

  const send = async () => {
    const r = await check();
    if (activity.require_pass && (!r || r.passed < r.total)) { setSummary('Тапсыру үшін барлық тест өтуі керек.'); return; }
    setBusy(true);
    try { await onSubmit(code, r ? r.passed : null, r ? r.total : null); } catch (e) { setSummary((e as Error).message); } finally { setBusy(false); }
  };

  const show = (t: typeof tab) => (tab === t ? 'flex' : 'hidden') + ' md:flex';
  const tabBtn = (t: typeof tab, label: string) => (
    <button role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
      className={`flex-1 min-h-[44px] text-sm font-semibold rounded-md cursor-pointer ${tab === t ? 'bg-accent text-on-accent' : 'bg-surface-2 text-text'}`}>{label}</button>
  );

  return (
    <div>
      <div role="tablist" className="flex gap-1 mb-2 md:hidden">{tabBtn('task', 'Тапсырма')}{tabBtn('code', 'Код')}{tabBtn('out', 'Input / Output')}</div>
      <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border border-border rounded-lg overflow-hidden bg-surface">
        <section aria-label="Тапсырма" className={`${show('task')} flex-col gap-3 p-4`}>
          <h2 className="text-xl font-semibold break-words">{activity.title}</h2>
          {activity.content.prompt && <p className="whitespace-pre-wrap break-words">{activity.content.prompt}</p>}
          {checks.some(c => !c.hidden && c.out != null) && (
            <div className="space-y-1.5"><div className="text-sm font-semibold text-text-secondary">Мысалдар</div>
              <ExamplesTable rows={checks.filter(c => !c.hidden && c.out != null).slice(0, 3).map(c => ({ input: c.input, out: c.out as string }))} onUse={v => { setStdin(v); setTab('out'); }} />
            </div>
          )}
          {hs.length > 0 && (
            <div className="space-y-2">
              <Button variant="secondary" disabled={hints >= hs.length} onClick={() => setHints(hints + 1)}><Lightbulb size={16} aria-hidden="true" />Кеңес ({hints}/{hs.length})</Button>
              {hs.slice(0, hints).map((h, i) => <div key={i} className="p-2 rounded-md bg-info-soft text-accent text-sm"><Lightbulb size={14} aria-hidden="true" className="inline -mt-0.5 mr-1" />{i + 1}. {h}</div>)}
            </div>
          )}
        </section>
        <section className="flex flex-col min-w-0 md:border-l border-border">
          <div className="flex gap-2 p-2 flex-wrap items-center bg-code-gutter-bg">
            <button type="button" disabled={busy} onClick={run} aria-label="Іске қосу" title="Іске қосу: Input-пен бір рет орындау" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-sm font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 bg-emerald-600 text-white hover:bg-emerald-500"><Play size={16} aria-hidden="true" className="fill-current" /><span className="hidden sm:inline">Іске қосу</span></button>
            <button type="button" disabled={busy} onClick={check} aria-label="Тексеру" title="Тексеру: барлық тесттен өткізу" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-sm font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 border border-code-gutter-text text-code-text hover:bg-code-bg"><CheckCheck size={16} aria-hidden="true" /><span className="hidden sm:inline">Тексеру</span></button>
            {!readOnly && <button type="button" disabled={busy || !canSubmit} onClick={send} aria-label="Тексеру және тапсыру" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-sm font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 bg-accent text-on-accent hover:opacity-90" title={canSubmit ? 'Тексеріп, мұғалімге тапсыру' : 'Тапсыру мүмкін емес'}><Send size={16} aria-hidden="true" /><span className="hidden sm:inline">Тапсыру</span></button>}
            <span className="text-xs text-code-gutter-text ml-auto">main.py</span>
          </div>
          <div className={`${show('code')} flex-col md:flex`}>
            <label htmlFor="hw-code" className="sr-only">Python коды</label>
            <textarea id="hw-code" value={code} readOnly={readOnly} spellCheck={false} wrap="off"
              onPaste={e => { pendingPaste.current = e.clipboardData.getData('text').length; }}
              onChange={e => edit(e.target.value)}
              className="w-full min-h-[16rem] bg-code-bg text-code-text font-mono text-sm leading-6 p-3 resize-y" />
          </div>
          <div className={`${show('out')} flex-col md:flex`}>
            <IoPanes input={stdin} setInput={setStdin} out={cons} busy={busy} />
            <div className="p-2 space-y-1 text-sm">
              {summary && <div className="font-semibold">{summary}</div>}
              {rows?.map((r, i) => (
                <div key={i} className={`p-2 rounded-sm ${r.ok ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'}`}>
                  {r.ok ? '✓ ' : '✗ '}{r.label}: {r.ok ? 'өтті' : 'өтпеді'}
                  {!r.ok && !r.hidden && <pre className="text-xs mt-1 whitespace-pre-wrap font-mono">{`Кіріс: ${r.input || '—'}\nКүтілген: ${r.want}\nСенікі: ${r.got}`}</pre>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
