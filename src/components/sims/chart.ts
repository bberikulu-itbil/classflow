// How a summary table becomes a chart (Informatics 9, lesson 2.6): bar heights, pie shares and angles, line points.
// Pure functions, tested by replica/unit/chart.test.mjs.
export type Row = [string, number];
export type Kind = 'bar' | 'line' | 'pie';

/** Bar height as a share of the tallest bar (0..1). The axis starts at 0. */
export const heights = (rows: Row[]) => { const m = Math.max(0, ...rows.map(r => r[1])); return rows.map(r => (m > 0 ? Math.max(0, r[1]) / m : 0)); };

/** Pie slices: share of the total, angle in degrees, and where each slice starts. */
export const slices = (rows: Row[]) => {
  const tot = rows.reduce((a, r) => a + Math.max(0, r[1]), 0);
  let a = 0;
  return rows.map(r => { const share = tot > 0 ? Math.max(0, r[1]) / tot : 0, deg = share * 360, s = { share, deg, from: a, to: a + deg }; a += deg; return s; });
};
export const total = (rows: Row[]) => rows.reduce((a, r) => a + r[1], 0);
export const pct = (x: number) => Math.round(x * 100);
export const deg = (x: number) => Math.round(x);

/** Which chart answers the question the data asks: time data → line; parts of a whole → pie or bar; anything else → bar. */
export const fits = (k: Kind, time: boolean) => (time ? k === 'line' || k === 'bar' : k !== 'line');
