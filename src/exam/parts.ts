// A task of several parts (templateId 'parts'): written answers, test choices and checks against a workspace —
// a spreadsheet (a formula in a cell), an SQL database (a query) or Python (code with a starter). One slide, one answer:
// the student's browser turns the work into one token per part, the server compares each token with the variant's key
// (xvariants[v].parts[k].accept) and gives that part's points. The key is computed the same way from the teacher's solution.
import { evaluator, cellsOf, shiftFormula, parseAddr, matches, literal, type Cells } from '../sheet/engine';
import type { CondRule } from '../sheet/format';
import { answerOf, fnv, type Row } from '../sql/canon';

export type Ws = 'none' | 'sheet' | 'sql' | 'py';
export type PartKind = 'text' | 'choice' | 'check';

/** What the student sees of a part (in xtext). Nothing here gives the answer away. */
export interface PartView {
  kind: PartKind; text: string; points: number;
  options?: string[];
  /** sheet: the cells checked (a range); `fn`: functions the formula must use (an entry with «$», like $F$2, is a reference it must contain); `bold`: the cells must be bold instead;
   *  `rule`: which of the cells a conditional formatting rule paints (any colour) */
  cell?: string; fn?: string; bold?: boolean; rule?: boolean;
  /** sql: the query box starts with this; `ordered`: row order counts */
  start?: string; ordered?: boolean;
  /** py: code run after the student's program (its output is compared); empty = the program's own output */
  check?: string;
}
/** What the student sees of the whole task variant. */
export interface PartsView { prompt: string; img?: string; code?: string; ws: Ws; grid?: { rows: number; cols: number; cells: Cells; fmt?: Record<string, { b?: boolean }> }; setup?: string; starter?: string; parts: PartView[] }
/** The work a student sends: one entry per part (typed text, option index, SQL query), the sheet and the code. */
export interface Work { p: string[]; cells?: Cells; fmt?: Record<string, { b?: boolean }>; rules?: CondRule[]; code?: string }
/** What goes to the server: tokens per part + the work (shown to the teacher). Sent as a JSON string. */
export interface Answer { a: string[]; w: Work }

export interface Engines { sql: (setup: string, query: string) => Promise<Row[] | null>; py: (code: string) => Promise<string> }

export const imgSrc = (u?: string) => !u ? '' : /^(https?:|data:|\/)/.test(u) ? u : `${(import.meta as any).env?.BASE_URL ?? './'}${u}`;

export const normOut = (x: string) => String(x || '').replace(/\r/g, '').replace(/[ \t]+(?=\n|$)/g, '').replace(/^[ \n\t]+|[ \n\t]+$/g, '');
const num = (x: string) => (x.trim() !== '' && !Number.isNaN(Number(x)) ? String(+Number(x).toFixed(2)) : x.trim());

/** The student's program, its own output thrown away, then the check code (whose output is what counts). */
export const pyProgram = (code: string, check?: string) => !check?.trim() ? code
  : `import sys as _s, io as _io\n_o = _s.stdout\n_s.stdout = _io.StringIO()\ntry:\n    exec(compile(${JSON.stringify(code)}, 'main.py', 'exec'))\nexcept BaseException as _e:\n    _s.stdout = _o\n    print('Қате:', type(_e).__name__)\nfinally:\n    _s.stdout = _o\n${check}`;

/** A sheet check: the values of the cells, '✗…' if a cell has no formula or the formula lacks a required function. */
export function sheetToken(cells: Cells, fmt: Record<string, { b?: boolean }> | undefined, p: PartView, rules: CondRule[] = []): string {
  const ids = cellsOf((p.cell || '').toUpperCase());
  if (p.bold) return ids.length && ids.every(id => fmt?.[id]?.b) ? '1' : '0';
  const get = evaluator(cells);
  if (p.rule) return ids.map(id => painted(rules, get, id) ? '1' : '0').join('');
  const fns = (p.fn || '').toUpperCase().split(/[,\s]+/).filter(Boolean);
  const bad = ids.some(id => { const raw = (cells[id] || '').trim().toUpperCase(); return p.fn !== undefined && (!raw.startsWith('=') || fns.some(f => !raw.replace(/\s/g, '').includes(f.includes('$') ? f : f + '('))); });
  const vals = ids.map(id => num(get(id))).join(',');
  return (bad ? '✗' : '') + vals;
}

