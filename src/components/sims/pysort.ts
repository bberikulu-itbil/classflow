// Sorting and the maximum subarray sum, step by step, for the 3.9 and 3.10 simulations (PySims.tsx, kinds 'pysort' and 'pybigo').
// The same algorithms are the reference solutions of the lessons; replica/unit/pysort.test.mjs checks them against python3 output.

export type BubbleStep = { a: number[]; i: number; j: number; swap: boolean; done: number; comps: number; swaps: number };
/** Bubble sort: pass i compares a[j] and a[j+1] for j < n-1-i; after pass i the last i+1 places are final (`done` = first final index). */
export function bubble(xs: number[]): BubbleStep[] {
  const a = [...xs], n = a.length, out: BubbleStep[] = [];
  let comps = 0, swaps = 0;
  for (let i = 0; i < n - 1; i++)
    for (let j = 0; j < n - 1 - i; j++) {
      comps++;
      const swap = a[j] > a[j + 1];
      if (swap) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; }
      out.push({ a: [...a], i, j, swap, done: j === n - 2 - i ? n - 1 - i : n - i, comps, swaps });
    }
  return out;
}
/** The list after every pass, as L1 of 3.9 prints it. */
export const passes = (xs: number[]) => bubble(xs).filter(s => s.j === xs.length - 2 - s.i).map(s => s.a);

export type MergeStep = { lo: number; mid: number; hi: number; left: number[]; right: number[]; res: number[]; a: number[]; comps: number };
/** Merge sort (middle = len // 2, left first on ties): one step per merge, in the order Python's recursion does them. */
export function merge(xs: number[]): MergeStep[] {
  const a = [...xs], out: MergeStep[] = [];
  let comps = 0;
  const go = (lo: number, hi: number) => {
    if (hi - lo <= 1) return;
    const mid = lo + Math.floor((hi - lo) / 2);
    go(lo, mid); go(mid, hi);
    const left = a.slice(lo, mid), right = a.slice(mid, hi), res: number[] = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) { comps++; res.push(left[i] <= right[j] ? left[i++] : right[j++]); }
    res.push(...left.slice(i), ...right.slice(j));
    a.splice(lo, res.length, ...res);
    out.push({ lo, mid, hi, left, right, res, a: [...a], comps });
  };
  go(0, a.length);
  return out;
}
export const L = (xs: number[]) => `[${xs.join(', ')}]`;

export type KStep = { k: number; s: number; best: number; from: number; bestFrom: number; bestTo: number };
/** Algorithm 3 of 3.10 (an empty subarray is allowed, so best >= 0): s = max(arr[k], s + arr[k]); best = max(best, s). */
export function kadane(arr: number[]): KStep[] {
  const out: KStep[] = [];
  let s = 0, best = 0, from = 0, bf = 0, bt = -1;
  arr.forEach((x, k) => {
    if (x > s + x) { s = x; from = k; } else s += x;
    if (s > best) { best = s; bf = from; bt = k; }
    out.push({ k, s, best, from, bestFrom: bf, bestTo: bt });
  });
  return out;
}

/** How many times the innermost line of each 3.10 algorithm runs for n numbers. */
export const ops = (n: number) => ({ n3: (n + 1) * n * (n - 1) / 6, n2: n * n, n1: n, nlog: Math.round(n * Math.log2(Math.max(n, 2))) });
