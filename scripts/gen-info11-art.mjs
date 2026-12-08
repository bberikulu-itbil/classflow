// Draws the pictures of the Informatics 11 chapter 3 lectures (virtual machines, tablets, smartphones, mobile trends) into public/lec/inf8-i11-*.svg.
// Labels are the English terms of the textbook (the lessons give them in kk / ru / en). Heights must match ART_H in src/lessons/sheetsLab/cv.ts.
// Run: node scripts/gen-info11-art.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../public/lec/', import.meta.url).pathname; mkdirSync(OUT, { recursive: true });
const C = { ink: '#0F172A', mute: '#64748B', line: '#CBD5E1', pane: '#F8FAFC', blue: '#2A62E8', green: '#1B6B34', orange: '#C2410C', violet: '#5B2DB8', red: '#DC2626', sky: '#E0EAFF', mint: '#DCF3E3', sun: '#FFEDD5', lav: '#EDE5FF', pink: '#FEE2E2', gray: '#E2E8F0', slate: '#334155' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${h}" font-family="Inter,Arial,sans-serif"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.mute}"/></marker></defs><rect width="640" height="${h}" rx="22" fill="#fff" stroke="${C.line}" stroke-width="2"/>${body}</svg>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" fill="${o.c || C.ink}" font-weight="${o.w || 600}" text-anchor="${o.a || 'middle'}">${esc(s)}</text>`;
const r = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${fill}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 2}"` : ''}${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ln = (x1, y1, x2, y2, c = C.mute, w = 2.5, arrow = true) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${arrow ? ' marker-end="url(#ar)"' : ''}/>`;
/** A box with a bold title and lines under it. */
const card = (x, y, w, h, title, lines, c, f) => r(x, y, w, h, f, { st: c }) + t(x + w / 2, y + 26, title, { s: 15, w: 800, c }) + lines.map((l, i) => t(x + w / 2, y + 50 + i * 20, l, { s: 13, w: 500 })).join('');
/** A layer bar of a stack picture. */
const bar = (x, y, w, label, fill, st, o = {}) => r(x, y, w, o.h || 38, fill, { st }) + t(x + w / 2, y + (o.h || 38) / 2 + 5, label, { s: o.s || 14, w: 800, c: o.c || C.ink });
const head = s => t(320, 34, s, { s: 18, w: 800 });

const F = {};
/* ── 3.1 ── */
F['i11-vm-idea'] = svg(300, head('One computer, several operating systems')
  + r(40, 54, 560, 226, C.pane, { st: C.line })
  + bar(60, 228, 520, 'Hardware: CPU · RAM · disk · network', C.gray, C.slate)
  + bar(60, 182, 520, 'Host OS (for example Windows)', C.sky, C.blue)
  + bar(60, 136, 520, 'VM application (VirtualBox) = hypervisor', C.lav, C.violet)
  + [['Guest OS', 'Ubuntu', C.green, C.mint], ['Guest OS', 'Windows 7', C.orange, C.sun], ['Guest OS', 'Debian', C.green, C.mint]].map(([a, b, c, f], i) => r(60 + i * 178, 68, 164, 56, f, { st: c }) + t(142 + i * 178, 91, a, { s: 13, w: 700, c }) + t(142 + i * 178, 112, b, { s: 15, w: 800 })).join(''));
F['i11-vm-kinds'] = svg(320, [['Process VM', ['runs ONE program', 'starts and stops with it'], C.blue, C.sky, ['Java program', 'JVM', 'Host OS', 'Hardware']],
  ['System VM', ['a WHOLE computer', 'with its own OS'], C.violet, C.lav, ['Guest OS + apps', 'Hypervisor', '(Host OS)', 'Hardware']]].map(([h, sub, c, f, st], k) => {
  const x = 24 + k * 304;
  return t(x + 148, 36, h, { s: 18, w: 800, c }) + t(x + 148, 58, sub[0], { s: 13, w: 600, c: C.mute }) + t(x + 148, 76, sub[1], { s: 13, w: 600, c: C.mute })
    + st.map((s, i) => bar(x + 20, 92 + i * 52, 256, s, i === 0 ? f : i === 3 ? C.gray : '#fff', i === 0 ? c : C.line, { h: 42, s: 15 })).join(''); }).join('')
  + `<line x1="320" y1="20" x2="320" y2="300" stroke="${C.line}" stroke-width="2"/>`);
F['i11-hyper-types'] = svg(340, [['Type 1 · native (bare metal)', ['Guest OS', 'Hypervisor', 'Hardware'], 'Hyper-V, VMware ESXi', C.green], ['Type 2 · hosted', ['Guest OS', 'Hypervisor', 'Host OS', 'Hardware'], 'VirtualBox, VMware Workstation', C.orange]].map(([h, st, ex, c], k) => {
  const x = 24 + k * 304, y0 = 64 + (4 - st.length) * 50;
  return t(x + 148, 38, h, { s: 16, w: 800, c }) + st.map((s, i) => s === 'Guest OS'
    ? [0, 1, 2].map(j => bar(x + 8 + j * 96, y0, 88, 'Guest OS', C.mint, C.green, { h: 40, s: 13 })).join('')
    : bar(x + 8, y0 + i * 50, 280, s, s === 'Hypervisor' ? C.lav : s === 'Host OS' ? C.sky : C.gray, s === 'Hypervisor' ? C.violet : s === 'Host OS' ? C.blue : C.slate, { h: 40 })).join('')
    + t(x + 148, 290, ex, { s: 13, w: 600, c: C.mute }) + t(x + 148, 316, k ? 'easy to install, a bit slower' : 'fast, direct access to hardware', { s: 13, w: 700, c }); }).join('')
  + `<line x1="320" y1="20" x2="320" y2="320" stroke="${C.line}" stroke-width="2"/>`);
const ramBar = (y, parts, label) => { let x = 40; return t(40, y - 10, label, { s: 14, w: 700, a: 'start' }) + parts.map(([g, s, f, st]) => { const w = g * 35; const b = r(x, y, w - 4, 44, f, { st }) + t(x + (w - 4) / 2, y + 28, s, { s: 13, w: 800 }); x += w; return b; }).join(''); };
F['i11-ram-share'] = svg(270, head('RAM is shared, not multiplied')
  + ramBar(80, [[4, 'Host 4', C.gray, C.slate], [4, 'VM1 4', C.sky, C.blue], [4, 'VM2 4', C.lav, C.violet], [4, 'free 4', C.mint, C.green]], '16 GB: 4 + 4 + 4 = 12, 4 GB free ✓')
  + ramBar(180, [[4, 'Host 4', C.gray, C.slate], [6, 'VM1 6', C.sky, C.blue], [6, 'VM2 6', C.lav, C.violet]], '16 GB: 4 + 6 + 6 = 16, nothing left for VM3 ✗')
  + t(320, 252, 'one more VM of 4 GB will not start', { s: 13, w: 700, c: C.red }));
/* ── 3.2 ── */
const table = (y, cols, widths, rows, o = {}) => { const xs = widths.reduce((a, w) => [...a, a[a.length - 1] + w], [24]); const rh = o.rh || 34;
  return cols.map((c, i) => r(xs[i], y, widths[i] - 4, rh, C.slate, { r: 6 }) + t(xs[i] + (widths[i] - 4) / 2, y + rh / 2 + 5, c, { s: 13, w: 800, c: '#fff' })).join('')
    + rows.map((row, j) => row.map((c, i) => r(xs[i], y + (j + 1) * (rh + 4), widths[i] - 4, rh, j % 2 ? '#fff' : C.pane, { st: C.line, sw: 1, r: 6 }) + t(xs[i] + (widths[i] - 4) / 2, y + (j + 1) * (rh + 4) + rh / 2 + 5, c, { s: 13, w: i ? 500 : 800, c: o.colour?.(i, c) || C.ink })).join('')).join(''); };
F['i11-vm-apps'] = svg(330, head('VM applications (2026)') + table(52, ['Application', 'Host OS', 'Price'], [196, 236, 160], [
  ['Oracle VirtualBox', 'Windows, Linux, macOS', 'free'], ['VMware Workstation Pro', 'Windows, Linux', 'free since 2024'], ['VMware Fusion Pro', 'macOS', 'free since 2024'],
  ['Parallels Desktop', 'macOS only', 'paid'], ['QEMU', 'Linux, Windows, macOS', 'free, open source'], ['Microsoft Hyper-V', 'Windows Pro / Server', 'built into Windows']],
  { colour: (i, c) => (i === 2 ? (c === 'paid' ? C.orange : C.green) : null) }));
F['i11-vbox-steps'] = svg(300, head('Creating a VM in VirtualBox')
  + [['1', 'Install', 'VirtualBox'], ['2', 'Download', 'Ubuntu .iso'], ['3', 'Machine →', 'New'], ['4', 'Name, Type,', 'Version'], ['5', 'Memory', '(RAM, MB)'], ['6', 'Virtual disk', 'VDI, dynamic'], ['7', 'Start →', 'choose .iso'], ['8', 'Install', 'Ubuntu']].map(([n, a, b], i) => {
    const row = i < 4 ? 0 : 1, col = row ? 7 - i : i, x = 28 + col * 150, y = 60 + row * 120;
    return r(x, y, 130, 84, i >= 6 ? C.mint : C.sky, { st: i >= 6 ? C.green : C.blue }) + t(x + 18, y + 24, n, { s: 16, w: 900, c: C.blue }) + t(x + 65, y + 48, a, { s: 14, w: 700 }) + t(x + 65, y + 68, b, { s: 14, w: 700 })
      + (i === 3 ? ln(x + 65, y + 88, x + 65, y + 114) : i < 7 && i !== 3 ? (row ? ln(x - 2, y + 42, x - 16, y + 42) : ln(x + 132, y + 42, x + 146, y + 42)) : ''); }).join(''));
F['i11-disk-modes'] = svg(310, head('Virtual hard disk of 50 GB: how much host space it takes')
  + ['created', 'Ubuntu (9 GB)', '+ files (20 GB)'].map((s, i) => t(150, 96 + i * 66, s, { s: 13, w: 700, a: 'end' })).join('')
  + [['Dynamically allocated', [0.4, 9, 20], C.green, C.mint], ['Fixed size', [50, 50, 50], C.orange, C.sun]].map(([h, gs, c, f], k) => t(k ? 520 : 310, 62, h, { s: 14, w: 800, c })
    + gs.map((g, i) => r(k ? 448 : 166, 76 + i * 66, Math.max(4, g * 2.8), 30, f, { st: c }) + t((k ? 448 : 166) + Math.max(4, g * 2.8) + 8, 97 + i * 66, `${g < 1 ? '≈0' : g} GB`, { s: 13, w: 800, a: 'start' })).join('')).join('')
  + t(320, 290, 'dynamic: grows with the data · fixed: all space at once, a little faster', { s: 13, w: 600, c: C.mute }));
F['i11-vm-uses'] = svg(300, head('What virtual machines are used for')
  + [['Safe testing', ['open a strange file', 'or program in a VM'], C.blue, C.sky], ['Another OS', ['a Linux app on', 'a Windows computer'], C.green, C.mint],
    ['Snapshots', ['save the state,', 'go back in one click'], C.violet, C.lav], ['Servers', ['many servers on one', 'machine in the cloud'], C.orange, C.sun]].map(([h, l, c, f], i) => card(24 + (i % 2) * 300, 56 + Math.floor(i / 2) * 118, 292, 104, h, l, c, f)).join(''));
/* ── 3.3 ── */
F['i11-tab-layers'] = svg(340, [['Front glass + touch layer', C.sky, C.blue], ['Display (LCD or OLED)', C.lav, C.violet], ['Board: CPU, RAM, flash', C.mint, C.green], ['Battery', C.sun, C.orange], ['Back case', C.gray, C.slate]].map(([s, f, c], i) => {
  const y = 30 + i * 60; return `<polygon points="60,${y + 40} 140,${y} 360,${y} 280,${y + 40}" fill="${f}" stroke="${c}" stroke-width="2"/>` + ln(372, y + 20, 404, y + 20, c, 2, false) + t(412, y + 26, s, { s: 15, w: 800, a: 'start', c }); }).join('')
  + t(320, 330, 'a tablet is a stack of layers held by the case', { s: 13, w: 600, c: C.mute }));
F['i11-touch-types'] = svg(330, [['Resistive', 'pressure bends the film', C.orange], ['Capacitive', 'the finger changes the field', C.violet]].map(([h, s, c], k) => {
  const x = 24 + k * 304; return t(x + 148, 34, h, { s: 18, w: 800, c }) + t(x + 148, 56, s, { s: 13, w: 600, c: C.mute }) + t(x + 148, 104, k ? '👆' : '✏️', { s: 34 })
    + (k ? r(x + 10, 126, 276, 16, C.gray, { st: C.slate, r: 3 }) + [0, 1, 2, 3, 4, 5, 6].map(j => r(x + 18 + j * 38, 150, 26, 10, j === 3 ? C.mint : C.lav, { st: j === 3 ? C.green : C.violet, r: 2 })).join('')
      + [-24, 0, 24].map(d => `<path d="M${x + 148 + d} 118 Q${x + 148 + d * 1.5} 134 ${x + 148 + d * 1.8} 150" stroke="${C.orange}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`).join('')
      : `<path d="M${x + 10} 126 L${x + 110} 126 Q${x + 148} 152 ${x + 186} 126 L${x + 286} 126" stroke="${C.blue}" stroke-width="5" fill="none"/>` + [40, 90, 206, 256].map(d => `<circle cx="${x + d}" cy="140" r="4" fill="${C.mute}"/>`).join('') + r(x + 10, 150, 276, 10, C.mint, { st: C.green, r: 3 }))
    + r(x + 10, 168, 276, 26, C.gray, { r: 3 }) + t(x + 148, 186, 'glass', { s: 12, w: 600, c: C.mute })
    + (k ? ['+ light touch is enough', '+ multi-touch, sharp image', '− no gloves, no plastic stylus'] : ['+ works with gloves and any stylus', '+ cheap', '− must press, worse image']).map((l, i) => t(x + 148, 230 + i * 26, l, { s: 13, w: 700, c: l[0] === '+' ? C.green : C.red })).join(''); }).join('')
  + `<line x1="320" y1="20" x2="320" y2="310" stroke="${C.line}" stroke-width="2"/>`);
F['i11-ppi'] = svg(300, r(40, 40, 300, 190, C.sky, { st: C.blue }) + ln(40, 230, 340, 40, C.red, 3, false)
  + t(190, 258, 'width 2560 px', { s: 14, w: 800, c: C.blue }) + `<text x="24" y="135" font-size="14" font-weight="800" fill="${C.blue}" text-anchor="middle" transform="rotate(-90 24 135)">height 1600 px</text>` + t(232, 152, 'diagonal 10.1"', { s: 14, w: 800, c: C.red })
  + r(368, 52, 248, 176, C.pane, { st: C.line }) + t(492, 84, 'pixels per inch', { s: 15, w: 800 }) + t(492, 120, 'PPI = √(w² + h²) ÷ d', { s: 16, w: 800, c: C.violet })
  + t(492, 152, '√(2560² + 1600²) ≈ 3019', { s: 13, w: 600 }) + t(492, 178, '3019 ÷ 10.1 ≈ 299', { s: 13, w: 600 }) + t(492, 210, 'more PPI = sharper', { s: 13, w: 700, c: C.green }));
F['i11-tab-board'] = svg(320, head('The motherboard has two sides')
  + card(24, 54, 292, 246, 'Inner side', ['charge connector', 'micro-USB, mini-HDMI', 'memory card slot', 'headphone (handsfree) jack', 'microphone, speakers', 'power button', 'Wi-Fi coaxial cable'], C.blue, C.sky)
  + card(324, 54, 292, 246, 'Outer side', ['CPU', 'RAM', 'ROM (flash memory)', 'power management chip', 'Wi-Fi, Bluetooth, FM module', 'touchscreen controller', 'camera and display connectors'], C.green, C.mint));
/* ── 3.4 ── */
F['i11-ph-display'] = svg(300, [['LCD (IPS)', ['Backlight', 'Liquid crystals', 'Colour filter'], 'black = light blocked, glows a bit', C.blue, C.sky], ['OLED (AMOLED)', ['Each pixel is a tiny LED', '', ''], 'black = pixel off, saves battery', C.violet, C.lav]].map(([h, st, s, c, f], k) => {
  const x = 24 + k * 304; return t(x + 148, 36, h, { s: 18, w: 800, c })
    + (k ? [0, 1, 2, 3, 4, 5, 6, 7].map(j => `<circle cx="${x + 40 + j * 31}" cy="140" r="12" fill="${['#EF4444', '#22C55E', '#3B82F6', '#111827'][j % 4]}"/>`).join('') + t(x + 148, 196, st[0], { s: 14, w: 700 })
      : st.map((l, i) => bar(x + 20, 62 + i * 48, 256, l, i ? f : C.sun, i ? c : C.orange, { h: 38 })).join(''))
    + t(x + 148, 248, s, { s: 13, w: 700, c: C.mute }); }).join('') + `<line x1="320" y1="20" x2="320" y2="280" stroke="${C.line}" stroke-width="2"/>`);
F['i11-ph-soc'] = svg(330, head('System on a chip (SoC): one chip, many parts')
  + r(60, 56, 380, 250, C.pane, { st: C.slate, sw: 3, r: 16 }) + t(250, 82, 'SoC', { s: 16, w: 900, c: C.slate })
  + [['CPU', 'runs programs'], ['GPU', 'draws graphics'], ['NPU', 'AI tasks'], ['Modem', '4G / 5G'], ['ISP', 'camera images'], ['Memory controller', 'talks to RAM']].map(([a, b], i) => card(76 + (i % 2) * 180, 96 + Math.floor(i / 2) * 68, 168, 58, a, [b], C.blue, C.sky).replace(`y="${96 + Math.floor(i / 2) * 68 + 50}"`, `y="${96 + Math.floor(i / 2) * 68 + 46}"`)).join('')
  + card(464, 70, 152, 96, 'RAM', ['often stacked', 'on top of the SoC'], C.green, C.mint) + card(464, 188, 152, 96, 'Storage', ['flash (UFS),', '64 GB – 1 TB'], C.orange, C.sun)
  + ln(440, 118, 462, 118, C.green) + ln(440, 236, 462, 236, C.orange));
F['i11-ph-camera'] = svg(280, head('How a phone camera makes a photo')
  + [['Light', '☀', C.sun, C.orange], ['Lens', 'focuses', C.sky, C.blue], ['Sensor', 'pixels', C.lav, C.violet], ['Processor', 'ISP', C.mint, C.green], ['File', 'JPEG / HEIC', C.gray, C.slate]].map(([a, b, f, c], i) => r(16 + i * 124, 70, 110, 84, f, { st: c }) + t(71 + i * 124, 104, a, { s: 14, w: 800, c }) + t(71 + i * 124, 130, b, { s: 13, w: 600 }) + (i < 4 ? ln(128 + i * 124, 112, 138 + i * 124, 112) : '')).join('')
  + r(120, 186, 400, 60, C.pane, { st: C.line }) + t(320, 214, 'sensor 4000 × 3000 pixels = 12 000 000', { s: 15, w: 800 }) + t(320, 236, '= 12 megapixels (MP)', { s: 14, w: 700, c: C.violet }));
F['i11-ph-sensors'] = svg(340, head('Five main sensors of a smartphone')
  + [['Accelerometer', ['tilt, shake, steps', '→ rotates the screen'], C.blue, C.sky], ['Gyroscope', ['how fast it turns', '→ games, AR, video'], C.violet, C.lav], ['Digital compass', ['magnetic north', '→ maps'], C.green, C.mint],
    ['Ambient light', ['how bright it is', '→ screen brightness'], C.orange, C.sun], ['Proximity', ['something is near', '→ screen off in a call'], C.slate, C.gray]].map(([h, l, c, f], i) => card(i < 3 ? 24 + i * 200 : 124 + (i - 3) * 200, i < 3 ? 56 : 196, 192, 120, h, l, c, f)).join(''));
/* ── 3.5 / 3.6 timelines ── */
const tl = (title, cols) => svg(340, head(title) + cols.map(([p, name, evs], k) => { const x = 24 + k * 200, c = [C.blue, C.violet, C.green][k], f = [C.sky, C.lav, C.mint][k];
  return r(x, 50, 192, 54, f, { st: c }) + t(x + 96, 72, p, { s: 15, w: 900, c }) + t(x + 96, 93, name, { s: 12, w: 700 })
    + evs.map(([y, d, w], i) => t(x + 8, 132 + i * 50, `${y} ${d}`, { s: 12, w: 800, a: 'start', c }) + t(x + 8, 150 + i * 50, w, { s: 12, w: 500, a: 'start' })).join(''); }).join(''));
F['i11-hw-time-a'] = tl('Mobile hardware 1999–2010', [['1999–2002', 'Growth of the feature phone', [[1999, 'Kyocera VP-210', 'front camera'], [1999, 'Benefon Esc!', 'GPS'], [2000, 'Sharp J-SH04', 'rear camera'], [2001, 'Siemens SL45', 'memory card 32 MB']]],
  ['2003–2006', 'Mobile data revolution', [[2003, 'Calypso C1250i', 'Wi-Fi calls'], ['', 'most phones get', 'camera, MP3, Bluetooth']]],
  ['2007–2010', 'Getting smarter', [[2007, 'Nokia 6131 NFC', 'NFC'], [2007, 'LG Prada', 'capacitive touchscreen'], [2009, 'Palm Pre', 'wireless charging']]]]);
F['i11-hw-time-b'] = tl('Mobile hardware 2011–2022', [['2011–2014', 'Life companion', [[2011, 'LG Optimus 3D', '3D, dual camera'], [2011, 'Motorola Atrix', 'fingerprint *'], [2012, 'Oppo Find 5', 'Full HD screen *']]],
  ['2015–2018', 'Size matters', [[2015, 'Fujitsu F-04G', 'iris scanner'], [2017, 'Sharp Aquos S2', 'notch'], [2018, 'Vivo X20 Plus UD', 'on-screen fingerprint'], [2018, 'FlexPai', 'foldable']]],
  ['2019–2022', 'Beginning of 5G', [[2019, 'Galaxy S10 5G', '5G network'], [2019, 'Galaxy S10', 'ultrasonic fingerprint'], [2019, 'Nokia 9', 'five rear cameras']]]]).replace('</svg>', t(320, 330, '* one of the first: sources disagree', { s: 12, w: 600, c: C.mute }) + '</svg>');
F['i11-sw-time-a'] = tl('Mobile software 1999–2010', [['1999–2002', 'Growth of the feature phone', [[1999, 'Nokia 7110', 'WAP, T9 text'], [2000, 'Symbian', 'first modern mobile OS'], [2000, 'Samsung SPH-M100', 'MP3 player'], [2002, 'SE T68i', 'MMS']]],
  ['2003–2006', 'Mobile data revolution', [[2003, 'Siemens SX1', 'AR game'], [2005, 'Opera Mini', 'full web browsing']]],
  ['2007–2010', 'Getting smarter', [[2007, 'iPhone OS 1', ''], [2008, 'Android 1.0', 'App Store, Android Market'], [2010, 'Google', 'voice control']]]]);
F['i11-sw-time-b'] = tl('Mobile software 2011–2022', [['2011–2014', 'Life companion', [[2011, 'Siri, iCloud', 'assistant, cloud'], [2011, 'Android 4.0', 'Face Unlock'], [2014, 'Galaxy S5', 'heart rate'], [2014, 'Apple Pay', 'phone payments']]],
  ['2015–2018', 'Size matters', [[2015, 'Android Pay', 'phone payments'], [2017, 'Huawei Mate 10', 'AI chip (NPU)']]],
  ['2019–2022', 'Beginning of 5G', [[2019, 'Google Maps', 'AR navigation'], [2019, '5G', 'in mobile apps']]]]);
F['i11-flag-budget'] = svg(330, head('Flagship vs budget phone') + table(52, ['', 'Flagship', 'Budget'], [150, 222, 220], [
  ['SoC', 'newest, fastest', 'older, slower'], ['Camera', '3–5 lenses, big sensor', '1–2 lenses'], ['Screen', 'OLED, 120 Hz', 'LCD, 60–90 Hz'], ['Body', 'glass, metal, waterproof', 'plastic'], ['Updates', '5–7 years', '2–3 years'], ['Price', 'high', 'low']]));
F['i11-notch'] = svg(270, head('Where the front camera went')
  + [['bezels', 'until 2016'], ['notch', '2017'], ['pop-up', '2018'], ['punch-hole', '2019'], ['under-display', '2020+']].map(([a, b], i) => { const x = 40 + i * 118;
    return r(x, 60, 84, 150, '#111827', { r: 14 }) + r(x + 6, i === 0 ? 82 : 66, 72, i === 0 ? 106 : 138, '#60A5FA', { r: 10 })
      + (i === 1 ? r(x + 28, 66, 28, 12, '#111827', { r: 5 }) : i === 2 ? r(x + 34, 46, 16, 16, '#111827', { r: 4 }) : i === 3 ? `<circle cx="${x + 42}" cy="76" r="5" fill="#111827"/>` : i === 4 ? `<circle cx="${x + 42}" cy="76" r="5" fill="#93C5FD"/>` : `<circle cx="${x + 42}" cy="72" r="4" fill="#475569"/>`)
      + t(x + 42, 234, a, { s: 13, w: 800 }) + t(x + 42, 254, b, { s: 12, w: 600, c: C.mute }); }).join(''));
F['i11-sw-update'] = svg(300, head('Why we update a phone OS')
  + [['Security', ['closes holes that', 'attackers use'], C.red, C.pink], ['New features', ['new apps, gestures,', 'camera modes'], C.blue, C.sky], ['Fixes and speed', ['bugs fixed,', 'battery lasts longer'], C.green, C.mint], ['Compatibility', ['new apps need', 'a new OS version'], C.violet, C.lav]].map(([h, l, c, f], i) => card(24 + (i % 2) * 300, 54 + Math.floor(i / 2) * 116, 292, 104, h, l, c, f)).join('')
  + t(320, 290, 'an OS without updates gets no security patches', { s: 13, w: 700, c: C.red }));
F['i11-speed'] = svg(300, head('Download a 12 GB file') + t(320, 64, 'time = size in megabits ÷ speed in Mbit/s', { s: 14, w: 700, c: C.mute })
  + [['4G', '100 Mbit/s', '96 000 ÷ 100 = 960 s', '= 16 minutes', C.orange, C.sun], ['5G', '10 000 Mbit/s', '96 000 ÷ 10 000 = 9.6 s', '≈ 10 seconds', C.green, C.mint]].map(([n, s, a, b, c, f], k) => { const x = 24 + k * 304;
    return r(x, 84, 288, 150, f, { st: c }) + t(x + 144, 120, n, { s: 26, w: 900, c }) + t(x + 144, 148, s, { s: 14, w: 700 }) + t(x + 144, 184, a, { s: 14, w: 700 }) + t(x + 144, 212, b, { s: 16, w: 900, c }); }).join('')
  + t(320, 266, '12 GB × 1000 = 12 000 MB × 8 = 96 000 Mbit', { s: 14, w: 700 }));

export const HEIGHTS = {};
for (const [k, s] of Object.entries(F)) { writeFileSync(`${OUT}inf8-${k}.svg`, s); HEIGHTS[k] = +s.match(/viewBox="0 0 640 (\d+)"/)[1]; }
console.log(JSON.stringify(HEIGHTS));
