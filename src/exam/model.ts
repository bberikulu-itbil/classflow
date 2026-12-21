// An exam (БЖБ/ТЖБ) as the builder edits it, and its slides: tests become `qvariants` (069), short answers and matching
// become `xvariants` + `xtext` (073). Each task has 1–4 variants; a student gets one per task (cf_qvariant).
// The builder's own copy lives in cf_lessons.plan.exam, so the teacher can reopen and edit it.

import type { PartView, PartSol, PartsView, Ws } from './parts';
export type Kind = 'quiz' | 'short' | 'match' | 'parts';
/** A part of a «parts» task as the teacher edits it: what the student sees + the teacher's solution (accept / answer / ref). */
export type BPart = PartView & PartSol;
export interface Var { q: string; options: string[]; answer: number; accept: string; left: string[]; right: string[]; why: string; /** a picture-widget from a code-built exam (a circuit): kept, not edited */ widget?: object; /** a table or code shown under the question, monospace */ code?: string;
  /** a picture under the question (a URL, or a path in the site's public folder) */ img?: string;
  /** «parts» tasks: the workspace, its start (sheet rows «A|B|C», SQL tables, starter code), the teacher's code solution, the parts and their computed keys */
  ws?: Ws; grid?: string; setup?: string; starter?: string; solution?: string; parts?: BPart[]; keys?: string[][] }
export interface Task { kind: Kind; title: string; points: number; vars: Var[]; /** the variant template, kept to make new variants later */ gen?: import('./gen').Gen }
export interface Exam { title: string; minutes: number; tasks: Task[] }

export const KIND: Record<Kind, string> = { quiz: 'Тест (бір жауап)', short: 'Қысқа жауап', match: 'Сәйкестендіру', parts: 'Бөлімдері бар (кесте, SQL, Python)' };
export const WS: Record<Ws, string> = { none: 'Тек жазбаша', sheet: 'Электрондық кесте', sql: 'SQL деректер қоры', py: 'Python коды' };
export const blankPart = (ws: Ws = 'none'): BPart => ({ kind: ws === 'none' ? 'text' : 'check', text: '', points: 1, ...(ws === 'sheet' ? { cell: '', fn: '' } : {}) });
export const blankVar = (k: Kind): Var => ({ q: '', options: k === 'quiz' ? ['', '', '', ''] : [], answer: 0, accept: '', left: k === 'match' ? ['', '', ''] : [], right: k === 'match' ? ['', '', ''] : [], why: '', ...(k === 'parts' ? { ws: 'none' as Ws, parts: [blankPart()] } : {}) });
export const blankTask = (k: Kind, n: number): Task => ({ kind: k, title: `${n}-тапсырма`, points: k === 'match' ? 3 : k === 'short' ? 2 : 1, vars: [blankVar(k)] });
/** A «parts» task is worth the sum of its parts (of the first variant; all variants should match). */
export const partsPoints = (v: Var) => (v.parts || []).reduce((a, p) => a + (Number(p.points) || 0), 0);

/** Sheet start from text: one row per line, cells split by «|» or a tab. */
export function gridOf(text?: string): PartsView['grid'] {
  const lines = (text || '').replace(/\r/g, '').split('\n'); while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const cells: Record<string, string> = {}; let w = 0;
  lines.forEach((ln, r) => ln.split(/\t|\|/).forEach((x, c) => { w = Math.max(w, c + 1); if (x.trim()) cells[String.fromCharCode(65 + c) + (r + 1)] = x.trim(); }));
  return { rows: Math.max(12, lines.length + 6), cols: Math.min(12, Math.max(8, w + 3)), cells };
}
/** What the student sees of a «parts» variant. */
export const partsView = (v: Var): PartsView => ({
  prompt: v.q.trim(), ...(v.img?.trim() ? { img: v.img.trim() } : {}), ...(v.code?.trim() ? { code: v.code } : {}), ws: v.ws || 'none',
  ...(v.ws === 'sheet' ? { grid: gridOf(v.grid) } : {}), ...(v.ws === 'sql' ? { setup: v.setup || '' } : {}), ...(v.ws === 'py' ? { starter: v.starter || '' } : {}),
  parts: (v.parts || []).map(p => { const o: any = { kind: p.kind, text: p.text.trim(), points: Math.max(0, Math.round(Number(p.points) || 0)) };
    if (p.kind === 'choice') o.options = (p.options || []).map(x => x.trim());
    if (p.kind === 'check' && v.ws === 'sheet') { o.cell = (p.cell || '').trim().toUpperCase(); if (p.bold) o.bold = true; else if (p.rule) o.rule = true; else if (p.fn !== undefined) o.fn = p.fn.trim().toUpperCase(); }
    if (p.kind === 'check' && v.ws === 'sql') { if (p.start) o.start = p.start; if (p.ordered) o.ordered = true; }
    if (p.kind === 'check' && v.ws === 'py' && p.check?.trim()) o.check = p.check;
    return o; }),
});
/** How many different papers the variants make (product over the tasks). */
export const papers = (e: Exam) => e.tasks.reduce((a, t) => a * Math.max(1, t.vars.length), 1);
/** The chance that two of n students get the very same paper. */
export const clash = (e: Exam, n: number) => { const P = papers(e); let ok = 1; for (let k = 1; k < n; k++) ok *= Math.max(0, 1 - k / P); return 1 - ok; };
export const total = (e: Exam) => e.tasks.reduce((a, t) => a + (Number(t.points) || 0), 0);
const L = (i: number) => String.fromCharCode(65 + i);

