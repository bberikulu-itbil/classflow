// The builder's editor of one variant of a «parts» task: the workspace (sheet / SQL / Python) and its parts,
// each with the teacher's solution. The keys are computed from the solutions when the exam is saved.
import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { WS, blankPart, type BPart, type Var } from './model';
import type { Ws } from './parts';

const inp = 'w-full rounded-lg border border-border-input bg-surface px-3 py-2 text-sm';
const lab = 'block text-xs font-bold text-text-secondary';
const L = (k: number) => String.fromCharCode(97 + k);

export function PartsEditor({ v, setV, name }: { v: Var; setV: (p: Partial<Var>) => void; name: string }) {
  const ws: Ws = v.ws || 'none', parts = v.parts || [];
  const setP = (k: number, p: Partial<BPart>) => setV({ parts: parts.map((x, j) => (j === k ? { ...x, ...p } : x)) });
  return (
    <div className="space-y-3">
      <label className={lab}>Жұмыс алаңы
        <select className={inp + ' mt-1 !w-auto'} value={ws} onChange={x => setV({ ws: x.target.value as Ws })}>
          {(Object.keys(WS) as Ws[]).map(k => <option key={k} value={k}>{WS[k]}</option>)}</select></label>
      {ws === 'sheet' && <label className={lab}>Кестенің бастапқы деректері<span className="font-normal text-text-muted"> · әр жол бөлек, ұяшықтар «|» арқылы: Оқушы|Сынып|1-тур</span>
        <textarea rows={6} className={inp + ' mt-1 font-mono'} value={v.grid || ''} onChange={x => setV({ grid: x.target.value })} /></label>}
      {ws === 'sql' && <label className={lab}>Кестелер (CREATE TABLE және INSERT)<span className="font-normal text-text-muted"> · оқушының әр сұранысы осы кестелерде орындалады</span>
        <textarea rows={6} className={inp + ' mt-1 font-mono'} value={v.setup || ''} onChange={x => setV({ setup: x.target.value })} /></label>}
      {ws === 'py' && <>
        <label className={lab}>Оқушыға берілетін бастапқы код<textarea rows={6} className={inp + ' mt-1 font-mono'} value={v.starter || ''} onChange={x => setV({ starter: x.target.value })} /></label>
        <label className={lab}>Мұғалімнің дұрыс коды<span className="font-normal text-text-muted"> · оқушыға көрінбейді, кілт осыдан есептеледі</span>
          <textarea rows={6} className={inp + ' mt-1 font-mono border-success'} value={v.solution || ''} onChange={x => setV({ solution: x.target.value })} /></label>
      </>}

      <fieldset className="space-y-2"><legend className="text-xs font-bold text-text-secondary">Бөлімдер · әрқайсысының өз балы бар, тапсырманың балы — олардың қосындысы</legend>
        {parts.map((p, k) => (
          <div key={k} className="space-y-2 rounded-xl border border-border p-2.5">
            <div className="flex flex-wrap items-end gap-2">
              <b className="pb-2 text-sm">{L(k)})</b>
              <label className={lab + ' flex-[1_1_220px]'}>Сұрағы<input className={inp + ' mt-1'} value={p.text} onChange={x => setP(k, { text: x.target.value })} /></label>
              <label className={lab}>Түрі<select className={inp + ' mt-1 !w-auto'} value={p.kind} onChange={x => setP(k, { kind: x.target.value as BPart['kind'], ...(x.target.value === 'choice' && !p.options ? { options: ['', '', ''], answer: 0 } : {}) })}>
                <option value="text">Жазбаша жауап</option><option value="choice">Нұсқа таңдау</option>{ws !== 'none' && <option value="check">{ws === 'sheet' ? 'Кестеден тексеру' : ws === 'sql' ? 'SQL сұранысы' : 'Кодты тексеру'}</option>}</select></label>
              <label className={lab}>Балл<input type="number" min={0} max={20} className={inp + ' mt-1 !w-20'} value={p.points} onChange={x => setP(k, { points: +x.target.value })} /></label>
              <button type="button" aria-label={`${L(k)} бөлімін өшіру`} disabled={parts.length < 2} onClick={() => setV({ parts: parts.filter((_, j) => j !== k) })} className="grid h-10 w-10 place-items-center rounded-lg border border-border text-danger disabled:opacity-30"><Trash2 size={15} /></button>
            </div>
            {p.kind === 'text' && <label className={lab}>Дұрыс жауап<span className="font-normal text-text-muted"> · бірнеше болса «;» арқылы, бос орын мен әріп өлшемі есептелмейді</span><input className={inp + ' mt-1 border-success'} value={p.accept || ''} onChange={x => setP(k, { accept: x.target.value })} /></label>}
            {p.kind === 'choice' && <div className="space-y-1.5">{(p.options || []).map((o, j) => (
              <div key={j} className={`flex items-center gap-2 rounded-lg border p-1 ${p.answer === j ? 'border-success bg-success-soft' : 'border-border'}`}>
                <label className="flex min-h-[36px] items-center gap-1 px-1 text-sm font-bold"><input type="radio" name={`${name}-p${k}`} checked={p.answer === j} onChange={() => setP(k, { answer: j })} aria-label={`${String.fromCharCode(65 + j)} — дұрыс`} />{String.fromCharCode(65 + j)}</label>
                <input className={inp} value={o} onChange={x => setP(k, { options: (p.options || []).map((y, n) => (n === j ? x.target.value : y)) })} aria-label={`${String.fromCharCode(65 + j)} нұсқа`} /></div>))}
              {(p.options || []).length < 6 && <button type="button" onClick={() => setP(k, { options: [...(p.options || []), ''] })} className="text-sm font-semibold text-violet-800">+ нұсқа</button>}</div>}
            {p.kind === 'check' && ws === 'sheet' && <div className="flex flex-wrap items-end gap-2">
              <label className={lab}>Ұяшық(тар)<input className={inp + ' mt-1 !w-28 font-mono'} value={p.cell || ''} placeholder="E2:E7" onChange={x => setP(k, { cell: x.target.value })} /></label>
              <label className="flex min-h-[40px] items-center gap-1 text-sm"><input type="checkbox" checked={!!p.bold} onChange={x => setP(k, { bold: x.target.checked })} />Қалың қаріпті тексеру</label>
              {!p.bold && <>
                <label className={lab + ' flex-[1_1_200px]'}>Дұрыс формула (бірінші ұяшыққа, қалғанына өзі созылады)<input className={inp + ' mt-1 font-mono border-success'} value={p.ref || ''} placeholder="=SUM(C2:D2)" onChange={x => setP(k, { ref: x.target.value })} /></label>
                <label className={lab}>Міндетті функция<input className={inp + ' mt-1 !w-36 font-mono'} value={p.fn ?? ''} placeholder="SUM" onChange={x => setP(k, { fn: x.target.value })} /></label>
              </>}
            </div>}
            {p.kind === 'check' && ws === 'sql' && <div className="space-y-1">
              <label className={lab}>Дұрыс сұраныс<span className="font-normal text-text-muted"> · оқушының сұранысы осы сұраныстың нәтижесімен салыстырылады</span><textarea rows={2} className={inp + ' mt-1 font-mono border-success'} value={p.ref || ''} onChange={x => setP(k, { ref: x.target.value })} /></label>
              <label className="flex items-center gap-1 text-sm"><input type="checkbox" checked={!!p.ordered} onChange={x => setP(k, { ordered: x.target.checked })} />Жолдардың реті маңызды (ORDER BY)</label>
            </div>}
            {p.kind === 'check' && ws === 'py' && <label className={lab}>Тексеру коды<span className="font-normal text-text-muted"> · оқушының кодынан кейін орындалады, мысалы print(power(2, 10)). Бос болса, бағдарламаның өз нәтижесі салыстырылады</span>
              <textarea rows={2} className={inp + ' mt-1 font-mono'} value={p.check || ''} onChange={x => setP(k, { check: x.target.value })} /></label>}
          </div>))}
        <button type="button" onClick={() => setV({ parts: [...parts, blankPart(ws)] })} className="flex min-h-[40px] items-center gap-1 text-sm font-semibold text-violet-800"><Plus size={14} aria-hidden="true" />Бөлім қосу</button>
      </fieldset>
    </div>
  );
}
