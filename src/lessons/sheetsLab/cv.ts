// Turns the plain title / content / worked-example slides of the "Spreadsheets lab" module into designed canvas slides
// (960x540 canvas, same block kinds as the PPTX import): coloured header, numbered cards, picture panel, code box, hidden solution.
// Quiz and practice slides keep their own interactive players.
import type { LabLesson } from './dsl';

type Blk = Record<string, any>;
type T3 = [string, string, string];
const KIND: Record<string, { a: string; b: string; soft: string; icon: string }> = {
  explain: { a: '#2563EB', b: '#1D4ED8', soft: '#DBEAFE', icon: '📖' },
  example: { a: '#7C3AED', b: '#6D28D9', soft: '#EDE9FE', icon: '💡' },
  exampletask: { a: '#0F766E', b: '#115E59', soft: '#CCFBF1', icon: '🧩' },
  video: { a: '#E11D48', b: '#BE123C', soft: '#FFE4E6', icon: '🎬' },
};
const INK = '#0F172A', MUTE = '#475569', PAPER = '#F1F5F9';
const SHADOW = { x: 0, y: 2.5, blur: 9, color: 'rgba(15,23,42,0.13)' };

/** Pictures in public/lec (see scripts/gen-sheetslab-art.mjs): name -> viewBox height (the width is always 640). A lesson names the picture of a slide with `art`. */
export const ART_H: Record<string, number> = { anatomy: 420, range: 380, recalc: 330, formula: 380, copy: 380, refs: 400, functions: 380, charts: 330, ifflow: 330, wallet: 380, salary: 330, hero: 420, stats: 360, countif: 360, steps: 330, analysis: 330, gdocs: 380, tabletools: 360, timetable: 380, collab: 360, mergewrap: 400, cfpanel: 380, cfformula: 360, chartsteps: 330, nestedif: 380, toolbar: 260, formats: 380,
  'dollar-bug': 360, 'compare-ops': 330, 'receipt-flow': 400, 'pct-grid': 330, 'pct-two': 330, 'pct-format': 330, 'fn-vs-formula': 300, 'insert-anatomy': 380, 'three-ways': 300, quotes: 330, 'null-zero': 300, 'insert-cols': 330, 'cf-auto': 330, 'cf-boundary': 320, 'cf-scale': 320, 'cf-rows': 330, 'sumif-parts': 330, 'crit-quotes': 300, 'large-small': 300, 'pass-flow': 300, 'two-cities': 330, conclusion: 320, 'filter-funnel': 340, 'sort-dir': 330, 'sort-broken': 330, 'pivot-idea': 360, 'pivot-editor': 340, 'groupby-flow': 330, 'sum-count': 300, 'chart-types': 330, 'chart-pie-math': 330, 'chart-flow': 330, 'chart-axis': 330, 'project-steps': 300, 'goods-schema': 330, 'db-types': 330, 'calc-stored': 330, 'pie-money': 330, 'chart-parts': 340, 'if-args': 300, 'if-mistakes': 330, 'model-parts': 340, 'what-if': 320, 'pct-three': 330, 'pct-mistake': 300, 'pay-pipeline': 320, 'if-order': 330,
  // C++ lectures (scripts/gen-cpp-art.mjs)
  'cpp-ipo': 300, 'cpp-judge': 340, 'cpp-verdicts': 330, 'cpp-hello': 330, 'cpp-ide': 380, 'cpp-build': 260, 'cpp-cout': 320, 'cpp-errors': 300, 'cpp-int-box': 320, 'cpp-divmod': 300, 'cpp-digits': 330, 'cpp-overflow': 320,
  // Informatics 11 chapter 3, hardware and mobile devices (scripts/gen-info11-art.mjs)
  'i11-vm-idea': 300, 'i11-vm-kinds': 320, 'i11-hyper-types': 340, 'i11-ram-share': 270, 'i11-vm-apps': 330, 'i11-vbox-steps': 300, 'i11-disk-modes': 310, 'i11-vm-uses': 300, 'i11-tab-layers': 340, 'i11-touch-types': 330, 'i11-ppi': 300, 'i11-tab-board': 320, 'i11-ph-display': 300, 'i11-ph-soc': 330, 'i11-ph-camera': 280, 'i11-ph-sensors': 340, 'i11-hw-time-a': 340, 'i11-hw-time-b': 340, 'i11-sw-time-a': 340, 'i11-sw-time-b': 340, 'i11-flag-budget': 330, 'i11-notch': 270, 'i11-sw-update': 300, 'i11-speed': 300,
  // Informatics 10 chapter 3, Python strings (scripts/gen-py10-art.mjs)
  'py-string-boxes': 300, 'py-slice': 300, 'py-immutable': 320, 'py-quotes': 300, 'py-concat': 300, 'py-case': 300, 'py-find': 320, 'py-method': 260, 'py-count': 280, 'py-replace': 300, 'py-strip': 300, 'py-chain': 320,
  'py-def': 300, 'py-callflow': 320, 'py-return-print': 320, 'py-scope': 320, 'py-round': 300, 'py-minmax': 300, 'py-sorted': 320, 'py-read-numbers': 300,
  'py-dict': 300, 'py-dict-ops': 320, 'py-dict-methods': 320, 'py-dict-count': 300,
  'py-bubble': 320, 'py-merge-tree': 320, 'py-merge-step': 300, 'py-sort-count': 300, 'py-subarray': 260, 'py-three-loops': 320, 'py-growth': 300, 'py-kadane': 320,
  'py-graph': 300, 'py-graph-kinds': 300, 'py-adj-matrix': 300, 'py-adj-list': 300, 'py-dfs-steps': 260, 'py-dfs-code': 320, 'py-components': 280, 'py-bfs-steps': 260, 'py-stack-queue': 280, 'py-bfs-layers': 300, 'py-grid-bfs': 300, 'py-islands': 300 };

