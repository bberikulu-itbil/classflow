// Shared builders of the «Олимпиада 7» C++ lectures (module 1 «C++ тілінде бағдарламалауға кіріспе»).
// The lectures are in Kazakh and Russian: `kr(kk, ru)` fills the DSL's third (English) slot with the Russian text.
// The topic list follows Stepik course 363; every text, example and problem here is written anew for ClassFlow.
import { info, tag, titleSlide, type LabPlan, type Read, type SlideKind, type T } from '../../sheetsLab/dsl';

export const kr = (kk: string, ru: string): T => [kk, ru, ru];
export const same = (s: string): T => [s, s, s];

/** The title slide of a lecture: the course badge and a C++ picture instead of the spreadsheet design's defaults. */
export const cppTitle = (t: T, art = 'cpp-hello') => ({ ...titleSlide(t, SUBTITLE), art, badge: kr('💻 Олимпиада 7 · C++', '💻 Олимпиада 7 · C++') });

export const SUBTITLE = kr('Олимпиада 7 · 1-модуль «C++ тілінде бағдарламалауға кіріспе»', 'Олимпиада 7 · модуль 1 «Введение в программирование (C++)»');

/** A textbook page with C++ under the text (shown, not run). */
export const page = (kind: SlideKind, t: T, bullets: T[], o: { code?: string; notes?: T } & Read = {}) =>
  ({ ...info(kind, t, bullets, o), ...(o.code ? { lang: 'C++' } : {}) });

/** A slide with an interactive piece under its text (src/components/sims/CppSims.tsx). */
export const lab = (kind: SlideKind, t: T, bullets: T[], widget: object, o: { notes?: T; code?: string } & Read = {}) =>
  ({ ...page(kind, t, bullets, o), widget });

/** A runnable example: the code in an editor, compiled on the server (widget 'cpp'). */
export const play = (t: T, bullets: T[], code: string, stdin = '', notes?: T) => lab('example', t, bullets, { kind: 'cpp', code, stdin }, { notes });

export interface Test { input: string; out: string; hidden?: boolean }
/** Every reference solution, for the check script only (never stored in a lesson). */
export const REFS: { task: string; code: string; tests: Test[] }[] = [];

/** A C++ code task: the student writes the program, the tests run on the server compiler, the hidden ones show only ✓ / ✗.
 *  `ref` is the reference solution: scripts/check-olymp7-cpp.mjs runs it on the tests before the lesson is loaded. */
export const codeTask = (t: T, prompt: T, o: { starter: string; tests: Test[]; ref: string; points?: number; hints?: T[]; notes?: T }) => {
  REFS.push({ task: t[0], code: o.ref, tests: o.tests });
  const hints = (i: 0 | 1) => (o.hints || []).map(h => h[i]);
  return {
    type: 'code', lang: 'cpp', pageType: 'interactive', templateId: 'code-task', kind: 'practice', title: t[0], prompt: prompt[0], starter: o.starter,
    tests: o.tests.map((x, i) => ({ ...x, label: x.hidden ? '' : `Мысал ${i + 1}` })), points: o.points ?? 3, hints: hints(0),
    ...(o.notes ? { notes: o.notes[0] } : {}),
    ru: { title: t[1], prompt: prompt[1], hints: hints(1), ...(o.notes ? { notes: o.notes[1] } : {}) },
    en: { title: t[2], prompt: prompt[2], hints: hints(1) },
  };
};

const ENV = kr('ClassFlow: слайдтар, оқулық беттері, симуляциялар және C++ компиляторы (код серверде GCC 13, C++17 стандартымен орындалады). Код тапсырмаларын тесттер автоматты тексереді. Әр оқушыға компьютер және интернет. Үйде: Code::Blocks немесе VS Code.',
  'ClassFlow: слайды, страницы учебника, симуляции и компилятор C++ (код выполняется на сервере, GCC 13, стандарт C++17). Задачи с кодом проверяются тестами автоматически. Каждому ученику компьютер и интернет. Дома: Code::Blocks или VS Code.');
const SOURCE = (n: string) => kr(`Тақырыптар реті Stepik 363 «Введение в программирование (C++)» курсының ${n} бөлімі бойынша алынды. Мәтін, мысалдар мен есептер осы сабаққа жаңадан жазылған, барлық код компиляторда орындалып тексерілген.`,
  `Порядок тем — по разделу ${n} курса Stepik 363 «Введение в программирование (C++)». Текст, примеры и задачи написаны для этого урока заново, весь код проверен компилятором.`);
const HEALTH = kr('Экранға дейін 50–70 см. Өздік жұмыстың ортасында 1 минут көзге сергіту: алысқа қарап, көзді жұму. Құрылғы үстел үстінде, сымдарға тиіспейміз.',
  'До экрана 50–70 см. В середине самостоятельной работы минута гимнастики для глаз: посмотреть вдаль, закрыть глаза. Устройство на столе, провода не трогаем.');

/** The 45-minute plan: warmup 5, explain 10, example 8, practice 15, check 7, with the ҚМЖ fields. `d`, `t`, `ev` = student, teacher, assessment per stage. */
export const plan7 = (n: string, prior: T, x: { aim: T; diff: T; assess: T; d: T[]; t: T[]; ev: T[] }): LabPlan => {
  const k: [string, number][] = [['warmup', 5], ['explain', 10], ['example', 8], ['practice', 15], ['check', 7]];
  if (x.d.length !== 5 || x.t.length !== 5 || x.ev.length !== 5) throw new Error('plan7: five stages');
  return { prior, env: ENV, source: SOURCE(n), aim: x.aim, diff: x.diff, assess: x.assess, health: HEALTH, stages: k.map(([key, min], i) => ({ k: key, min, do: x.d[i], t: x.t[i], ev: x.ev[i] })) };
};

/** The last page: three sentences to finish. */
export const reflect = () => tag(info('check', kr('Қорытынды: бүгін не үйрендім?', 'Итог: что я узнал сегодня?'), [
  kr('Бүгін мен … үйрендім (өз сөзіңмен жалғастыр).', 'Сегодня я научился … (продолжи своими словами).'),
  kr('Ең қиын болғаны: …', 'Самым трудным было: …'),
  kr('Келесі сабақта білгім келеді: …', 'На следующем уроке хочу узнать: …'),
]), 'check', kr('2 минут. Оқушылар үш сөйлемді дәптерге жазады, 2–3 оқушы дауыстап оқиды. «Қиын» жауаптарын келесі сабақтың басында қайталаңыз.',
  'Ученики дописывают три предложения в тетрадь, 2–3 читают вслух. «Трудное» разберите в начале следующего урока.'));

export { info, tag };
