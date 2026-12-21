// How an exam task is shown to the student: the «Еске сал» note split from the instruction, the level taken out of a
// part's text, a text table (| … |) turned into rows, and which parts are answered. Presentation only: no data changes.
import { cellsOf } from '../sheet/engine';
import type { PartView, PartsView, Work } from './parts';

export type Level = 'e' | 'm' | 'h';

const RECALL = /^\s*(Еске\s+сал|Вспомни(?:те)?|Напоминание|Recall|Remember)\s*[.:!]?\s*/i;
/** «Еске сал. …\n\nInstruction» → the note and the instruction. No note: everything is the instruction. */
export function splitRecall(prompt: string): { recall: string; text: string } {
  const m = prompt.match(RECALL);
  if (!m) return { recall: '', text: prompt.trim() };
  const rest = prompt.slice(m[0].length), i = rest.indexOf('\n\n');
  return i < 0 ? { recall: rest.trim(), text: '' } : { recall: rest.slice(0, i).trim(), text: rest.slice(i + 2).trim() };
}

const LV: Record<string, Level> = { оңай: 'e', орташа: 'm', қиын: 'h', легко: 'e', лёгкий: 'e', легкий: 'e', лёгкая: 'e', легкая: 'e', средне: 'm', средний: 'm', средняя: 'm', сложно: 'h', сложный: 'h', сложная: 'h', easy: 'e', medium: 'm', hard: 'h' };
/** «Question? (орташа)» → the question, the level and its word as written. */
export function levelOf(text: string): { text: string; level?: Level; word?: string } {
  const m = text.match(/\s*\(([^()]+)\)\s*$/), w = m?.[1].trim().toLowerCase();
  return m && w && LV[w] ? { text: text.slice(0, m.index).trim(), level: LV[w], word: m[1].trim() } : { text };
}

export interface TextTable { head: string[]; rows: string[][]; sheet: boolean; bar?: { cell: string; formula: string } }
/** A table typed as text («A | B» lines, «---+---» rules) → cells. `sheet`: the first column is row numbers under an empty corner. */
export function parseTable(code: string): TextTable | null {
  const lines = code.replace(/\r/g, '').split('\n');
  const first = lines.findIndex(l => l.includes('|'));
  if (first < 0) return null;
  const before = lines.slice(0, first).map(l => l.trim()).filter(Boolean);
  const bm = before.length === 1 ? before[0].match(/^([A-Z]+\d+)\s+fx\s+(.+)$/i) : null;
  if (before.length && !bm) return null;
  const body = lines.slice(first).filter(l => l.trim() && !/^[\s\-+|=]+$/.test(l));
  if (body.length < 2 || body.some(l => !l.includes('|'))) return null;
  let rows = body.map(l => l.split('|').map(c => c.trim()));
  if (rows.every(r => r[r.length - 1] === '') && rows.some(r => r.length > 2)) rows = rows.map(r => r.slice(0, -1)); // «… | Құны |» ends with an empty cell
  const n = Math.max(...rows.map(r => r.length));
  rows = rows.map(r => [...r, ...Array(n - r.length).fill('')]);
  return { head: rows[0], rows: rows.slice(1), sheet: rows[0][0] === '', bar: bm ? { cell: bm[1].toUpperCase(), formula: bm[2].trim() } : undefined };
}

/** Test parts that all offer the same list are a matching task: each left item takes one answer from the shared list. */
export const isMatching = (v: PartsView) => v.ws === 'none' && v.parts.length > 1 && v.parts.every(p => p.kind === 'choice' && JSON.stringify(p.options) === JSON.stringify(v.parts[0].options));

/** Is this part answered (the dots of the progress bar)? */
export function partAnswered(v: PartsView, w: Work, k: number): boolean {
  const p: PartView = v.parts[k];
  if (p.kind === 'check' && v.ws === 'sheet') {
    const ids = cellsOf((p.cell || '').toUpperCase());
    if (p.rule) return !!w.rules?.some(r => r.range.trim()); // shortcut: any rule counts as answered, its range is not compared
    return ids.length > 0 && ids.every(id => p.bold ? !!w.fmt?.[id]?.b : !!(w.cells?.[id] || '').trim());
  }
  if (p.kind === 'check' && v.ws === 'py') return !!w.code?.trim();
  return (w.p[k] ?? '').trim() !== '';
}

/** «1-тапсырма. Тест» → «Тест» (the step's name). */
export const shortName = (title: string) => (title || '').replace(/^\s*\d+\s*[-–]?\s*(тапсырма|задание|task)\s*[.:]?\s*/i, '').replace(/\s+(тапсырма|задание|task)$/i, '').trim() || title;
