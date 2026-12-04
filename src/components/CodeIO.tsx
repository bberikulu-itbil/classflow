// Input / Output of the code editors (task IDE in Widgets.tsx and the runnable example in sims/CppSims.tsx), and the examples table of a task.
import { ArrowDownToLine, Keyboard, Loader2, TerminalSquare } from 'lucide-react';
import { pick, type Lang } from '../lessons/lang';

export type Out = { ok: boolean; text: string } | null;

/** Two panes side by side: what input() / cin reads, and what the program printed. */
export function IoPanes({ input, setInput, out, busy, cpp, lang = 'kk' }: { input: string; setInput: (v: string) => void; out: Out; busy: boolean; cpp?: boolean; lang?: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const head = 'flex items-center gap-2 border-b border-slate-800 bg-[#111C33] px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-300';
  return (
    <div className="grid border-t border-slate-800 md:grid-cols-2">
      <label className="flex min-w-0 flex-col md:border-r md:border-slate-800">
        <span className={head}><Keyboard size={15} aria-hidden="true" className="text-sky-300" />Input<span className="font-medium normal-case tracking-normal text-slate-500">· {cpp ? t('cin оқиды', 'читает cin', 'read by cin') : t('input() оқиды', 'читает input()', 'read by input()')}</span></span>
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={4} spellCheck={false}
          placeholder={t('Әр мән жаңа жолда…', 'Каждое значение с новой строки…', 'One value per line…')}
          className="min-h-[6.5rem] flex-1 resize-y bg-[#0B1220] p-3 font-mono text-sm leading-6 text-[#E2E8F5] outline-none placeholder:text-slate-600 focus:bg-[#0E1830]" />
      </label>
      <div className="flex min-w-0 flex-col">
        <div className={head}><TerminalSquare size={15} aria-hidden="true" className="text-emerald-300" />Output
          <span className="ml-auto font-medium normal-case tracking-normal" aria-live="polite">
            {busy ? <span className="inline-flex items-center gap-1 text-amber-300"><Loader2 size={13} className="animate-spin" aria-hidden="true" />{t('орындалуда', 'выполняется', 'running')}</span>
              : out ? (out.ok ? <span className="text-emerald-300">✓ {t('орындалды', 'выполнено', 'done')}</span> : <span className="text-red-300">✗ {t('қате', 'ошибка', 'error')}</span>) : null}
          </span>
        </div>
        <pre className={`min-h-[6.5rem] max-h-56 flex-1 overflow-auto whitespace-pre-wrap bg-black p-3 font-mono text-sm leading-6 ${out ? (out.ok ? 'text-[#E2E8F5]' : 'text-red-300') : 'text-slate-600'}`}>
          {out ? out.text : t('Іске қосқанда нәтиже осында шығады', 'Здесь появится вывод программы', 'The program output appears here')}
        </pre>
      </div>
    </div>
  );
}

/** The visible tests of a task as an Input | Output table; the arrow copies a row's input into the editor's Input. */
export function ExamplesTable({ rows, onUse, lang = 'kk' }: { rows: { input?: string; out: string }[]; onUse?: (input: string) => void; lang?: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  if (!rows.length) return null;
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{t('Мысалдар', 'Примеры', 'Examples')}</caption>
        <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-text-secondary">
          <tr><th scope="col" className="w-8 px-2 py-2 text-center">#</th><th scope="col" className="px-3 py-2">Input</th><th scope="col" className="px-3 py-2">Output</th>{onUse && <th scope="col" className="w-10"><span className="sr-only">{t('Кіріске қою', 'В ввод', 'Use as input')}</span></th>}</tr>
        </thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i} className="border-t border-border align-top">
            <td className="px-2 py-2 text-center text-xs text-text-muted">{i + 1}</td>
            <td className="border-l border-border bg-surface px-3 py-2"><pre className="whitespace-pre-wrap font-mono text-text">{r.input || '—'}</pre></td>
            <td className="border-l border-border bg-surface-2 px-3 py-2"><pre className="whitespace-pre-wrap font-mono font-semibold text-success">{r.out}</pre></td>
            {onUse && <td className="border-l border-border text-center"><button type="button" onClick={() => onUse(r.input || '')} aria-label={t(`${i + 1}-мысалдың кірісін Input-қа қою`, `Вставить ввод примера ${i + 1}`, `Put example ${i + 1} into Input`)} title={t('Input-қа қою', 'В ввод', 'Use as input')}
              className="m-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-text-secondary hover:bg-surface-2 hover:text-text"><ArrowDownToLine size={16} aria-hidden="true" /></button></td>}
          </tr>))}</tbody>
      </table>
    </div>
  );
}
