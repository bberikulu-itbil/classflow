// Python's dict rules in JavaScript, for the 3.6 simulation (PySims.tsx, kind 'pydict').
// Keys and values are whole numbers or strings; insertion order is kept, as in Python 3.7+.
// Checked against CPython by replica/unit/pydict.test.mjs.
import { repr } from './pystr';

export type K = string | number;
export type Dict = [K, K][];
export type Op = 'set' | 'get' | 'getd' | 'item' | 'in' | 'del' | 'pop' | 'keys' | 'values' | 'items' | 'len';
export const OPS: Op[] = ['item', 'set', 'in', 'get', 'getd', 'del', 'pop', 'keys', 'values', 'items', 'len'];

/** What the user typed: a whole number stays a number, anything else is a string (quotes around it are dropped). */
export const val = (s: string): K => { const x = s.trim(); return /^-?\d{1,9}$/.test(x) ? Number(x) : x.replace(/^(['"])(.*)\1$/, '$2'); };
const same = (a: K, b: K) => typeof a === typeof b && a === b;
const find = (d: Dict, k: K) => d.findIndex(([x]) => same(x, k));

export const dictRepr = (d: Dict) => `{${d.map(([k, v]) => `${repr(k)}: ${repr(v)}`).join(', ')}}`;
const list = (xs: string[]) => `[${xs.join(', ')}]`;

/** Runs one operation: the new dict, what Python shows (null = nothing, like an assignment), and whether it raised. */
export function run(d: Dict, op: Op, k: K, v: K): { d: Dict; out: string | null; err?: boolean; hit?: number } {
  const i = find(d, k), miss = { d, out: `KeyError: ${repr(k)}`, err: true };
  switch (op) {
    case 'set': return i >= 0 ? { d: d.map((e, j) => (j === i ? [k, v] : e)), out: null, hit: i } : { d: [...d, [k, v]], out: null, hit: d.length };
    case 'item': return i >= 0 ? { d, out: repr(d[i][1]), hit: i } : miss;
    case 'get': return { d, out: i >= 0 ? repr(d[i][1]) : 'None', hit: i };
    case 'getd': return { d, out: repr(i >= 0 ? d[i][1] : v), hit: i };
    case 'in': return { d, out: i >= 0 ? 'True' : 'False', hit: i };
    case 'del': return i >= 0 ? { d: d.filter((_, j) => j !== i), out: null } : miss;
    case 'pop': return i >= 0 ? { d: d.filter((_, j) => j !== i), out: repr(d[i][1]) } : miss;
    case 'keys': return { d, out: `dict_keys(${list(d.map(([x]) => repr(x)))})` };
    case 'values': return { d, out: `dict_values(${list(d.map(([, x]) => repr(x)))})` };
    case 'items': return { d, out: `dict_items(${list(d.map(([x, y]) => `(${repr(x)}, ${repr(y)})`))})` };
    case 'len': return { d, out: String(d.length) };
  }
}

/** The line of Python the operation is, as the simulation prints it. */
export const code = (op: Op, k: K, v: K) => ({
  set: `d[${repr(k)}] = ${repr(v)}`, item: `d[${repr(k)}]`, get: `d.get(${repr(k)})`, getd: `d.get(${repr(k)}, ${repr(v)})`, in: `${repr(k)} in d`,
  del: `del d[${repr(k)}]`, pop: `d.pop(${repr(k)})`, keys: 'd.keys()', values: 'd.values()', items: 'd.items()', len: 'len(d)',
})[op];
