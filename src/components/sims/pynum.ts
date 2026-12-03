// Python's built-in number functions in JavaScript, for the 3.5 simulation (PySims.tsx): ints and floats keep their type as in Python.
// Checked against CPython by replica/unit/pynum.test.mjs. shortcut: ints are JS numbers (exact below 2^53); the simulation keeps inputs small.

export type Num = { f: boolean; v: number }; // f: a float (prints with .0), otherwise an int
export const int = (v: number): Num => ({ f: false, v });
export const flt = (v: number): Num => ({ f: true, v });

/** Reads a Python number literal as typed: "3" is an int, "3.0", "2.5", "1e3" are floats. null if it is not a number. */
export function parse(s: string): Num | null {
  const t = s.trim();
  if (/^[-+]?\d+$/.test(t)) return int(Number(t));
  if (/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return flt(Number(t));
  return null;
}

/** repr() of a number: floats always show a point or an exponent, with Python's switch to e-notation (1e+16, 1.5e-05). */
export function repr(n: Num): string {
  if (!n.f) return String(n.v);
  const x = n.v, a = Math.abs(x);
  if (!Number.isFinite(x)) return Number.isNaN(x) ? 'nan' : x > 0 ? 'inf' : '-inf';
  if (a !== 0 && (a >= 1e16 || a < 1e-4)) return x.toExponential().replace(/e([-+])(\d)$/, 'e$10$2');
  if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
  const s = String(x);
  return s.includes('.') || s.includes('e') ? s : s + '.0';
}
export const listRepr = (xs: Num[]) => '[' + xs.map(repr).join(', ') + ']';

/** sum() in CPython 3.12's order: ints add exactly until the first float, that float is added plainly, later floats with Neumaier
 *  compensation and later ints plainly; the compensation is added at the end. */
export function sum(xs: Num[]): Num {
  let i = 0, n = 0;
  for (; i < xs.length && !xs[i].f; i++) n += xs[i].v;
  if (i === xs.length) return int(n);
  let s = n + xs[i].v, c = 0;
  for (const { f, v } of xs.slice(i + 1)) {
    if (!f) { s += v; continue; }
    const t = s + v; c += Math.abs(s) >= Math.abs(v) ? (s - t) + v : (v - t) + s; s = t;
  }
  return flt(Number.isFinite(c) && c !== 0 ? s + c : s);
}
export const min = (xs: Num[]) => xs.reduce((m, x) => (x.v < m.v ? x : m)); // the first smallest, keeping its type
export const max = (xs: Num[]) => xs.reduce((m, x) => (x.v > m.v ? x : m));
export const sorted = (xs: Num[], reverse = false) => {
  const r = xs.map((x, i) => ({ x, i })).sort((a, b) => (reverse ? b.x.v - a.x.v : a.x.v - b.x.v) || a.i - b.i).map(a => a.x); // stable, as Python's
  return r;
};
export const abs = (x: Num): Num => ({ f: x.f, v: Math.abs(x.v) });

/** round(x) → int, round(x, n) → float (an int stays an int). Halves go to the even neighbour, judged on the float's exact decimal value. */
export function round(x: Num, n?: number): Num {
  if (!x.f) return n === undefined || n >= 0 ? int(x.v) : int(Number(roundDec(String(x.v) + '.', n)));
  const r = Number(roundDec(x.v.toFixed(Math.max(0, (n ?? 0)) + 30), n ?? 0));
  return n === undefined ? int(r) : flt(r);
}
/** Rounds a plain decimal string ("-2.6750000…") to `n` fraction digits, half to even. */
function roundDec(s: string, n: number): string {
  const neg = s.startsWith('-'), body = neg ? s.slice(1) : s;
  const [ip, fp = ''] = body.split('.');
  const digits = (ip + fp.padEnd(Math.max(n, 0), '0')).split('').map(Number);
  const keep = ip.length + n; // how many digits stay
  if (keep < 0) return '0';
  const rest = digits.slice(keep), kept = digits.slice(0, keep);
  const first = rest[0] ?? 0, tail = rest.slice(1).some(d => d > 0);
  const last = kept.length ? kept[kept.length - 1] : 0;
  let up = first > 5 || (first === 5 && (tail || last % 2 === 1));
  for (let i = kept.length - 1; up && i >= 0; i--) { kept[i] = (kept[i] + 1) % 10; up = kept[i] === 0; }
  if (up) kept.unshift(1);
  const ilen = kept.length - Math.max(n, 0);
  const whole = n >= 0 ? kept.slice(0, ilen).join('') || '0' : kept.join('') + '0'.repeat(-n);
  const frac = n > 0 ? kept.slice(ilen).join('') : '';
  const out = whole + (frac ? '.' + frac : '');
  return (neg ? '-' : '') + out; // '-0' stays negative, as Python's -0.0
}
/** pow(x, y) for the simulation: int ** non-negative int stays an int; otherwise a float. */
export const pow = (x: Num, y: Num): Num => (!x.f && !y.f && y.v >= 0 ? int(Math.pow(x.v, y.v)) : flt(Math.pow(x.v, y.v)));
