// Same checks as scale.mjs, without a browser. Needs jsdom and the app bundled as one IIFE:
//   npx esbuild src/main.tsx --bundle --format=iife --outfile=/tmp/app.js --loader:.css=empty --external:fs --external:path --external:crypto --define:__APP_VERSION__=\"dev\" --define:import.meta.env.PROD=false
// then set APP below to that file and run: node replica/e2e/scale_jsdom.mjs
// jsdom run of the scale screens on demo data (no real browser in this container). Mirrors replica/e2e/scale.mjs.
import { JSDOM } from 'jsdom'; import fs from 'node:fs';
const APP = fs.readFileSync(process.env.APP || '/tmp/app.js', 'utf8');
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n, x); };
const errors = [];
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/?demo=teacher#lesson/l1', runScripts: 'outside-only', pretendToBeVisual: true });
const w = dom.window, d = w.document;
w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }; w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
w.fetch = async () => { throw new Error('offline'); };
w.addEventListener('error', e => errors.push(String(e.error || e.message)));
const origErr = w.console.error; w.console.error = (...a) => { errors.push(a.map(String).join(' ').slice(0, 200)); };
w.eval(APP);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { const v = f(); if (v) return v; await sleep(50); } return null; };
const text = () => d.body.textContent;
const byText = (sel, t) => [...d.querySelectorAll(sel)].find(e => e.textContent.trim().includes(t));
const btn = t => [...d.querySelectorAll('button')].find(b => b.textContent.trim() === t || b.getAttribute('aria-label') === t);
const click = el => { el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const setVal = (el, v) => {
  const proto = el.tagName === 'SELECT' ? w.HTMLSelectElement.prototype : w.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
  el.dispatchEvent(new w.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
};
const labelled = t => { const l = byText('label', t); return l ? d.getElementById(l.htmlFor) : d.querySelector(`[aria-label="${t}"]`); };
const go = async hash => { w.location.hash = hash; await sleep(300); };
const allQ = async () => { const i = await until(() => d.querySelector('input[name=quarter][value="0"]')); click(i); await sleep(200); const t = await until(() => d.getElementById('lc-tab-c7b')); click(t); await sleep(200); };
const grades = () => { const t = [...d.querySelectorAll('table')].find(x => x.querySelector('caption')?.textContent.includes('Осы сыныптың')); return t ? [...t.querySelectorAll('tbody tr')].map(r => [...r.querySelectorAll('th,td')].at(-1).textContent.trim()).sort() : null; };

await until(() => text().includes('Бағалау шкаласы'));
ok('S1 card says the default scale is used', text().includes('Әдепкі шкала қолданылып тұр'));
ok('S1 chips show the ranges', [...d.querySelectorAll('ul[aria-label="Шкала"] li')].some(l => l.textContent.includes('100–199 ұпай → 5')));
await allQ(); await until(() => grades());
ok('S2 «Баға» column: one grade per lesson, oldest first', JSON.stringify(grades()) === JSON.stringify(['5 · 9', '7 · 7', '9 · 5']), JSON.stringify(grades()));

click(btn('Осы сабаққа шкала қою')); await sleep(100);
setVal(labelled('Сабақтың толық ұпайы'), '400'); await sleep(50);
click(btn('Біркелкі толтыру')); await sleep(100);
ok('S3 even fill makes 10 rows', d.querySelectorAll('input[aria-label$="ұпайдан бастап"]').length === 10);
setVal(labelled('Тексеріп көру: ұпай'), '150'); await sleep(50);
ok('S3 try a number: 150 -> 4', (byText('[role=status]', '150 ұпай')?.textContent || '').includes('баға 4'));
setVal(d.querySelector('[aria-label="3-жол: баға"]'), '1'); await sleep(50);
ok('S4 falling grade refused', (d.querySelector('[role=alert]')?.textContent || '').includes('төмен') && btn('Шкаланы сақтау').disabled);
setVal(d.querySelector('[aria-label="3-жол: баға"]'), '3'); await sleep(50);
click(btn('Шкаланы сақтау'));
await until(() => text().includes('Осы сабақтың өз шкаласы'));
ok('S5 grades follow the lesson scale', JSON.stringify(grades()) === JSON.stringify(['3 · 8', '6 · 7', '8 · 4']), JSON.stringify(grades()));
ok('S6 stored in browser storage', (w.localStorage.getItem(Object.keys(w.localStorage).find(k => k.startsWith('cf_scales_')) || '') || '').includes('"lesson_id":"l1"'));
ok('S6 local note shown', text().includes('Шкала әзірге осы браузерде сақталады'));

await go('lesson/l2'); await until(() => text().includes('Бағалау шкаласы'));
ok('S7 other lesson keeps the default', text().includes('Әдепкі шкала қолданылып тұр'));
await go('lesson/l1'); await until(() => text().includes('Осы сабақтың өз шкаласы'));
click(btn('Әдепкіге қайту'));
ok('S8 «Әдепкіге қайту» goes back to the default', !!await until(() => text().includes('Әдепкі шкала қолданылып тұр')));

await go('settings/scale'); await until(() => text().includes('Әдепкі шкала') && d.querySelector('[aria-label="2-жол: ұпайдан бастап"]'));
ok('S9 settings tab in the menu', [...d.querySelectorAll('a')].some(a => a.getAttribute('href') === '#settings/scale' && a.textContent.includes('Бағалау шкаласы')));
setVal(d.querySelector('[aria-label="2-жол: ұпайдан бастап"]'), '60'); await sleep(50);
click(btn('Шкаланы сақтау'));
ok('S10 default saved', !!await until(() => text().includes('Әдепкі шкала сақталды')) && d.querySelector('ul[aria-label="Шкала"] li').textContent.includes('0–59'));
click(btn('Әдепкі шкаланы өшіру'));
await until(() => text().includes('Әдепкі шкала өшірілді'));
await go('lesson/l1'); await until(() => text().includes('Шкала қойылмаған'));
await allQ(); await until(() => grades());
ok('S11 no scale: no «Баға» column', ![...d.querySelectorAll('table thead th')].some(th => th.textContent.trim() === 'Баға'));
ok('S12 settings link from the lesson card', [...d.querySelectorAll('a')].some(a => a.getAttribute('href') === '#settings/scale'));
const real = errors.filter(e => !/offline|Failed to fetch|act\(|not wrapped in act/i.test(e));
ok('no page errors', !real.length, JSON.stringify(real.slice(0, 3)));
console.log(bad ? bad + ' FAILED' : 'all pass'); process.exit(bad ? 1 : 0);