/** Largest font size (px of the 960 canvas) at which both languages of a text fit the box. */
export function fit(texts: string[], w: number, h: number, max: number, min: number, lh = 1.28): number {
  for (let s = max; s >= min; s--) {
    const cpl = Math.max(1, Math.floor((w / (s * 0.56)) * 0.93));
    const need = Math.max(...texts.map(t => t.split('\n').reduce((n, p) => n + Math.max(1, Math.ceil(p.length / cpl)), 0))) * s * lh;
    if (need <= h) return s;
  }
  return min;
}

class Page {
  blocks: Blk[] = [];
  private n = 0;
  private id = () => `c${++this.n}`;
  rect(x: number, y: number, w: number, h: number, fill: string, o: { r?: number; gradient?: string; shadow?: boolean; stroke?: string; sw?: number; shape?: 'rect' | 'ellipse' } = {}) {
    this.blocks.push({ id: this.id(), kind: 'shape', exact: true, shape: o.shape || 'rect', fill, x, y, w, h, appearance: { radius: o.r ?? 0, ...(o.gradient ? { gradient: o.gradient } : {}), ...(o.shadow ? { shadow: SHADOW } : {}), ...(o.stroke ? { stroke: o.stroke, strokeWidth: o.sw || 2 } : {}) } });
  }
  text(x: number, y: number, w: number, h: number, tt: [string, string, string], size: number, o: { color?: string; bold?: boolean; align?: 'left' | 'center' | 'right'; valign?: 'top' | 'middle' | 'bottom'; hide?: boolean; weight?: number; lh?: number } = {}) {
    // stored lean: `text` is the kk variant, the default ink and left alignment are omitted, `weight` replaces bold
    const color = o.color && o.color !== INK ? o.color : undefined, weight = o.weight || (o.bold ? 700 : 500);
    this.blocks.push({
      id: this.id(), kind: 'text', exact: true, x, y, w, h, variants: { kk: tt[0], ru: tt[1], en: tt[2] }, size, ...(o.align && o.align !== 'left' ? { align: o.align } : {}), ...(color ? { color } : {}), ...(o.hide ? { hide: true } : {}),
      appearance: { ...(o.valign === 'top' || o.valign === 'bottom' ? { valign: o.valign } : { valign: 'middle' }), lineHeight: Math.round(size * (o.lh || 1.28)), weight },
    });
  }
  image(src: string, alt: string, x: number, y: number, w: number, h: number) {
    this.blocks.push({ id: this.id(), kind: 'image', exact: true, src, alt, x, y, w, h, appearance: { fit: 'contain' } });
  }
  code(code: string, x: number, y: number, w: number, h: number, size: number) {
    this.blocks.push({ id: this.id(), kind: 'code', exact: true, code, lang: 'text', x, y, w, h, size });
  }
  /** Picture on a white card, vertically centred in the area y0..y1. */
  picture(name: string, alt: string, x: number, w: number, y0: number, y1: number) {
    const iw = w - 16, ih = Math.min(iw * ART_H[name] / 640, y1 - y0 - 16), cw = Math.min(iw, ih * 640 / ART_H[name]);
    const ch = ih + 16, cy = y0 + (y1 - y0 - ch) / 2;
    this.rect(x, cy, w, ch, '#FFFFFF', { r: 18, shadow: true });
    this.image(`lec/inf8-${name}.svg`, alt, x + (w - cw) / 2, cy + 8, cw, ih);
  }
  header(title: [string, string, string], k: { a: string; b: string; soft: string; icon: string }) {
    this.rect(0, 0, 960, 540, PAPER);
    this.rect(0, 0, 960, 96, '#FFFFFF');
    this.rect(0, 92, 960, 5, k.a, { gradient: `linear-gradient(90deg, ${k.a}, ${k.b} 55%, ${k.soft})` });
    this.rect(36, 20, 54, 54, k.a, { r: 16, gradient: `linear-gradient(135deg, ${k.a}, ${k.b})`, shadow: true });
    this.text(36, 20, 54, 54, [k.icon, k.icon, k.icon], 28, { align: 'center', color: '#FFFFFF' });
    this.text(108, 12, 816, 72, title, fit(title, 816, 72, 36, 22, 1.15), { bold: true, weight: 800 });
  }
}

