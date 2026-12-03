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

// 3.4 how a function is written
F['py-def'] = svg(300, code(130, 30, 380, [['def area(w, h):', '#FDBA74'], ['    s = w * h', '#E2E8F5'], ['    return s', '#86EFAC']], { s: 20, lh: 36 })
  + [[160, 'def', C.orange, 24], [236, 'name', C.blue, 24], [330, 'parameters', C.violet, 24]].map(([x, l, c, y]) => ln(x, y + 22, x, y + 4, c, 2.5, false) + t(x, y, l, { s: 14, w: 800, c })).join('')
  + ln(518, 66, 560, 66, C.mute) + t(566, 72, ':', { s: 18, w: 900, a: 'start' }) + t(588, 72, 'colon', { s: 13, w: 700, a: 'start', c: C.mute })
  + ln(118, 112, 118, 176, C.green, 3, false) + t(110, 150, 'body', { s: 14, w: 800, c: C.green, a: 'end' })
  + t(320, 214, 'indented 4 spaces', { s: 15, w: 700, c: C.mute })
  + code(170, 230, 300, [['print(area(3, 4))   # 12', '#93C5FD']], { s: 16 }));
// 3.4 a call goes into the function and comes back with a value
F['py-callflow'] = svg(320, code(24, 30, 280, [['a = area(3, 4)', '#93C5FD'], ['print(a)', '#E2E8F5']], { s: 18, lh: 34 })
  + code(356, 30, 260, [['def area(w, h):', '#FDBA74'], ['    s = w * h', '#E2E8F5'], ['    return s', '#86EFAC']], { s: 16, lh: 30 })
  + `<path d="M210 58 C 280 40, 300 30, 356 48" fill="none" stroke="${C.blue}" stroke-width="3" marker-end="url(#ar)"/>` + t(282, 26, 'w=3, h=4', { s: 14, m: true, w: 800, c: C.blue })
  + `<path d="M470 118 C 420 190, 240 200, 160 76" fill="none" stroke="${C.green}" stroke-width="3" marker-end="url(#ar)"/>` + t(330, 196, 'return 12', { s: 16, m: true, w: 800, c: C.green })
  + r(24, 232, 592, 64, C.pane, { st: C.line }) + t(320, 260, '1. arguments go into parameters   2. the body runs', { s: 15, w: 700 }) + t(320, 284, '3. return sends the value back   4. the local names disappear', { s: 15, w: 700 }));
// 3.4 print shows, return gives back
F['py-return-print'] = svg(320, code(24, 28, 284, [['def f(n):', '#FDBA74'], ['    print(n * 2)', '#FCA5A5'], ['', ''], ['x = f(5)', '#E2E8F5'], ['print(x)', '#E2E8F5']], { s: 16, lh: 28 })
  + code(332, 28, 284, [['def g(n):', '#FDBA74'], ['    return n * 2', '#86EFAC'], ['', ''], ['x = g(5)', '#E2E8F5'], ['print(x)', '#E2E8F5']], { s: 16, lh: 28 })
  + r(24, 202, 284, 64, C.pink, { st: C.red }) + t(44, 230, '10', { s: 18, m: true, w: 800, a: 'start' }) + t(44, 254, 'None', { s: 18, m: true, w: 800, a: 'start', c: C.red })
  + r(332, 202, 284, 64, C.mint, { st: C.green }) + t(352, 242, '10', { s: 18, m: true, w: 800, a: 'start', c: C.green })
  + t(166, 300, 'print only shows', { s: 15, w: 800, c: C.red }) + t(474, 300, 'return gives the value back', { s: 15, w: 800, c: C.green }));
// 3.4 local names live inside the function
F['py-scope'] = svg(320, r(24, 24, 592, 272, C.pane, { st: C.mute, r: 18 }) + t(44, 54, 'global', { s: 16, w: 900, a: 'start', c: C.mute }) + t(44, 84, 'total = 0', { s: 18, m: true, w: 800, a: 'start' }) + t(44, 112, 'add  → <function>', { s: 15, m: true, a: 'start', c: C.mute })
  + r(250, 54, 340, 160, C.lav, { st: C.violet, r: 16 }) + t(270, 84, 'add(10, 20) — local', { s: 15, w: 900, a: 'start', c: C.violet })
  + t(270, 118, 'x = 10    y = 20', { s: 17, m: true, w: 800, a: 'start' }) + t(270, 152, 'total = 30', { s: 17, m: true, w: 800, a: 'start', c: C.violet }) + t(270, 186, 'disappears after return', { s: 13, w: 700, a: 'start', c: C.mute })
  + code(44, 228, 552, [['print(total)   # 0 — the global one was never changed', '#FCA5A5']], { s: 15 }));
