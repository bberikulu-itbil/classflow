// The dialog every live lesson passes through before it starts: which class, how many groups, and the rules.
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Play, X } from 'lucide-react';
import { Button } from '../ui';
import { loadClasses } from '../journal/store';
import { getPrefs, type Rules } from '../prefs';
import { RULE_DEFS } from './rules';

export interface StartChoice { classId: string; groups: number; rules: Rules; keep: boolean }
const MODE_OPTS = [{ id: 'demo', name: 'Демо (сақталмайды)' }, { id: 'guest', name: 'Қонақ' }];

function StartDialog({ classId, groups, done }: { classId: string; groups: number; done: (c: StartChoice | null) => void }) {
  const [classes, setClasses] = useState<{ id: string; name: string }[] | null>(null);
  const [keep, setKeep] = useState(false), [cls, setCls] = useState(classId), [n, setN] = useState(groups), [rules, setRules] = useState<Rules>({ ...getPrefs().rules });
  useEffect(() => { loadClasses().then(setClasses, () => setClasses([])); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && done(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [done]);
  const chip = (on: boolean) => `min-h-[40px] rounded-full px-3.5 text-sm font-semibold cursor-pointer ${on ? 'bg-accent text-on-accent' : 'border border-border bg-surface-2 text-text hover:bg-surface'}`;
  // «өз бетімен» covers looking back, so the two are not offered together
  const shown = RULE_DEFS.filter(r => !(rules.self && r.key === 'nav'));
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-3" onClick={e => e.target === e.currentTarget && done(null)}>
      <div role="dialog" aria-modal="true" aria-labelledby="start-title" data-testid="start-dialog" style={{ maxHeight: "92vh" }} className="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-surface text-text shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <h2 id="start-title" className="flex-1 text-lg font-bold">Сабақты бастау</h2>
          <button type="button" aria-label="Жабу" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-surface-2" onClick={() => done(null)}><X size={20} /></button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-secondary">Сынып</h3>
            <div className="flex flex-wrap gap-2">
              {classes === null ? <span className="text-sm text-text-muted">Жүктелуде...</span>
                : [...classes, ...MODE_OPTS].map(c => <button key={c.id} type="button" aria-pressed={cls === c.id} className={chip(cls === c.id)} onClick={() => setCls(c.id)}>{c.name}</button>)}
            </div>
          </section>
          <section className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-text-secondary">Топ саны</h3>
            <input type="number" min={1} max={8} value={n} aria-label="Топ саны" onChange={e => setN(Math.min(8, Math.max(1, +e.target.value || 1)))} className="h-10 w-20 rounded-md border border-border-input bg-surface px-2" />
          </section>
          <label className="flex cursor-pointer items-start gap-2 text-sm">
            <input type="checkbox" checked={keep} onChange={e => setKeep(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
            <span><b>Ашық сабақтарды жаппау</b><span className="block text-xs text-text-secondary">Екі сабақ қатар ашық тұрады: тапсырманы бітірген оқушы бірінші сабақтан шығып, осы сабаққа кіреді.</span></span>
          </label>
          <section>
            <h3 className="mb-2 text-sm font-semibold text-text-secondary">Ережелер</h3>
            <div className="space-y-1.5">
              {shown.map(r => {
                const on = rules[r.key];
                return (
                  <button key={r.key} type="button" role="switch" aria-checked={on} onClick={() => setRules(x => ({ ...x, [r.key]: !on }))}
                    className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3 py-2 text-left cursor-pointer ${on ? 'border-success/40 bg-success-soft' : 'border-border bg-surface hover:bg-surface-2'}`}>
                    <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${on ? 'bg-success text-white' : 'bg-surface-2 text-text-secondary'}`}><r.icon size={18} /></span>
                    <span className="min-w-0 flex-1"><b className="block text-sm font-semibold">{r.name}</b><span className="text-xs text-text-secondary">{r.hint}</span></span>
                    <span aria-hidden="true" className={`flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 ${on ? 'justify-end bg-success' : 'justify-start bg-text-muted'}`}><span className="h-5 w-5 rounded-full bg-white" /></span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
        <div className="flex gap-2 border-t border-border p-3">
          <Button variant="secondary" className="flex-1" onClick={() => done(null)}>Болдырмау</Button>
          <Button variant="success" className="flex-[2]" disabled={!cls} onClick={() => done({ classId: cls, groups: n, rules, keep })}><Play size={16} aria-hidden="true" />Бастау</Button>
        </div>
      </div>
    </div>
  );
}

/** Shows the start dialog; resolves with the teacher's choice, or null when it was closed. */
export function askStart(classId: string, groups: number): Promise<StartChoice | null> {
  return new Promise(resolve => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const done = (c: StartChoice | null) => { root.unmount(); host.remove(); resolve(c); };
    root.render(<StartDialog classId={classId} groups={groups} done={done} />);
  });
}