/** Accepted answers are separated by «;» or new lines, but a «;» inside brackets belongs to a formula: =IF(B2>=70;"Өтті";"Өтпеді"). */
export function splitAccept(s: string): string[] {
  const out: string[] = []; let cur = '', depth = 0, quote = false;
  for (const ch of s) {
    if (ch === '"') quote = !quote;
    else if (!quote && ch === '(') depth++;
    else if (!quote && ch === ')') depth = Math.max(0, depth - 1);
    if ((ch === '\n' || (ch === ';' && depth === 0)) && !quote) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.map(x => x.trim()).filter(Boolean);
}

/** The right column a student sees: rotated by one more place in each variant, so the key is never 'ABC'. */
export const shuffled = (right: string[], vi: number) => right.map((_, j) => right[(j + vi + 1) % right.length]);
const keyOf = (right: string[], vi: number) => { const r = shuffled(right, vi); return right.map((_, i) => L(r.indexOf(right[i]))).join(''); };

/** What is missing, task by task; empty = ready to save. */
export function problems(e: Exam): string[] {
  const out: string[] = [];
  if (!e.title.trim()) out.push('Емтиханның атауы жоқ');
  if (!e.tasks.length) out.push('Бірде-бір тапсырма жоқ');
  e.tasks.forEach((t, i) => t.vars.forEach((v, j) => {
    const at = `${i + 1}-тапсырма, ${L(j)} нұсқа`;
    if (!v.q.trim()) out.push(`${at}: сұрақ жазылмаған`);
    if (t.kind === 'quiz') {
      const o = v.options.map(x => x.trim()).filter(Boolean);
      if (o.length < 2) out.push(`${at}: кемінде 2 жауап нұсқасы керек`);
      else if (new Set(o).size !== o.length) out.push(`${at}: жауап нұсқалары қайталанады`);
      if (!v.options[v.answer]?.trim()) out.push(`${at}: дұрыс жауап белгіленбеген`);
    }
    if (t.kind === 'short' && !v.accept.trim()) out.push(`${at}: дұрыс жауап жазылмаған`);
    if (t.kind === 'parts') {
      if (!v.parts?.length) out.push(`${at}: бірде-бір бөлім жоқ`);
      (v.parts || []).forEach((p, k) => {
        const pa = `${at}, ${k + 1}-бөлім`;
        if (!p.text.trim()) out.push(`${pa}: сұрақ жазылмаған`);
        if (p.kind === 'text' && !(p.accept || '').trim()) out.push(`${pa}: дұрыс жауап жазылмаған`);
        if (p.kind === 'choice' && (p.options || []).filter(x => x.trim()).length < 2) out.push(`${pa}: кемінде 2 жауап нұсқасы керек`);
        if (p.kind === 'check' && v.ws === 'sheet' && !(p.cell || '').trim()) out.push(`${pa}: тексерілетін ұяшық жазылмаған`);
        if (p.kind === 'check' && v.ws === 'sheet' && !p.bold && !(p.ref || '').trim() && !v.keys?.[k]?.[0]) out.push(`${pa}: дұрыс формула жазылмаған`);
        if (p.kind === 'check' && v.ws === 'sql' && !(p.ref || '').trim() && !v.keys?.[k]?.[0]) out.push(`${pa}: дұрыс сұраныс жазылмаған`);
        if (p.kind === 'check' && v.ws === 'none') out.push(`${pa}: тексеру үшін кесте, SQL немесе Python таңдаңыз`);
      });
      if (v.ws === 'py' && (v.parts || []).some(p => p.kind === 'check') && !(v.solution || '').trim() && !v.keys?.length) out.push(`${at}: мұғалімнің дұрыс коды жазылмаған`);
    }
    if (t.kind === 'match') {
      const n = v.left.filter((x, k) => x.trim() && v.right[k]?.trim()).length;
      if (n < 2) out.push(`${at}: кемінде 2 толық жұп керек`);
      if (new Set(v.right.map(x => x.trim()).filter(Boolean)).size !== v.right.filter(x => x.trim()).length) out.push(`${at}: оң жақтағы мәндер қайталанбауы керек`);
    }
  }));
  return out;
}

export function toSlides(e: Exam): any[] {
  return e.tasks.map(t => {
    const base = { pageType: 'interactive', kind: 'check', title: t.title.trim() || 'Тапсырма', prompt: '', points: Math.max(1, Math.round(Number(t.points) || 1)) };
    if (t.kind === 'quiz') {
      const vs = t.vars.map(v => { const o = v.options.map(x => x.trim()); const keep = o.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
        return { prompt: v.q.trim(), options: keep.map(i => o[i]), answer: Math.max(0, keep.indexOf(v.answer)), explanation: v.why.trim() }; });
      return { ...base, type: 'quiz', templateId: 'single-choice', qvariants: vs, qtext: vs.map(v => ({ prompt: v.prompt, options: v.options })), explanation: vs[0].explanation };
    }
    if (t.kind === 'short') {
      return { ...base, type: 'task', templateId: 'short', xvariants: t.vars.map(v => ({ accept: splitAccept(v.accept), explanation: v.why.trim() })), xtext: t.vars.map(v => ({ prompt: v.q.trim(), ...(v.img?.trim() ? { img: v.img.trim() } : {}), ...(v.widget ? { widget: v.widget } : {}), ...(v.code?.trim() ? { code: v.code } : {}) })) };
    }
    if (t.kind === 'parts') {
      // the key (`keys`) is computed by withKeys() before saving: text parts from the teacher's list, checks from the solution
      return { ...base, type: 'task', templateId: 'parts', points: Math.max(1, partsPoints(t.vars[0])),
        xvariants: t.vars.map(v => ({ parts: (v.parts || []).map((p, k) => ({ accept: v.keys?.[k] || [], pts: Math.max(0, Math.round(Number(p.points) || 0)) })), explanation: v.why.trim() })),
        xtext: t.vars.map(partsView) };
    }
    const pairs = t.vars.map(v => v.left.map((l, k) => [l.trim(), (v.right[k] || '').trim()]).filter(([l, r]) => l && r));
    return {
      ...base, type: 'task', templateId: 'matching', partial: true,
      xvariants: pairs.map((p, vi) => ({ accept: [keyOf(p.map(x => x[1]), vi)], explanation: t.vars[vi].why.trim() || p.map(([l, r]) => `${l} → ${r}`).join('; ') })),
      xtext: pairs.map((p, vi) => ({ prompt: t.vars[vi].q.trim(), ...(t.vars[vi].img?.trim() ? { img: t.vars[vi].img!.trim() } : {}), ...(t.vars[vi].code?.trim() ? { code: t.vars[vi].code } : {}), match: { left: p.map(x => x[0]), right: shuffled(p.map(x => x[1]), vi) } })),
    };
  });
}

/** Back from slides (an exam built in code or before the builder): tests, short answers and matching; other pages are skipped. */
export function fromSlides(title: string, slides: any[], minutes = 40): Exam {
  const tasks: Task[] = [];
  for (const s of slides || []) {
    const v0 = (q: string): Var => ({ ...blankVar('short'), q });
    if (s?.type === 'quiz') {
      const qv = Array.isArray(s.qvariants) && s.qvariants.length ? s.qvariants : [{ prompt: s.prompt, options: s.options || [], answer: s.answer ?? 0, explanation: s.explanation }];
      tasks.push({ kind: 'quiz', title: s.title || '', points: s.points || 1, vars: qv.map((v: any) => ({ ...v0(v.prompt || ''), options: [...(v.options || [])], answer: v.answer ?? 0, why: v.explanation || '' })) });
    } else if (s?.type === 'task' && s.templateId === 'parts' && Array.isArray(s.xvariants)) {
      // no solutions in the slides: the computed keys are kept as they are
      tasks.push({ kind: 'parts', title: s.title || '', points: s.points || 1, vars: s.xvariants.map((xv: any, i: number) => { const tx = s.xtext?.[i] || {};
        return { ...v0(tx.prompt || ''), img: tx.img, code: tx.code, ws: tx.ws || 'none', why: xv.explanation || '', setup: tx.setup, starter: tx.starter,
          grid: tx.grid ? Object.entries(tx.grid.cells || {}).reduce((rows: string[][], [id, x]) => { const m = /^([A-Z])(\d+)$/.exec(id); if (m) { const r = +m[2] - 1, c = m[1].charCodeAt(0) - 65; (rows[r] ||= [])[c] = String(x); } return rows; }, []).map(r => Array.from(r || [], x => x ?? '').join('|')).join('\n') : undefined,
          parts: (tx.parts || []).map((p: any, k: number) => ({ ...p, accept: p.kind === 'text' ? (xv.parts?.[k]?.accept || []).join('; ') : undefined, answer: p.kind === 'choice' ? +(xv.parts?.[k]?.accept?.[0] ?? 0) : undefined })),
          keys: (xv.parts || []).map((p: any) => p.accept || []) }; }) });
    } else if (s?.type === 'task' && Array.isArray(s.xvariants)) {
      const m = s.xtext?.[0]?.match;
      tasks.push({
        kind: m ? 'match' : 'short', title: s.title || '', points: s.points || 1,
        vars: s.xvariants.map((xv: any, i: number) => {
          const tx = s.xtext?.[i] || {}, v = { ...v0(tx.prompt || ''), ...(tx.img ? { img: tx.img } : {}), ...(tx.widget ? { widget: tx.widget } : {}), ...(tx.code ? { code: tx.code } : {}) };
          if (!tx.match) return { ...v, accept: (xv.accept || []).join('; '), why: xv.explanation || '' };
          const key: string = xv.accept?.[0] || '';
          return { ...v, left: [...tx.match.left], right: tx.match.left.map((_: string, k: number) => tx.match.right[key.charCodeAt(k) - 65] ?? ''), why: xv.explanation || '' };
        }),
      });
    }
  }
  return { title, minutes, tasks };
}

/** Computes the keys of every «parts» task from the teacher's solutions (sheet formulas, SQL, Python). A check part with no
 *  solution keeps the key it had. Returns the exam with keys and the list of parts whose key could not be computed. */
export async function withKeys(e: Exam, eng: import('./parts').Engines): Promise<{ exam: Exam; bad: string[] }> {
  const { keyOf } = await import('./parts');
  const bad: string[] = [];
  const tasks = await Promise.all(e.tasks.map(async (t, i) => t.kind !== 'parts' ? t : { ...t, points: partsPoints(t.vars[0]), vars: await Promise.all(t.vars.map(async (v, j) => {
    const parts = (v.parts || []).map(p => p.kind === 'choice' ? { ...p, accept: undefined } : p);
    const view = partsView({ ...v, parts });
    const k = await keyOf(view, parts.map(p => ({ accept: p.accept, answer: p.answer, ref: p.ref })), v.solution, eng);
    const keys = k.map((x, n) => { const p = parts[n];
      if (p.kind === 'choice') return [String(p.answer ?? 0)];
      if (p.kind === 'check' && !(v.ws === 'sheet' && p.bold) && !(p.ref || '').trim() && !(v.ws === 'py' && (v.solution || '').trim())) return v.keys?.[n] || [];
      return x; });
    keys.forEach((x, n) => { const p = parts[n]; if (p.kind === 'check' && (!x[0] || x[0].startsWith('✗') || x[0].includes('#') || (v.ws === 'sheet' && p.bold && x[0] !== '1') || (v.ws === 'sheet' && p.rule && !x[0].includes('1')))) bad.push(`${i + 1}-тапсырма, ${L(j)} нұсқа, ${n + 1}-бөлім`); });
    return { ...v, keys };
  })) }));
  return { exam: { ...e, tasks }, bad };
}
