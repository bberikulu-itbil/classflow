// Points scale (src/journal/ScaleEditor.tsx) on demo data: default scale in settings, the lesson card, the «Баға» column.
// Needs dist/ built. Run: NODE_PATH=<folder with playwright> node replica/e2e/scale.mjs   (SHOTS=dir saves screenshots)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // global install: NODE_PATH
const DIST = process.env.DIST || path.resolve('dist'), SHOTS = process.env.SHOTS;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(DIST)) return r.end();
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(5219);
const B = 'http://127.0.0.1:5219/';
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n, x); };
const errors = [];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.route('**/*', r => { const u = r.request().url(); (u.startsWith(B) || u.includes('cdn.tailwindcss.com') || u.includes('fonts.g')) ? r.continue() : r.abort(); });
const pg = await ctx.newPage();
pg.on('pageerror', e => errors.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text())) errors.push(m.text()); });
const shot = async n => SHOTS && pg.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: true });
// class tabs sort by name, so 7A opens first: pick 7B, the class with two lessons
const allQ = async () => { await pg.locator('label:has(input[name=quarter][value="0"])').first().click(); await pg.locator('#lc-tab-c7b').click(); await pg.locator('table:has(caption:text("Осы сыныптың"))').waitFor(); };
const srt = rows => JSON.stringify(rows.map(r => r.at(-1)).sort());
const gradeCol = async () => pg.locator('table:has(caption:text("Осы сыныптың")) tbody tr').evaluateAll(rs => rs.map(r => [...r.querySelectorAll('th,td')].map(c => c.textContent.trim())));

// 1. lesson page uses the demo default scale (0,50,100,200,300,400 -> 1,3,5,7,9,10); 7B had two lessons: 300 then 150 / 200 then 250 / 100 then 300
await pg.goto(B + '?demo=teacher#lesson/l1');
await pg.getByRole('heading', { name: 'Бағалау шкаласы' }).waitFor(); await allQ();
ok('S1 card says the default scale is used', await pg.getByText('Әдепкі шкала қолданылып тұр').isVisible());
ok('S1 chips show the ranges', (await pg.locator('ul[aria-label="Шкала"] li').allInnerTexts()).join('|').includes('100–199 ұпай → 5'));
let rows = await gradeCol();
ok('S2 «Баға» column: one grade per lesson, oldest first', srt(rows) === JSON.stringify(['5 · 9', '7 · 7', '9 · 5']), JSON.stringify(rows));
await shot('1-lesson-default');

// 2. give this lesson its own scale with the even fill: full 400 points -> 40 per grade
await pg.getByRole('button', { name: 'Осы сабаққа шкала қою' }).click();
await pg.getByLabel('Сабақтың толық ұпайы').fill('400');
await pg.getByRole('button', { name: 'Біркелкі толтыру' }).click();
ok('S3 even fill makes 10 rows', await pg.locator('input[aria-label$="ұпайдан бастап"]').count() === 10);
await pg.getByLabel('Тексеріп көру: ұпай').fill('150');
ok('S3 try a number: 150 -> 4', (await pg.getByRole('status').filter({ hasText: '150 ұпай' }).innerText()).includes('баға 4'));
// a falling grade is refused before saving
await pg.getByLabel('3-жол: баға').selectOption('1');
ok('S4 falling grade refused', (await pg.getByRole('alert').first().innerText()).includes('төмен') && await pg.getByRole('button', { name: 'Шкаланы сақтау' }).isDisabled());
await pg.getByLabel('3-жол: баға').selectOption('3');
await shot('2-editor');
await pg.getByRole('button', { name: 'Шкаланы сақтау' }).click();
await pg.getByText('Осы сабақтың өз шкаласы').waitFor();
rows = await gradeCol();
ok('S5 grades follow the lesson scale', srt(rows) === JSON.stringify(['3 · 8', '6 · 7', '8 · 4']), JSON.stringify(rows));
await pg.reload(); await pg.getByText('Осы сабақтың өз шкаласы').waitFor();
ok('S6 kept after reload (browser storage in demo)', true);
ok('S6 local note shown', await pg.getByText('Шкала әзірге осы браузерде сақталады').isVisible());

// 3. another lesson still uses the default; back to default removes the own scale
await pg.goto(B + '?demo=teacher#lesson/l2'); await pg.getByText('Әдепкі шкала қолданылып тұр').waitFor();
ok('S7 other lesson keeps the default', true);
await pg.goto(B + '?demo=teacher#lesson/l1'); await pg.getByText('Осы сабақтың өз шкаласы').waitFor();
await pg.getByRole('button', { name: 'Әдепкіге қайту' }).click();
await pg.getByText('Әдепкі шкала қолданылып тұр').waitFor();
ok('S8 «Әдепкіге қайту» goes back to the default', true);

// 4. settings: change the default; remove it -> lesson shows "no scale", no «Баға» column
await pg.goto(B + '?demo=teacher#settings/scale'); await pg.getByRole('heading', { name: 'Әдепкі шкала' }).waitFor();
ok('S9 settings tab exists in the menu', await pg.getByRole('link', { name: 'Бағалау шкаласы' }).first().isVisible());
await pg.getByLabel('2-жол: ұпайдан бастап').fill('60');
await pg.getByRole('button', { name: 'Шкаланы сақтау' }).click();
await pg.getByText('Әдепкі шкала сақталды').waitFor();
ok('S10 default saved', (await pg.locator('ul[aria-label="Шкала"] li').first().innerText()).includes('0–59'));
await shot('3-settings');
await pg.getByRole('button', { name: 'Әдепкі шкаланы өшіру' }).click(); await pg.getByText('Әдепкі шкала өшірілді').waitFor();
await pg.goto(B + '?demo=teacher#lesson/l1'); await pg.getByText('Шкала қойылмаған').waitFor();
ok('S11 no scale: no «Баға» column', !(await pg.locator('table thead th').allInnerTexts()).includes('Баға'));
await shot('4-no-scale');
// phone width: the editor fits
await pg.setViewportSize({ width: 390, height: 800 });
await pg.getByRole('button', { name: 'Осы сабаққа шкала қою' }).click();
const over = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
ok('S12 phone: no sideways scroll', over <= 1, 'overflow ' + over);
await shot('5-phone');
ok('no page errors', !errors.length, JSON.stringify(errors.slice(0, 3)));
await b.close(); srv.close();
console.log(bad ? bad + ' FAILED' : 'all pass'); process.exit(bad ? 1 : 0);
