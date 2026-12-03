// Python's string rules in JavaScript, for the simulations of the Informatics 10 chapter 3 lectures (PySims.tsx).
// Checked against CPython by replica/unit/pystr.test.mjs (cases taken from python3 output).

/** The indices `s[start:stop:step]` takes, with Python's rules for missing, negative and out-of-range bounds. */
export function sliceIdx(n: number, start: number | null, stop: number | null, step = 1): number[] {
  if (step === 0) throw new Error('ValueError: slice step cannot be zero');
  const fix = (v: number | null, d: number, lo: number, hi: number) => v === null ? d : v < 0 ? Math.max(v + n, lo) : Math.min(v, hi);
  const out: number[] = [];
  if (step > 0) { const a = fix(start, 0, 0, n), b = fix(stop, n, 0, n); for (let i = a; i < b; i += step) out.push(i); }
  else { const a = fix(start, n - 1, -1, n - 1), b = fix(stop, -1, -1, n - 1); for (let i = a; i > b; i += step) out.push(i); }
  return out;
}

/** `s[i]`: the index of the character, or null for IndexError. */
export const at = (n: number, i: number) => (i >= -n && i < n ? (i + n) % n : null);

/** Start positions of non-overlapping matches, as str.count / str.replace see them. */
export function hits(s: string, sub: string): number[] {
  if (!sub) return Array.from({ length: s.length + 1 }, (_, i) => i);
  const r: number[] = []; let i = s.indexOf(sub);
  while (i >= 0) { r.push(i); i = s.indexOf(sub, i + sub.length); }
  return r;
}

export type PyVal = string | number | boolean;
export const METHODS = ['upper', 'lower', 'capitalize', 'find', 'rfind', 'startswith', 'endswith', 'count', 'replace', 'strip', 'lstrip', 'rstrip'] as const;
export type Method = typeof METHODS[number];
/** How many text arguments each method takes in the simulation (replace: old, new). */
export const ARGS: Record<Method, number> = { upper: 0, lower: 0, capitalize: 0, find: 1, rfind: 1, startswith: 1, endswith: 1, count: 1, replace: 2, strip: 1, lstrip: 1, rstrip: 1 };

const ws = (c: string) => /\s/.test(c);
/** `s.<m>(a, b)`: Python's result. strip-family: an empty `a` means no argument (whitespace). */
export function call(s: string, m: Method, a = '', b = ''): PyVal {
  switch (m) {
    case 'upper': return s.toUpperCase();
    case 'lower': return s.toLowerCase();
    case 'capitalize': return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    case 'find': return s.indexOf(a);
    case 'rfind': return s.lastIndexOf(a);
    case 'startswith': return s.startsWith(a);
    case 'endswith': return s.endsWith(a);
    case 'count': return hits(s, a).length;
    case 'replace': return a ? s.split(a).join(b) : s.split('').reduce((t, c) => t + c + b, b);
    case 'strip': case 'lstrip': case 'rstrip': {
      const drop = (c: string) => (a ? a.includes(c) : ws(c));
      let i = 0, j = s.length;
      if (m !== 'rstrip') while (i < j && drop(s[i])) i++;
      if (m !== 'lstrip') while (j > i && drop(s[j - 1])) j--;
      return s.slice(i, j);
    }
  }
}

/** How Python's interactive shell shows a value: strings in quotes (single unless the text has one), True / False. */
export const repr = (v: PyVal) => typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'number' ? String(v)
  : v.includes("'") && !v.includes('"') ? `"${v}"` : `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
