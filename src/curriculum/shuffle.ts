// The exam page's task order, when the teacher opened the exam with «Сұрақтардың орнын ауыстыру» (cf_exams.shuffle, 096).
/** Tasks with the same `shuffle` group change places (the olympiad: within its points groups); in an exam without groups every task does.
 *  The order is this student's own (a seed kept per exam, so a reload keeps it). Answers stay keyed by the task's place in the lesson,
 *  so the order never touches the marking. `on` false: the paper's order. */
export function shuffled<T extends { s: any; i: number }>(items: T[], key: string, on = true): T[] {
  if (!on) return items;
  if (!items.some(y => y.s.shuffle != null)) items = items.map(y => ({ ...y, s: { ...y.s, shuffle: 'all' } }));
  let seed = ''; try { seed = localStorage.getItem(key + ':seed') || ''; if (!seed) { seed = Math.random().toString(36).slice(2); localStorage.setItem(key + ':seed', seed); } } catch { seed = 'x'; }
  const h = (t: string) => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
  const first = new Map<unknown, number>(); items.forEach(y => { if (y.s.shuffle != null && !first.has(y.s.shuffle)) first.set(y.s.shuffle, y.i); });
  const k = (y: T) => (y.s.shuffle != null ? [first.get(y.s.shuffle)!, h(seed + ':' + y.i)] : [y.i, 0]);
  return [...items].sort((a, b) => { const [a1, a2] = k(a), [b1, b2] = k(b); return a1 - b1 || a2 - b2; });
}
