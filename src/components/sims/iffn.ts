// IF and nested IF, the way a spreadsheet checks them (Informatics 7·3.7, 8·3.7): conditions in order, the first true one gives the value,
// otherwise the last «else». Pure functions, tested by replica/unit/iffn.test.mjs against the ClassFlow sheet engine.
export type Op = '<' | '<=' | '>' | '>=' | '=' | '<>';
export type Rule = [Op, number, string]; // [comparison, number, value when true]

export const test = (v: number, op: Op, x: number) =>
  op === '<' ? v < x : op === '<=' ? v <= x : op === '>' ? v > x : op === '>=' ? v >= x : op === '=' ? v === x : v !== x;

/** Which conditions were checked and the value: stops at the first true one. */
export function run(rules: Rule[], other: string, v: number) {
  const path: { i: number; ok: boolean }[] = [];
  for (let i = 0; i < rules.length; i++) { const ok = test(v, rules[i][0], rules[i][1]); path.push({ i, ok }); if (ok) return { out: rules[i][2], path }; }
  return { out: other, path };
}

const lit = (s: string) => (/^-?\d+(\.\d+)?$/.test(s) ? s : `"${s}"`);
/** The formula for cell `ref`: =IF(B2>=85;5;IF(B2>=65;4;3)). */
export const formula = (rules: Rule[], other: string, ref: string) =>
  '=' + rules.map(([op, x, out]) => `IF(${ref}${op}${x};${lit(out)};`).join('') + lit(other) + ')'.repeat(rules.length);
