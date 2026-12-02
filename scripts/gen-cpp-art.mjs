// Draws the pictures of the «Олимпиада 7» C++ lectures into public/lec/inf8-cpp-*.svg (language-neutral: code, numbers, verdict codes).
// Run: node scripts/gen-cpp-art.mjs   — heights must match ART_H in src/lessons/sheetsLab/cv.ts.
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../public/lec/', import.meta.url).pathname; mkdirSync(OUT, { recursive: true });
const C = { ink: '#0F172A', mute: '#64748B', line: '#CBD5E1', pane: '#F8FAFC', code: '#0F172A', blue: '#2A62E8', green: '#1B6B34', orange: '#C2410C', violet: '#5B2DB8', red: '#DC2626', sky: '#E0EAFF', mint: '#DCF3E3', sun: '#FFEDD5', lav: '#EDE5FF', rose: '#FEE2E2' };
const M = 'ui-monospace,Menlo,Consolas,monospace';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${h}" font-family="Inter,Arial,sans-serif"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.mute}"/></marker></defs><rect width="640" height="${h}" rx="22" fill="#fff" stroke="${C.line}" stroke-width="2"/>${body}</svg>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 16}" fill="${o.c || C.ink}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}"${o.m ? ` font-family="${M}" xml:space="preserve"` : ''}>${esc(s)}</text>`;
const r = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${fill}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 2}"` : ''}${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ln = (x1, y1, x2, y2, c = C.mute, w = 2.5, arrow = true) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${arrow ? ' marker-end="url(#ar)"' : ''}/>`;
/** A dark code box; lines may be [text, colour]. */
const code = (x, y, w, lines, o = {}) => { const lh = o.lh || 24, h = lines.length * lh + 20;
  return r(x, y, w, h, C.code, { r: 12 }) + lines.map((l, i) => { const [s, c] = Array.isArray(l) ? l : [l, '#E2E8F5']; return t(x + 14, y + 26 + i * lh, s, { s: o.s || 15, c, m: true, a: 'start', w: 600 }); }).join(''); };
const badge = (x, y, w, txt, c, o = {}) => r(x, y, w, o.h || 34, c, { r: 17 }) + t(x + w / 2, y + (o.h || 34) / 2 + 6, txt, { s: o.s || 16, w: 900, c: '#fff' });
const dot = (x, y, c, rr = 9) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/>`;

const F = {};
// 1.1 input → program → output
F['cpp-ipo'] = svg(300, r(24, 70, 150, 110, C.sky, { st: C.blue, sw: 3 }) + t(99, 104, 'input', { s: 15, c: C.blue, w: 800 }) + t(99, 146, '2 3', { s: 30, w: 900, m: true })
  + ln(178, 125, 236, 125) + r(240, 50, 160, 150, C.code, { r: 14 }) + t(320, 88, 'program', { s: 15, c: '#93C5FD', w: 800 }) + t(320, 124, 'cin >> a >> b;', { s: 13, c: '#E2E8F5', m: true }) + t(320, 150, 'cout << a + b;', { s: 13, c: '#E2E8F5', m: true })
  + ln(404, 125, 462, 125) + r(466, 70, 150, 110, C.mint, { st: C.green, sw: 3 }) + t(541, 104, 'output', { s: 15, c: C.green, w: 800 }) + t(541, 146, '5', { s: 34, w: 900, m: true })
  + t(320, 246, 'cin  ←  keyboard / test file', { s: 15, c: C.mute, m: true }) + t(320, 274, 'cout  →  screen / checker', { s: 15, c: C.mute, m: true }));
// 1.1 the testing system
F['cpp-judge'] = svg(340, r(20, 40, 140, 90, C.pane, { st: C.line }) + t(90, 76, 'main.cpp', { s: 16, w: 800, m: true }) + t(90, 104, 'your solution', { s: 13, c: C.mute })
  + ln(164, 85, 214, 85) + r(218, 30, 200, 110, C.lav, { st: C.violet, sw: 3 }) + t(318, 62, 'judge', { s: 18, w: 900, c: C.violet }) + t(318, 90, '1. compile', { s: 14, m: true }) + t(318, 114, '2. run every test', { s: 14, m: true })
  + ln(422, 85, 470, 85) + badge(474, 66, 140, 'OK  ✓', C.green, { h: 40, s: 20 })
  + [['1', '2 3', '5', '5', true], ['2', '-4 10', '6', '6', true], ['3', '2e9 2e9', '4000000000', '-294967296', false]].map(([n, i, e, g, ok], k) => { const y = 168 + k * 52;
    return r(20, y, 600, 42, ok ? '#fff' : C.rose, { st: ok ? C.line : C.red }) + t(48, y + 27, `test ${n}`, { s: 14, w: 800 }) + t(170, y + 27, i, { s: 14, m: true }) + t(330, y + 27, e, { s: 14, m: true, c: C.green }) + t(490, y + 27, g, { s: 14, m: true, c: ok ? C.green : C.red }) + t(596, y + 27, ok ? '✓' : '✗', { s: 20, w: 900, c: ok ? C.green : C.red }); }).join('')
  + t(170, 160, 'input', { s: 12, c: C.mute }) + t(330, 160, 'expected', { s: 12, c: C.mute }) + t(490, 160, 'program', { s: 12, c: C.mute }));
// 1.1 verdicts
F['cpp-verdicts'] = svg(330, [['OK', C.green, 'all tests passed'], ['WA', C.red, 'wrong answer on a test'], ['TLE', C.orange, 'too slow (time limit)'], ['CE', C.violet, 'does not compile'], ['RE', '#9F1239', 'crashed (runtime error)']]
  .map(([v, c, d], i) => { const y = 24 + i * 58; return badge(30, y, 96, v, c, { h: 42, s: 20 }) + t(150, y + 28, d, { s: 18, a: 'start', w: 700 }); }).join(''));
// 1.1 hello world anatomy
F['cpp-hello'] = svg(330, code(24, 24, 360, [['#include <iostream>', '#93C5FD'], ['using namespace std;', '#C4B5FD'], ['int main() {', '#FDBA74'], ['    cout << "Hello, World!";', '#86EFAC'], ['    return 0;', '#FDBA74'], ['}', '#FDBA74']], { lh: 34, s: 16 })
  + [['1', 'library: cin, cout', 46, C.blue], ['2', 'short names', 80, C.violet], ['3', 'program starts here', 114, C.orange], ['4', 'print text', 148, C.green], ['5', 'end: all good', 182, C.orange]].map(([n, d, y, c]) => ln(392, y, 420, y, c, 2.5, false) + dot(436, y, c, 13) + t(436, y + 6, n, { s: 15, w: 900, c: '#fff' }) + t(458, y + 6, d, { s: 15, a: 'start', w: 700, c })).join('')
  + t(320, 300, 'every statement ends with ;', { s: 17, w: 800, c: C.red }));
// 1.2 the IDE window
F['cpp-ide'] = svg(380, r(20, 20, 600, 340, C.pane, { st: C.line, r: 14 }) + r(20, 20, 600, 40, '#E2E8F0', { r: 14 }) + dot(44, 40, '#F87171', 7) + dot(66, 40, '#FBBF24', 7) + dot(88, 40, '#34D399', 7) + t(320, 46, 'IDE: Code::Blocks / VS Code / ClassFlow', { s: 14, c: C.mute, w: 700 })
  + badge(468, 27, 140, '▶ Build & Run', C.green, { h: 28, s: 13 }) + code(36, 72, 340, ['int main() {', '    int n;', '    cin >> n;', '    cout << n * 2;', '}'], { s: 14, lh: 26 })
  + r(392, 72, 212, 150, '#fff', { st: C.line }) + t(498, 96, 'console', { s: 13, c: C.mute, w: 700 }) + t(410, 130, '> 21', { s: 18, m: true, a: 'start', c: C.blue }) + t(410, 162, '42', { s: 18, m: true, a: 'start', c: C.green })
  + r(36, 236, 568, 108, C.rose, { st: C.red }) + t(52, 262, 'build messages', { s: 13, c: C.red, w: 800, a: 'start' }) + t(52, 292, 'main.cpp:4:20: error: ...', { s: 14, m: true, a: 'start', c: C.red }) + t(52, 322, 'file : line : column : message', { s: 14, a: 'start', c: C.mute })
  + t(498, 210, 'input → output', { s: 13, w: 800, c: C.green }));
// 1.2 from source to program
F['cpp-build'] = svg(260, [['main.cpp', 'source', C.blue, C.sky], ['+ iostream', 'preprocessor', C.violet, C.lav], ['01001101', 'compiler', C.orange, C.sun], ['main.exe', 'linker', C.green, C.mint]].map(([a, b, c, f], i) => { const x = 20 + i * 156;
  return r(x, 50, 130, 86, f, { st: c, sw: 3 }) + t(x + 65, 88, a, { s: 15, w: 900, m: true, c }) + t(x + 65, 116, b, { s: 13, c: C.mute, w: 700 }) + (i < 3 ? ln(x + 132, 93, x + 152, 93) : ''); }).join('')
  + ln(565, 140, 565, 172) + r(440, 176, 180, 58, C.code, { r: 12 }) + t(530, 212, 'Salem, 7!', { s: 18, m: true, c: '#86EFAC', w: 800 })
  + t(220, 206, 'an error stops the chain at the compiler', { s: 15, c: C.red, w: 700 }) + t(220, 230, '→ no .exe, nothing runs', { s: 14, c: C.mute }));
// 1.2 cout and cin
F['cpp-cout'] = svg(320, code(24, 24, 592, [['cout << "Sum: " << a + b << "\\n";', '#86EFAC']], { s: 17 })
  + [['"Sum: "', 150, C.green], ['a + b', 320, C.blue], ['"\\n"', 490, C.violet]].map(([s, x, c]) => ln(x, 80, x, 104, c) + r(x - 64, 108, 128, 40, '#fff', { st: c }) + t(x, 134, s, { s: 15, m: true, w: 800, c })).join('') + r(24, 178, 592, 50, C.sky, { st: C.blue }) + t(320, 210, 'Sum: 8', { s: 20, m: true, w: 900, c: C.blue })
  + code(24, 244, 592, [['cin >> a >> b;     // "3 5"  →  a = 3, b = 5', '#93C5FD']], { s: 16 }));
// 1.2 error message anatomy
F['cpp-errors'] = svg(300, code(24, 24, 592, ['1  #include <iostream>', '2  using namespace std;', '3  int main() {', ['4      cout << 5 + 3', '#FCA5A5'], '5      return 0;', '6  }'], { s: 15, lh: 26 })
  + r(24, 206, 592, 46, C.rose, { st: C.red }) + t(40, 236, 'main.cpp:4:22: error: expected \';\' before \'return\'', { s: 15, m: true, a: 'start', c: C.red, w: 700 })
  + t(110, 280, 'file', { s: 13, c: C.mute }) + t(178, 280, 'line', { s: 13, c: C.red, w: 800 }) + t(222, 280, 'col', { s: 13, c: C.mute }) + t(400, 280, 'what is wrong (read it!)', { s: 13, c: C.mute }));
// 1.3 a variable is a named box
F['cpp-int-box'] = svg(320, code(24, 24, 260, ['int a = 7;', 'long long b;', 'b = a * 3;'], { s: 16, lh: 30 })
  + r(320, 30, 130, 84, C.sky, { st: C.blue, sw: 3 }) + t(385, 24, 'a', { s: 18, w: 900, c: C.blue }) + t(385, 86, '7', { s: 34, w: 900, m: true }) + t(385, 132, 'int · 4 bytes', { s: 13, c: C.mute, w: 700 })
  + r(480, 30, 140, 84, C.mint, { st: C.green, sw: 3 }) + t(550, 24, 'b', { s: 18, w: 900, c: C.green }) + t(550, 86, '21', { s: 34, w: 900, m: true }) + t(550, 132, 'long long · 8 bytes', { s: 13, c: C.mute, w: 700 })
  + r(24, 170, 596, 130, C.pane, { st: C.line }) + t(44, 204, 'int', { s: 18, w: 900, a: 'start', c: C.blue, m: true }) + t(180, 204, '−2 147 483 648 … 2 147 483 647', { s: 16, a: 'start', m: true }) + t(180, 228, '≈ ±2·10⁹', { s: 14, a: 'start', c: C.mute })
  + t(44, 268, 'long long', { s: 18, w: 900, a: 'start', c: C.green, m: true }) + t(180, 268, '≈ ±9.2·10¹⁸', { s: 16, a: 'start', m: true }) + t(180, 290, 'use it when numbers can pass 2·10⁹', { s: 14, a: 'start', c: C.mute }));
// 1.3 17 / 5 and 17 % 5
F['cpp-divmod'] = svg(300, Array.from({ length: 17 }, (_, i) => { const g = Math.floor(i / 5), x = 50 + i * 30 + g * 22; return dot(x, 70, g < 3 ? (g % 2 ? '#7DA2F4' : C.blue) : C.orange, 11); }).join('')
  + [0, 1, 2].map(g => { const x0 = 50 + g * 5 * 30 + g * 22 - 14; return r(x0, 46, 148, 48, 'none', { st: C.blue, sw: 2, d: '6 5', r: 14 }); }).join('')
  + t(320, 136, '17 = 5 · 3 + 2', { s: 30, w: 900, m: true })
  + r(60, 170, 240, 92, C.sky, { st: C.blue, sw: 3 }) + t(180, 204, '17 / 5', { s: 22, m: true, w: 800, c: C.blue }) + t(180, 244, '= 3', { s: 26, m: true, w: 900 })
  + r(340, 170, 240, 92, C.sun, { st: C.orange, sw: 3 }) + t(460, 204, '17 % 5', { s: 22, m: true, w: 800, c: C.orange }) + t(460, 244, '= 2', { s: 26, m: true, w: 900 }));
// 1.3 digits of a number
F['cpp-digits'] = svg(330, ['4', '7', '2', '5'].map((d, i) => r(170 + i * 76, 24, 66, 76, [C.lav, C.mint, C.sky, C.sun][i], { st: [C.violet, C.green, C.blue, C.orange][i], sw: 3 }) + t(203 + i * 76, 76, d, { s: 40, w: 900, m: true })).join('')
  + t(110, 72, 'n =', { s: 26, w: 900, m: true })
  + [['n % 10', '5', 'units', C.orange], ['n / 10 % 10', '2', 'tens', C.blue], ['n / 100 % 10', '7', 'hundreds', C.green], ['n / 1000', '4', 'thousands', C.violet]].map(([e, v, d, c], i) => { const y = 124 + i * 48;
    return t(60, y + 26, e, { s: 18, m: true, a: 'start', w: 800, c }) + t(280, y + 26, '= ' + v, { s: 20, m: true, a: 'start', w: 900 }) + t(380, y + 26, d, { s: 15, a: 'start', c: C.mute }); }).join(''));
// 1.3 int wraps around
F['cpp-overflow'] = svg(320, `<circle cx="170" cy="160" r="110" fill="none" stroke="${C.line}" stroke-width="16"/><path d="M170 50 A110 110 0 1 1 60 160" fill="none" stroke="${C.blue}" stroke-width="16"/><path d="M60 160 A110 110 0 0 1 170 50" fill="none" stroke="${C.red}" stroke-width="16"/>`
  + dot(170, 50, C.ink, 7) + t(170, 30, '0', { s: 16, w: 900, m: true }) + dot(170, 270, C.ink, 7) + t(170, 304, 'max ↔ min', { s: 14, w: 800 }) + t(290, 166, '+', { s: 26, w: 900, c: C.blue }) + t(52, 120, '−', { s: 26, w: 900, c: C.red })
  + code(320, 40, 300, [['int x = 2147483647;', '#E2E8F5'], ['x = x + 1;', '#FCA5A5'], ['// x == -2147483648', '#94A3B8']], { s: 14, lh: 28 })
  + r(320, 172, 300, 110, C.mint, { st: C.green, sw: 3 }) + t(470, 206, 'long long x = 2147483647;', { s: 13, m: true, w: 700 }) + t(470, 234, 'x = x + 1;', { s: 13, m: true, w: 700 }) + t(470, 264, '// 2147483648  ✓', { s: 14, m: true, w: 800, c: C.green }));

export const HEIGHTS = {};
for (const [k, s] of Object.entries(F)) { writeFileSync(`${OUT}inf8-${k}.svg`, s); HEIGHTS[k] = +s.match(/viewBox="0 0 640 (\d+)"/)[1]; }
console.log(JSON.stringify(HEIGHTS));