const done = (p: Page, s: any, kind: string, bg = PAPER, bgGradient?: string) => ({
  type: 'canvas', pageType: 'slide', templateId: 'canvas-blank', ...(kind ? { kind } : {}), title: s.title, bg, ...(bgGradient ? { bgGradient } : {}), blocks: p.blocks,
  ...(s.notes ? { notes: s.notes } : {}), ...(s.sheet ? { sheet: s.sheet } : {}),
  ru: { title: s.ru?.title ?? s.title, ...(s.ru?.notes ? { notes: s.ru.notes } : {}) }, en: { title: s.en?.title ?? s.title, ...(s.en?.notes ? { notes: s.en.notes } : {}) },
});

function titleSlide(s: any, art?: string) {
  const p = new Page();
  p.rect(0, 0, 960, 540, '#0F766E', { gradient: 'linear-gradient(135deg, #0F766E 0%, #115E59 48%, #0F172A 100%)' });
  p.rect(-120, 330, 420, 420, 'rgba(255,255,255,0.06)', { shape: 'ellipse' });
  p.rect(640, -140, 380, 380, 'rgba(45,212,191,0.14)', { shape: 'ellipse' });
  p.rect(48, 56, 250, 40, 'rgba(255,255,255,0.16)', { r: 20 });
  // `badge` lets another course name itself (the default is the Grade 8 spreadsheets chapter this design was made for)
  p.text(48, 56, 250, 40, s.badge || ['📊 Информатика · 8-сынып', '📊 Информатика · 8 класс', '📊 Informatics · Grade 8'], 17, { color: '#CCFBF1', bold: true, align: 'center' });
  const t: T3 = [s.title, s.ru?.title ?? s.title, s.en?.title ?? s.title], sub: T3 = [s.subtitle || '', s.ru?.subtitle ?? s.subtitle ?? '', s.en?.subtitle ?? s.subtitle ?? ''];
  p.text(48, 128, 500, 220, t, fit(t, 500, 220, 52, 30, 1.15), { bold: true, weight: 800, color: '#FFFFFF', valign: 'middle' });
  p.rect(48, 362, 96, 6, '#FBBF24', { r: 3 });
  p.text(48, 386, 500, 70, sub, 22, { color: '#99F6E4', valign: 'top' });
  p.rect(572, 92, 340, 356, '#FFFFFF', { r: 26, shadow: true });
  p.image(`lec/inf8-${art || 'hero'}.svg`, s.badge ? s.badge[0] : 'Spreadsheet', 580, 100 + (340 - 340 * ART_H[art || 'hero'] / 640) / 2, 324, 324 * ART_H[art || 'hero'] / 640);
  return done(p, s, '', '#0F766E', 'linear-gradient(135deg, #0F766E 0%, #115E59 48%, #0F172A 100%)');
}

