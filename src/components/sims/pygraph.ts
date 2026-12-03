// Graphs for the 3.11–3.13 simulations (PySims.tsx, kinds 'pygraph' and 'pytraverse'): parsing edges, the adjacency matrix and list,
// DFS (recursive, neighbours in increasing order) and BFS (mark when queued) one step at a time.
// The same rules as the lessons' reference solutions; replica/unit/pygraph.test.mjs checks them against python3.

export type G = { n: number; adj: number[][]; edges: [number, number][]; directed: boolean };
export const MAXV = 8;

/** "0-1, 0-2 1-2" → a graph; vertices are 0..max; null if a token is not "u-v" with 0 <= u, v < MAXV. */
export function parse(txt: string, directed = false): G | null {
  const toks = txt.split(/[\s,;]+/).filter(Boolean), edges: [number, number][] = [];
  for (const t of toks) {
    const m = /^(\d)\s*[-–>]+\s*(\d)$/.exec(t);
    if (!m || +m[1] >= MAXV || +m[2] >= MAXV) return null;
    edges.push([+m[1], +m[2]]);
  }
  const n = edges.length ? Math.max(...edges.flat()) + 1 : 1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    if (!adj[u].includes(v)) adj[u].push(v);
    if (!directed && !adj[v].includes(u)) adj[v].push(u);
  }
  adj.forEach(a => a.sort((x, y) => x - y));
  return { n, adj, edges, directed };
}

export const matrix = (g: G) => g.adj.map(a => Array.from({ length: g.n }, (_, j) => (a.includes(j) ? 1 : 0)));
export const listRepr = (g: G) => `{${g.adj.map((a, i) => `${i}: [${a.join(', ')}]`).join(', ')}}`;

export type TStep = { cur: number | null; visited: number[]; box: number[]; say: 'start' | 'visit' | 'push' | 'back' | 'done'; dist?: (number | null)[] };

/** Recursive DFS from s as an explicit call stack: `box` is the stack of open calls (bottom first). */
export function dfs(g: G, s: number): TStep[] {
  const seen = new Set<number>([s]), visited = [s], stack: [number, number][] = [[s, 0]], out: TStep[] = [{ cur: s, visited: [...visited], box: [s], say: 'start' }];
  while (stack.length) {
    const top = stack[stack.length - 1], [u] = top;
    let next: number | null = null;
    while (top[1] < g.adj[u].length) { const v = g.adj[u][top[1]++]; if (!seen.has(v)) { next = v; break; } }
    if (next !== null) { seen.add(next); visited.push(next); stack.push([next, 0]); out.push({ cur: next, visited: [...visited], box: stack.map(x => x[0]), say: 'visit' }); }
    else { stack.pop(); out.push({ cur: stack.length ? stack[stack.length - 1][0] : null, visited: [...visited], box: stack.map(x => x[0]), say: stack.length ? 'back' : 'done' }); }
  }
  return out;
}

/** BFS from s: a vertex is marked when it joins the queue; `visited` is the order vertices leave the queue; `box` is the queue (front first). */
export function bfs(g: G, s: number): TStep[] {
  const dist: (number | null)[] = Array(g.n).fill(null); dist[s] = 0;
  const q = [s], visited: number[] = [], out: TStep[] = [{ cur: null, visited: [], box: [...q], say: 'start', dist: [...dist] }];
  while (q.length) {
    const u = q.shift()!; visited.push(u);
    for (const v of g.adj[u]) if (dist[v] === null) { dist[v] = dist[u]! + 1; q.push(v); }
    out.push({ cur: u, visited: [...visited], box: [...q], say: q.length ? 'push' : 'done', dist: [...dist] });
  }
  return out;
}
