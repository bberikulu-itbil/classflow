// The exam page's task order (092: the olympiad tests change places per student).
/** Tasks with the same `shuffle` group change places, in an order of this student's own (a seed kept per exam, so a reload keeps it).
 *  Answers stay keyed by the task's place in the lesson, so the order never touches the marking. */
export function shuffled<T extends { s: any; i: number }>(items: T[], key: string): T[] {
  let seed = ''; try { seed = localStorage.getItem(key + ':seed') || ''; if (!seed) { seed = Math.random().toString(36).slice(2); localStorage.setItem(key + ':seed', seed); } } catch { seed = 'x'; }
  const h = (t: string) => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
  const first = new Map<unknown, number>(); items.forEach(y => { if (y.s.shuffle != null && !first.has(y.s.shuffle)) first.set(y.s.shuffle, y.i); });
  const k = (y: T) => (y.s.shuffle != null ? [first.get(y.s.shuffle)!, h(seed + ':' + y.i)] : [y.i, 0]);
  return [...items].sort((a, b) => { const [a1, a2] = k(a), [b1, b2] = k(b); return a1 - b1 || a2 - b2; });
}