/** Numbered cards in the box x,y,w,h (centred vertically when they do not fill it). */
function cards(p: Page, items: T3[], x: number, y: number, w: number, h: number, k: { a: string; b: string; soft: string }) {
  const gap = 10, ch = Math.min(112, (h - gap * (items.length - 1)) / items.length), total = ch * items.length + gap * (items.length - 1);
  const size = Math.min(...items.map(t => fit(t, w - 88, ch - 14, 24, 14)));
  items.forEach((t, i) => {
    const cy = y + (h - total) / 2 + i * (ch + gap);
    p.rect(x, cy, w, ch, '#FFFFFF', { r: 16, shadow: true });
    p.rect(x + 14, cy + ch / 2 - 20, 40, 40, k.a, { shape: 'ellipse', gradient: `linear-gradient(135deg, ${k.a}, ${k.b})` });
    p.text(x + 14, cy + ch / 2 - 20, 40, 40, [String(i + 1), String(i + 1), String(i + 1)], 20, { align: 'center', color: '#FFFFFF', weight: 800 });
    p.text(x + 68, cy + 6, w - 84, ch - 12, t, size, { color: INK });
  });
}

const tri = (s: any, key: string): T3[] => { // the same list in the three languages -> one [kk, ru, en] per item
  const kk: string[] = s[key] || [], ru: string[] = s.ru?.[key] || kk, en: string[] = s.en?.[key] || ru;
  return kk.map((t, i) => [t, ru[i] ?? t, en[i] ?? ru[i] ?? t]);
};

function contentSlide(s: any, art: string | undefined) {
  const k = KIND[s.kind] || KIND.explain, p = new Page();
  p.header([s.title, s.ru?.title ?? s.title, s.en?.title ?? s.title], k);
  const items = tri(s, 'bullets');
  const y0 = 116, lines = s.code ? String(s.code).split('\n') : [], longest = Math.max(0, ...lines.map((l: string) => l.length));
  if (s.code && !art) { // no picture: the code box runs under the cards over the full width
    const size = Math.max(13, Math.min(19, Math.floor(848 / (longest * 0.62)))), h = Math.min(176, Math.round(lines.length * size * 1.45 + 30));
    p.code(s.code, 40, 520 - h, 880, h, size);
    cards(p, items, 40, y0, 880, 520 - h - 12 - y0, k);
  } else if (s.code && art) { // picture and code share the right column, the cards get the full height on the left
    const w = 340, size = Math.max(12, Math.min(15, Math.floor((w - 32) / (longest * 0.62)))), h = Math.min(190, Math.round(lines.length * size * 1.45 + 26));
    cards(p, items, 40, y0, 520, 520 - y0, k);
    p.picture(art, s.title, 580, w, y0, 520 - h - 12);
    p.code(s.code, 580, 520 - h, w, h, size);
  } else {
    cards(p, items, 40, y0, art ? 520 : 880, 520 - y0, k);
    if (art) p.picture(art, s.title, 580, 340, y0, 520);
  }
  return done(p, s, s.kind);
}