// 3.5 round: a half goes to the even neighbour
F['py-round'] = svg(300, ln(40, 120, 600, 120, C.ink, 2.5, false) + [0, 1, 2, 3, 4].map(k => { const x = 80 + k * 120; return ln(x, 110, x, 130, C.ink, 2.5, false) + t(x, 156, String(k), { s: 18, w: 900, m: true, c: k % 2 ? C.mute : C.green }); }).join('')
  + [[0.5, 0], [1.5, 2], [2.5, 2], [3.5, 4]].map(([v, r0]) => { const x = 80 + v * 120, xr = 80 + r0 * 120; return `<circle cx="${x}" cy="120" r="8" fill="${C.orange}"/>` + t(x, 150, String(v), { s: 14, w: 800, m: true, c: C.orange })
    + `<path d="M${x} 104 Q ${(x + xr) / 2} ${60} ${xr} 104" fill="none" stroke="${C.orange}" stroke-width="2.5" marker-end="url(#ar)"/>`; }).join('')
  + t(320, 34, 'round(0.5) = 0   round(1.5) = 2   round(2.5) = 2   round(3.5) = 4', { s: 15, m: true, w: 800 })
  + r(24, 190, 592, 90, C.mint, { st: C.green }) + t(320, 222, 'an exact half goes to the EVEN neighbour (banker’s rounding)', { s: 16, w: 800, c: C.green })
  + t(320, 256, 'round(2.6) = 3     round(3.14159, 2) = 3.14', { s: 16, m: true, w: 700 }));
// 3.5 one list, many built-ins
F['py-minmax'] = svg(300, t(40, 44, 'nums = [4, 3, 5, 2, 7, 6]', { s: 20, m: true, w: 800, a: 'start' })
  + [['len(nums)', '6', C.ink, C.pane], ['sum(nums)', '27', C.blue, C.sky], ['min(nums)', '2', C.green, C.mint], ['max(nums)', '7', C.orange, C.sun]].map(([e, v, c, f], i) => { const x = 24 + (i % 2) * 300, y = 74 + Math.floor(i / 2) * 104;
    return r(x, y, 290, 88, f, { st: c === C.ink ? C.line : c }) + t(x + 20, y + 52, e, { s: 20, m: true, w: 800, a: 'start', c: c === C.ink ? C.mute : c }) + t(x + 270, y + 54, v, { s: 30, m: true, w: 900, a: 'end' }); }).join(''));
// 3.5 sorted gives a new list, .sort() changes the list itself
F['py-sorted'] = svg(320, code(24, 24, 284, [['nums = [3, 1, 2]', '#E2E8F5'], ['new = sorted(nums)', '#86EFAC'], ['print(new)   # [1, 2, 3]', '#94A3B8'], ['print(nums)  # [3, 1, 2]', '#94A3B8']], { s: 14, lh: 28 })
  + code(332, 24, 284, [['nums = [3, 1, 2]', '#E2E8F5'], ['r = nums.sort()', '#FDBA74'], ['print(r)     # None', '#94A3B8'], ['print(nums)  # [1, 2, 3]', '#94A3B8']], { s: 14, lh: 28 })
  + r(24, 172, 284, 70, C.mint, { st: C.green }) + t(166, 202, 'sorted()', { s: 18, m: true, w: 900, c: C.green }) + t(166, 228, 'a NEW list; the old one stays', { s: 13, w: 700 })
  + r(332, 172, 284, 70, C.sun, { st: C.orange }) + t(474, 202, 'list.sort()', { s: 18, m: true, w: 900, c: C.orange }) + t(474, 228, 'changes the list, returns None', { s: 13, w: 700 })
  + t(320, 286, "sorted(nums, reverse=True) → [3, 2, 1]", { s: 16, m: true, w: 800 }));
// 3.5 reading numbers from one input line
F['py-read-numbers'] = svg(300, code(24, 24, 592, [['nums = list(map(int, input().split()))', '#86EFAC']], { s: 17 })
  + [["'4 3 5 2'", 'input()', C.ink, C.pane], ["['4', '3', '5', '2']", '.split()', C.violet, C.lav], ['[4, 3, 5, 2]', 'list(map(int, …))', C.green, C.mint]].map(([v, l, c, f], i) => { const y = 90 + i * 66;
    return (i ? ln(260, y - 14, 260, y) : '') + r(90, y, 340, 46, f, { st: c === C.ink ? C.line : c }) + t(260, y + 30, v, { s: 18, m: true, w: 800 }) + t(446, y + 30, l, { s: 13, m: true, a: 'start', w: 700, c: c === C.ink ? C.mute : c }); }).join('')
  + t(320, 290, 'text → pieces of text → numbers', { s: 14, w: 700, c: C.mute }));