/** Does a conditional formatting rule paint this cell (as MiniSheet draws it: a colour scale paints every number of its range)? */
function painted(rules: CondRule[], get: (id: string) => string, id: string): boolean {
  const g = get(id); if (g === '') return false;
  return rules.some(r => cellsOf(r.range.toUpperCase()).includes(id) && (r.op === 'scale' ? typeof literal(g) === 'number' : matches(literal(g), r.op + r.v)));
}

/** One token per part, from the work. The same function scores the student (in their browser) and makes the key (from the solution). */
export async function tokens(v: PartsView, w: Work, eng: Engines): Promise<string[]> {
  const out: string[] = [];
  for (let k = 0; k < v.parts.length; k++) {
    const p = v.parts[k], typed = w.p[k] ?? '';
    if (p.kind !== 'check') { out.push(typed.trim()); continue; }
    if (v.ws === 'sheet') out.push(sheetToken(w.cells || {}, w.fmt, p, w.rules));
    else if (v.ws === 'sql') { const rows = typed.trim() ? await eng.sql(v.setup || '', typed) : null; out.push(rows ? answerOf(rows, p.ordered) : ''); }
    else if (v.ws === 'py') out.push((w.code || '').trim() ? fnv(normOut(await eng.py(pyProgram(w.code || '', p.check)))) : '');
    else out.push(typed.trim());
  }
  return out;
}

/** The teacher's solution of one variant: reference formulas (filled over the range), queries, code. */
export interface PartSol { accept?: string; answer?: number; ref?: string }
export function solutionWork(v: PartsView, sol: PartSol[], code?: string): Work {
  const cells: Cells = { ...(v.grid?.cells || {}) }, fmt: Record<string, { b?: boolean }> = { ...(v.grid?.fmt || {}) }, rules: CondRule[] = [];
  v.parts.forEach((p, k) => {
    if (p.kind !== 'check' || v.ws !== 'sheet') return;
    const ids = cellsOf((p.cell || '').toUpperCase()), f = sol[k]?.ref?.trim() || '';
    if (p.bold) { ids.forEach(id => { fmt[id] = { ...fmt[id], b: true }; }); return; }
    // a rule part's solution is the condition, like «>10000»
    if (p.rule) { const m = /^(<=|>=|<>|<|>|=)(.+)$/.exec(f); if (m) rules.push({ id: `k${k}`, range: p.cell || '', op: m[1] as CondRule['op'], v: m[2].trim(), bg: '#22c55e' }); return; }
    const top = parseAddr(ids[0] || '');
    ids.forEach(id => { const q = parseAddr(id)!; cells[id] = top && f.startsWith('=') ? shiftFormula(f, q[0] - top[0], q[1] - top[1]) : f; });
  });
  return { p: v.parts.map((p, k) => p.kind === 'choice' ? String(sol[k]?.answer ?? 0) : p.kind === 'text' ? '' : sol[k]?.ref || ''), cells, fmt, rules, code };
}

/** The key of one variant: accepted tokens per part. Text parts take the teacher's list («;»-separated). */
export async function keyOf(v: PartsView, sol: PartSol[], code: string | undefined, eng: Engines): Promise<string[][]> {
  const t = await tokens(v, solutionWork(v, sol, code), eng);
  return v.parts.map((p, k) => p.kind === 'text' ? (sol[k]?.accept || '').split(/\s*;\s*|\n/).map(x => x.trim()).filter(Boolean) : [t[k]]);
}

const N = (x: string) => x.trim().toLowerCase().replace(/ /g, '');
/** Score like the server (cf_exam_submit, migration 106). */
export function scoreParts(xv: { parts: { accept: string[]; pts: number }[] }, a: string[]) {
  const per = xv.parts.map((p, k) => (p.accept || []).some(x => N(x) === N(a[k] ?? '')) ? p.pts : 0);
  return { per, got: per.reduce((s, x) => s + x, 0), max: xv.parts.reduce((s, p) => s + p.pts, 0) };
}

export const parseAnswer = (s: string): Answer | null => { try { const x = JSON.parse(s); return x && Array.isArray(x.a) && x.w ? x : null; } catch { return null; } };
/** Is every part answered (for the "answered" counter)? */
export const partsDone = (v: PartsView, s: string) => {
  const x = parseAnswer(s); if (!x) return false;
  return v.parts.every((p, k) => p.kind === 'check' && v.ws === 'sheet' ? true : p.kind === 'check' && v.ws === 'py' ? !!x.w.code?.trim() : (x.w.p[k] ?? '').trim() !== '');
};