function solutionSlide(s: any, art: string | undefined) {
  const k = KIND.exampletask, p = new Page(), [task, steps, result] = s.sections, rt = s.ru?.sections || s.sections, et = s.en?.sections || rt;
  p.header([s.title, s.ru?.title ?? s.title, s.en?.title ?? s.title], k);
  const label = (x: number, y: number, tt: T3, color: string) => p.text(x, y, 300, 22, tt, 14, { color, bold: true, weight: 800, valign: 'middle' });
  const yTop = 116, bottom = 520, solH = 96, solY = bottom - solH;
  let mainX = 40, mainW = 880, mainY = yTop;
  const taskT: T3 = [task.text, rt[0].text, et[0].text];
  if (art) {
    const tw = 400, th = Math.min(190, 56 + Math.ceil(Math.max(...taskT.map(t => t.length)) / 22) * 30);
    p.rect(40, yTop, tw, th, k.soft, { r: 18, shadow: true });
    label(60, yTop + 12, ['ШАРТЫ', 'УСЛОВИЕ', 'TASK'], k.b);
    p.text(60, yTop + 38, tw - 40, th - 48, taskT, fit(taskT, tw - 40, th - 48, 26, 16), { bold: true, valign: 'top' });
    p.picture(art, s.title, 40, tw, yTop + th + 12, bottom);
    mainX = 470; mainW = 450;
  } else {
    const th = 74;
    p.rect(40, yTop, 880, th, k.soft, { r: 18, shadow: true });
    label(60, yTop + 8, ['ШАРТЫ', 'УСЛОВИЕ', 'TASK'], k.b);
    p.text(60, yTop + 28, 840, th - 32, taskT, fit(taskT, 840, th - 32, 26, 16), { bold: true });
    mainY = yTop + th + 12;
  }
  const kkS: string[] = steps.bullets, ruS: string[] = rt[1].bullets, enS: string[] = et[1].bullets;
  const st = kkS.map((t, i) => [t, ruS[i] ?? t, enS[i] ?? t] as T3);
  cards(p, st, mainX, mainY, mainW, solY - 12 - mainY, k);
  const res: T3 = [result.text, rt[2].text, et[2].text];
  p.rect(mainX, solY, mainW, solH, '#10B981', { r: 18, gradient: 'linear-gradient(135deg, #059669, #10B981)', shadow: true });
  label(mainX + 18, solY + 8, ['✅ ШЕШІМІ (басып ашыңыз)', '✅ РЕШЕНИЕ (нажмите, чтобы открыть)', '✅ SOLUTION (click to reveal)'], '#D1FAE5');
  p.text(mainX + 18, solY + 34, mainW - 36, solH - 42, res, fit(res, mainW - 36, solH - 42, 26, 16), { color: '#FFFFFF', bold: true, hide: true });
  return done(p, s, 'exampletask');
}

/** The canvas page for a slide stored as `design: 'lab'` (the lesson keeps plain, editable text; the page is drawn when it is shown).
 *  A video slide keeps its own player instead of a canvas. */
export function designSlide(s: any) {
  if (s?.design !== 'lab' || s.video) return s;
  const art = typeof s.art === 'string' && s.art in ART_H ? s.art : undefined;
  if (s.type === 'title') return titleSlide(s, art);
  if (s.type === 'content') return contentSlide(s, art);
  if (s.type === 'solution') return solutionSlide(s, art);
  return s;
}

/** Marks the title, content and worked-example slides of a lesson for the designed look. */
/** A lesson whose quizzes all keep the correct option in one position teaches "always A": move it to a different place in every quiz (kk, ru and en alike). */
export function spreadAnswers(slides: any[]): any[] {
  const qz = slides.filter(s => s.type === 'quiz' && !s.qvariants);
  if (qz.length < 2 || new Set(qz.map(q => q.answer)).size > 1) return slides;
  let n = 0;
  return slides.map(s => {
    if (s.type !== 'quiz' || s.qvariants) return s;
    const to = (++n * 3) % s.options.length; // 3, 2, 1, 0, 3 … for four options
    const mv = (a: any[]) => { const b = a.filter((_, i) => i !== s.answer); b.splice(to, 0, a[s.answer]); return b; };
    return { ...s, options: mv(s.options), answer: to, ru: { ...s.ru, options: mv(s.ru.options) }, en: { ...s.en, options: mv(s.en.options) } };
  });
}

export function markLesson<L extends { slides: any[] }>(l: L): L {
  return { ...l, slides: spreadAnswers(l.slides).map((s: any) => {
    if (!['title', 'content', 'solution'].includes(s.type) || s.demoSheet || s.sql || s.widget) return s; // a demo sheet slide has its own page, an SQL page keeps room for the editor
    if (s.art && !(s.art in ART_H)) throw new Error(`unknown picture ${s.art}`);
    return { ...s, design: 'lab' };
  }) };
}