// 3.6 a list finds a value by its number, a dict by its key
const pair = (x, y, k, v, kc, kf) => r(x, y, 150, 44, kf, { st: kc }) + t(x + 75, y + 29, k, { s: 15, m: true, w: 800, c: kc }) + ln(x + 156, y + 22, x + 184, y + 22) + r(x + 190, y, 150, 44, C.pane, { st: C.line }) + t(x + 265, y + 29, v, { s: 15, m: true, w: 700 });
F['py-dict'] = svg(300, t(24, 40, 'list: index → value', { s: 16, w: 800, a: 'start', c: C.blue }) + t(616, 40, 'dict: key → value', { s: 16, w: 800, a: 'end', c: C.green })
  + ['Astana', 'Washington', 'Tokyo'].map((v, i) => r(24, 60 + i * 56, 44, 44, C.sky, { st: C.blue }) + t(46, 89 + i * 56, String(i), { s: 16, m: true, w: 800, c: C.blue }) + ln(74, 82 + i * 56, 98, 82 + i * 56) + r(104, 60 + i * 56, 150, 44, C.pane, { st: C.line }) + t(179, 89 + i * 56, `'${v}'`, { s: 14, m: true, w: 700 })).join('')
  + [['Kazakhstan', 'Astana'], ['USA', 'Washington'], ['Japan', 'Tokyo']].map(([k, v], i) => pair(276, 60 + i * 56, `'${k}'`, `'${v}'`, C.green, C.mint)).join('')
  + t(140, 262, "cities[2]  → 'Tokyo'", { s: 16, m: true, w: 800, c: C.blue }) + t(446, 262, "d['Japan']  → 'Tokyo'", { s: 16, m: true, w: 800, c: C.green }));
// 3.6 add, change, delete, check
F['py-dict-ops'] = svg(320, [["d['Japan'] = 'Tokyo'", 'new key → a new pair at the end', C.green, C.mint], ["d['USA'] = 'DC'", 'old key → its value is replaced', C.blue, C.sky], ["del d['USA']", 'the pair is removed', C.rose, C.pink], ["'Japan' in d  → True", "'Tokyo' in d → False (keys only)", C.violet, C.lav]]
  .map(([c, e, col, f], i) => { const x = 24 + (i % 2) * 300, y = 24 + Math.floor(i / 2) * 112; return r(x, y, 292, 98, f, { st: col }) + t(x + 146, y + 42, c, { s: 16, m: true, w: 800, c: col }) + t(x + 146, y + 74, e, { s: 13, w: 700 }); }).join('')
  + t(320, 268, "d = {'Kazakhstan': 'Astana', 'USA': 'Washington'}", { s: 14, m: true, w: 700, c: C.mute }) + t(320, 296, 'keys are unique: one key, one value', { s: 14, w: 800 }));
// 3.6 reading safely and the views of a dict
F['py-dict-methods'] = svg(320, t(24, 40, "d = {'A1': '123', 'A2': '456'}", { s: 18, m: true, w: 800, a: 'start' })
  + [["d['A3']", 'KeyError: \'A3\'', C.red], ["d.get('A3')", 'None', C.green], ["d.get('A3', -1)", '-1', C.green], ['d.keys()', "dict_keys(['A1', 'A2'])", C.ink], ['d.values()', "dict_values(['123', '456'])", C.ink], ['d.items()', "dict_items([('A1', '123'), ('A2', '456')])", C.ink]]
  .map(([e, v, c], i) => { const y = 60 + i * 42; return r(24, y, 592, 34, i < 3 ? (c === C.red ? C.pink : C.mint) : C.pane, { st: c === C.ink ? C.line : c, r: 8 }) + t(38, y + 23, e, { s: 15, m: true, w: 800, a: 'start' }) + t(200, y + 23, '→ ' + v, { s: 14, m: true, w: 700, a: 'start', c: c === C.ink ? C.mute : c }); }).join(''));
// 3.6 counting with a dict
F['py-dict-count'] = svg(300, code(24, 24, 352, [["text = 'red blue red green blue red'", '#E2E8F5'], ['counts = {}', '#E2E8F5'], ['for w in text.split():', '#E2E8F5'], ['    counts[w] = counts.get(w, 0) + 1', '#86EFAC'], ['print(counts)', '#E2E8F5']], { s: 12.5, lh: 30 })
  + [['red', 3, C.rose], ['blue', 2, C.blue], ['green', 1, C.green]].map(([k, n, c], i) => { const y = 40 + i * 56; return t(398, y + 26, `'${k}'`, { s: 15, m: true, w: 800, a: 'start', c }) + r(472, y + 4, n * 38, 32, c, { r: 6 }) + t(472 + n * 38 + 10, y + 26, String(n), { s: 17, m: true, w: 900, a: 'start' }); }).join('')
  + t(320, 252, "{'red': 3, 'blue': 2, 'green': 1}", { s: 17, m: true, w: 800 }) + t(320, 280, 'get(w, 0): a new word starts from 0', { s: 14, w: 700, c: C.mute }));

export const HEIGHTS = {};
for (const [k, s] of Object.entries(F)) { writeFileSync(`${OUT}inf8-${k}.svg`, s); HEIGHTS[k] = +s.match(/viewBox="0 0 640 (\d+)"/)[1]; }
console.log(JSON.stringify(HEIGHTS));
