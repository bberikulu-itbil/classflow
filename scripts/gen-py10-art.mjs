// Draws the pictures of the Informatics 10 chapter 3 lectures (Python strings) into public/lec/inf8-py-*.svg.
// Language-neutral: code, indices and results only (every value was printed by python3). Heights must match ART_H in src/lessons/sheetsLab/cv.ts.
// Run: node scripts/gen-py10-art.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../public/lec/', import.meta.url).pathname; mkdirSync(OUT, { recursive: true });
const C = { ink: '#0F172A', mute: '#64748B', line: '#CBD5E1', pane: '#F8FAFC', code: '#0F172A', blue: '#2A62E8', green: '#1B6B34', orange: '#C2410C', violet: '#5B2DB8', red: '#DC2626', rose: '#BE123C', sky: '#E0EAFF', mint: '#DCF3E3', sun: '#FFEDD5', lav: '#EDE5FF', pink: '#FEE2E2' };
const M = 'ui-monospace,Menlo,Consolas,monospace';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${h}" font-family="Inter,Arial,sans-serif"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.mute}"/></marker></defs><rect width="640" height="${h}" rx="22" fill="#fff" stroke="${C.line}" stroke-width="2"/>${body}</svg>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 16}" fill="${o.c || C.ink}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}"${o.m ? ` font-family="${M}" xml:space="preserve"` : ''}>${esc(s)}</text>`;
const r = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${fill}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 2}"` : ''}${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ln = (x1, y1, x2, y2, c = C.mute, w = 2.5, arrow = true) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${arrow ? ' marker-end="url(#ar)"' : ''}/>`;
const code = (x, y, w, lines, o = {}) => { const lh = o.lh || 24, h = lines.length * lh + 20;
  return r(x, y, w, h, C.code, { r: 12 }) + lines.map((l, i) => { const [s, c] = Array.isArray(l) ? l : [l, '#E2E8F5']; return t(x + 14, y + 26 + i * lh, s, { s: o.s || 15, c, m: true, a: 'start', w: 600 }); }).join(''); };
/** A string as boxes: `hl` maps index → [fill, stroke]; indices above (and below, negative, if `neg`). */
const boxes = (x, y, s, o = {}) => { const w = o.w || 64; let b = '';
  [...s].forEach((ch, i) => { const [f, st] = (o.hl && o.hl[i]) || ['#fff', C.line];
    b += r(x + i * w, y, w - 6, 56, f, { st, sw: 2.5 }) + t(x + i * w + (w - 6) / 2, y + 38, ch === ' ' ? '␣' : ch, { s: Math.min(26, Math.round(w * 0.8)), w: 800, m: true, c: ch === ' ' ? C.mute : C.ink });
    if (o.pos !== false) b += t(x + i * w + (w - 6) / 2, y - 10, String(i), { s: 15, w: 800, c: C.blue, m: true });
    if (o.neg) b += t(x + i * w + (w - 6) / 2, y + 80, String(i - s.length), { s: 15, w: 800, c: C.rose, m: true }); });
  return b; };

const F = {};
const HL = (ids, f, st) => Object.fromEntries(ids.map(i => [i, [f, st]]));
// 3.1 a string is numbered boxes, from the left and from the right
F['py-string-boxes'] = svg(300, t(40, 44, "s = 'PYTHON'", { s: 22, m: true, w: 800, a: 'start' }) + t(600, 44, 'len(s) = 6', { s: 20, m: true, w: 800, a: 'end', c: C.green })
  + boxes(128, 96, 'PYTHON', { neg: true, hl: { 0: [C.sky, C.blue], 5: [C.pink, C.rose] } })
  + t(84, 89, 'index', { s: 13, c: C.blue, w: 700, a: 'end' }) + t(84, 177, 'index', { s: 13, c: C.rose, w: 700, a: 'end' })
  + t(190, 238, "s[0]  → 'P'", { s: 20, m: true, w: 800, c: C.blue }) + t(450, 238, "s[-1] → 'N'", { s: 20, m: true, w: 800, c: C.rose })
  + t(320, 276, 's[6] → IndexError', { s: 16, m: true, c: C.red, w: 700 }));
// 3.1 a slice: start is in, stop is out
F['py-slice'] = svg(300, t(40, 44, "s[1:4]  → 'YTH'", { s: 22, m: true, w: 800, a: 'start' })
  + boxes(128, 96, 'PYTHON', { hl: HL([1, 2, 3], C.mint, C.green) })
  + ln(222, 190, 222, 160, C.green) + t(222, 212, 'start = 1 ✓', { s: 15, w: 800, c: C.green })
  + ln(414, 190, 414, 160, C.red) + t(414, 212, 'stop = 4 ✗', { s: 15, w: 800, c: C.red })
  + t(130, 262, "s[:2] → 'PY'", { s: 16, m: true, w: 700 }) + t(320, 262, "s[3:] → 'HON'", { s: 16, m: true, w: 700 }) + t(510, 262, "s[::-1] → 'NOHTYP'", { s: 16, m: true, w: 700 }));
// 3.1 strings cannot be changed in place
F['py-immutable'] = svg(320, code(24, 24, 280, [["text = 'abcdefg'", '#E2E8F5'], ["text[3] = 'x'", '#FCA5A5']], { s: 16, lh: 30 })
  + r(24, 112, 280, 70, C.pink, { st: C.red }) + t(164, 142, 'TypeError:', { s: 16, m: true, w: 800, c: C.red }) + t(164, 168, 'str does not support item assignment', { s: 11, m: true, c: C.red })
  + code(336, 24, 280, [["text = text[:3] + 'x' + text[4:]", '#86EFAC']], { s: 12 })
  + boxes(342, 112, 'abc', { w: 32, pos: false, hl: HL([0, 1, 2], C.sky, C.blue) }) + t(447, 146, '+', { s: 22, w: 900 }) + boxes(460, 112, 'x', { w: 32, pos: false, hl: HL([0], C.sun, C.orange) })
  + t(505, 146, '+', { s: 22, w: 900 }) + boxes(518, 112, 'efg', { w: 32, pos: false, hl: HL([0, 1, 2], C.sky, C.blue) })
  + r(336, 196, 280, 56, C.mint, { st: C.green }) + t(476, 232, "'abcxefg'  ✓", { s: 20, m: true, w: 800, c: C.green })
  + t(320, 296, 'a new string is built; the old one is not changed', { s: 15, c: C.mute, w: 700 }));
// 3.1 three ways to write a string
F['py-quotes'] = svg(300, code(24, 24, 592, [["a = 'Hello'          # single quotes", '#86EFAC'], ['b = "It\'s mine"      # double: a \' inside is fine', '#93C5FD'], ['c = """Line one', '#FDBA74'], ['Line two"""          # triple: several lines', '#FDBA74']], { s: 15, lh: 30 })
  + r(24, 172, 592, 104, C.pane, { st: C.line }) + t(44, 204, 'print(c)', { s: 16, m: true, a: 'start', w: 700, c: C.mute })
  + t(44, 234, 'Line one', { s: 18, m: true, a: 'start', w: 800 }) + t(44, 262, 'Line two', { s: 18, m: true, a: 'start', w: 800 }));
// 3.2 + * len
F['py-concat'] = svg(300, [["'spam' + 'eggs'", "'spameggs'", C.blue, C.sky], ["'ab' * 3", "'ababab'", C.violet, C.lav], ["len('spameggs')", '8', C.green, C.mint]].map(([e, v, c, f], i) => { const y = 30 + i * 84;
  return r(24, y, 300, 64, '#fff', { st: c }) + t(174, y + 40, e, { s: 20, m: true, w: 800, c }) + ln(334, y + 32, 384, y + 32) + r(392, y, 224, 64, f, { st: c }) + t(504, y + 40, v, { s: 22, m: true, w: 900 }); }).join(''));
// 3.2 changing the case returns a new string
F['py-case'] = svg(300, t(40, 44, "t = 'python is fun'", { s: 20, m: true, w: 800, a: 'start' })
  + [['t.upper()', "'PYTHON IS FUN'", C.blue], ['t.capitalize()', "'Python is fun'", C.green], ["'PyThOn'.lower()", "'python'", C.violet]].map(([e, v, c], i) => { const y = 72 + i * 62;
    return r(24, y, 592, 50, i % 2 ? C.pane : '#fff', { st: C.line }) + t(44, y + 32, e, { s: 18, m: true, a: 'start', w: 800, c }) + t(596, y + 32, v, { s: 18, m: true, a: 'end', w: 800 }); }).join('')
  + t(320, 282, 't itself stays  \'python is fun\'', { s: 15, m: true, c: C.mute, w: 700 }));
// 3.2 find from the left, rfind from the right
F['py-find'] = svg(320, t(40, 40, "s = 'let it be, let it be'", { s: 19, m: true, w: 800, a: 'start' })
  + boxes(26, 92, 'let it be, let it be', { w: 29.4, hl: { ...HL([4, 5], C.mint, C.green), ...HL([15, 16], C.lav, C.violet) } })
  + ln(141, 200, 141, 156, C.green) + t(141, 226, "s.find('it') → 4", { s: 17, m: true, w: 800, c: C.green })
  + ln(464, 200, 464, 156, C.violet) + t(464, 226, "s.rfind('it') → 15", { s: 17, m: true, w: 800, c: C.violet })
  + r(150, 248, 340, 50, C.pink, { st: C.red }) + t(320, 280, "s.find('xyz') → -1  (not found)", { s: 16, m: true, w: 800, c: C.red }));
// 3.2 how a method call reads
F['py-method'] = svg(260, t(320, 92, "s.startswith('He')", { s: 34, m: true, w: 800 })
  + [[166, 's', 'the string', C.blue], [298, '.startswith', 'method', C.violet], [462, "('He')", 'argument', C.orange]].map(([x, a, b, c]) => ln(x, 152, x, 110, c) + t(x, 176, b, { s: 15, w: 800, c })).join('')
  + r(110, 196, 200, 46, C.mint, { st: C.green }) + t(210, 226, "'Hello' → True", { s: 17, m: true, w: 800, c: C.green })
  + r(330, 196, 200, 46, C.pink, { st: C.red }) + t(430, 226, "'hello' → False", { s: 17, m: true, w: 800, c: C.red }));
// 3.3 count
F['py-count'] = svg(280, t(40, 40, `s = "Python is awesome, isn't it?"`, { s: 18, m: true, w: 800, a: 'start' })
  + boxes(32, 92, "Python is awesome, isn't it?", { w: 20.6, pos: false, hl: HL([7, 8, 19, 20], C.sun, C.orange) })
  + ln(183, 196, 183, 154, C.orange) + ln(430, 196, 430, 154, C.orange) + t(183, 218, '1', { s: 18, w: 900, c: C.orange }) + t(430, 218, '2', { s: 18, w: 900, c: C.orange })
  + t(320, 260, "s.count('is') → 2", { s: 22, m: true, w: 900 }));
// 3.3 replace, with and without count
F['py-replace'] = svg(300, [["'cold, cold heart'.replace('cold', 'hurt')", "'hurt, hurt heart'", C.green, C.mint],
  ["'let it be, let it be'.replace('let', 'so', 1)", "'so it be, let it be'", C.violet, C.lav]].map(([e, v, c, f], i) => { const y = 28 + i * 124;
  return code(24, y, 592, [[e, '#E2E8F5']], { s: 15 }) + ln(320, y + 50, 320, y + 70, c) + r(140, y + 72, 360, 40, f, { st: c }) + t(320, y + 99, v, { s: 18, m: true, w: 800 }); }).join('')
  + t(320, 286, 'the third argument limits how many are replaced', { s: 14, c: C.mute, w: 700 }));
// 3.3 strip removes from both ends only
F['py-strip'] = svg(300, t(40, 40, "'  Hello World  '.strip()", { s: 18, m: true, w: 800, a: 'start' })
  + boxes(52, 66, '  Hello World  ', { w: 36, pos: false, hl: { ...HL([0, 1, 13, 14], C.pink, C.red), 7: [C.mint, C.green] } })
  + t(320, 150, "→ 'Hello World'   (the middle space stays)", { s: 16, m: true, w: 800, c: C.green })
  + t(40, 206, "'xxhixx'.strip('x')", { s: 18, m: true, w: 800, a: 'start' }) + boxes(310, 180, 'xxhixx', { w: 40, pos: false, hl: { ...HL([0, 1, 4, 5], C.pink, C.red) } })
  + t(320, 276, "→ 'hi'", { s: 18, m: true, w: 800, c: C.green }));
// 3.3 methods in a chain, left to right
F['py-chain'] = svg(320, code(24, 24, 592, [["name = '  Hello World  '.strip().lower().replace(' ', '_')", '#86EFAC']], { s: 14 })
  + [["'  Hello World  '", ''], ["'Hello World'", '.strip()'], ["'hello world'", '.lower()'], ["'hello_world'", ".replace(' ', '_')"]].map(([v, m], i) => { const y = 90 + i * 54;
    return (i ? ln(150, y - 14, 150, y + 2) + t(176, y - 2, m, { s: 14, m: true, a: 'start', c: C.violet, w: 700 }) : '') + r(24, y + 6, 340, 38, i === 3 ? C.mint : C.pane, { st: i === 3 ? C.green : C.line }) + t(40, y + 31, v, { s: 17, m: true, a: 'start', w: 800 }); }).join('')
  + t(500, 180, 'each method', { s: 15, w: 700, c: C.mute }) + t(500, 202, 'gets the result', { s: 15, w: 700, c: C.mute }) + t(500, 224, 'of the one before', { s: 15, w: 700, c: C.mute }));

export const HEIGHTS = {};
for (const [k, s] of Object.entries(F)) { writeFileSync(`${OUT}inf8-${k}.svg`, s); HEIGHTS[k] = +s.match(/viewBox="0 0 640 (\d+)"/)[1]; }
console.log(JSON.stringify(HEIGHTS));
