// Shared builders of Informatics 10, chapter 3 "Programming" (Python): lessons 3.1–3.3 on strings, in Kazakh, Russian and English.
// The topic order follows the Grade 10 textbook; every text, example and task here is written anew. Code runs in the browser (Pyodide).
import { info, tag, titleSlide, type LabPlan, type Read, type SlideKind, type T } from '../sheetsLab/dsl';
export { levels, same } from '../info10/lib';
export { reflect } from '../sheetsLab7/lib';

export const SUBTITLE: T = ['Информатика 10-сынып · 3-тарау «Бағдарламалау»', 'Информатика 10 класс · глава 3 «Программирование»', 'Informatics Grade 10 · Chapter 3 “Programming”'];
export const pyTitle = (t: T, art: string) => ({ ...titleSlide(t, SUBTITLE), art, badge: ['🐍 Информатика 10 · Python', '🐍 Информатика 10 · Python', '🐍 Informatics 10 · Python'] as T });

/** A textbook page; `code` is Python shown under the text (not run). */
export const page = (kind: SlideKind, t: T, bullets: T[], o: { code?: string; notes?: T } & Read = {}) => ({ ...info(kind, t, bullets, o), ...(o.code ? { lang: 'Python' } : {}) });
/** A slide with an interactive piece under its text (src/components/sims/PySims.tsx, CppSims.tsx). */
export const lab = (kind: SlideKind, t: T, bullets: T[], widget: object, o: { notes?: T; code?: string } & Read = {}) => ({ ...page(kind, t, bullets, o), widget });
/** A runnable Python example (the playground widget with py: true). */
export const play = (t: T, bullets: T[], code: string, stdin = '', notes?: T) => lab('example', t, bullets, { kind: 'cpp', py: true, code, stdin }, { notes });

export interface Test { input: string; out: string; hidden?: boolean }
/** Every reference solution, for scripts/check-info10-py.mjs only (never stored in a lesson). */
export const REFS: { task: string; code: string; tests: Test[] }[] = [];
/** A Python code task: the student's program runs on the tests in the browser; hidden tests show only ✓ / ✗. */
export const pyTask = (t: T, prompt: T, o: { starter: string; tests: Test[]; ref: string; points?: number; hints?: T[]; notes?: T }) => {
  REFS.push({ task: t[2], code: o.ref, tests: o.tests });
  const h = (i: 0 | 1 | 2) => (o.hints || []).map(x => x[i]);
  return {
    type: 'code', pageType: 'interactive', templateId: 'code-task', kind: 'practice', title: t[0], prompt: prompt[0], starter: o.starter,
    tests: o.tests.map((x, i) => ({ ...x, label: x.hidden ? '' : `Мысал ${i + 1}` })), points: o.points ?? 3, hints: h(0), ...(o.notes ? { notes: o.notes[0] } : {}),
    ru: { title: t[1], prompt: prompt[1], hints: h(1), ...(o.notes ? { notes: o.notes[1] } : {}) },
    en: { title: t[2], prompt: prompt[2], hints: h(2), ...(o.notes ? { notes: o.notes[2] } : {}) },
  };
};

const ENV: T = ['ClassFlow: слайдтар, оқулық беттері, жол симуляциялары, іске қосылатын Python мысалдары және автотесті бар код тапсырмалары (Python браузерде орындалады, ештеңе орнатудың қажеті жоқ). Әр оқушыға компьютер және интернет.',
  'ClassFlow: слайды, страницы учебника, симуляции строк, запускаемые примеры на Python и задачи с автотестами (Python работает в браузере, ничего устанавливать не нужно). Каждому ученику компьютер и интернет.',
  'ClassFlow: slides, textbook pages, string simulations, runnable Python examples and code tasks with automatic tests (Python runs in the browser, nothing to install). A computer and the internet per student.'];
const SOURCE = (n: string): T => [`Информатика 10-сынып оқулығы, 3-тарау «Programming», ${n} тақырыбы бойынша. Мәтін, мысалдар мен тапсырмалар осы сабаққа жаңадан жазылған, барлық код python3-те орындалып тексерілген.`,
  `По теме ${n} главы 3 «Programming» учебника информатики 10 класса. Текст, примеры и задачи написаны для урока заново, весь код проверен в python3.`,
  `Grade 10 Informatics textbook, chapter 3 “Programming”, topic ${n}. Texts, examples and tasks are written anew for this lesson; all code was run and checked in python3.`];
const HEALTH: T = ['Экранға дейін 50–70 см. Өздік жұмыстың ортасында 1 минут көзге сергіту: алысқа қарап, көзді жұму. Құрылғы үстел үстінде.',
  'До экрана 50–70 см. В середине самостоятельной работы минута гимнастики для глаз: посмотреть вдаль, закрыть глаза. Устройство на столе.',
  'Keep 50–70 cm from the screen. Halfway through the practice, one minute for the eyes: look far away, close them. The device stays on the desk.'];

/** The 45-minute plan: warmup 5, explain 10, example 8, practice 15, check 7. `d`, `t`, `ev` = student, teacher, assessment per stage. */
export const plan10 = (n: string, prior: T, x: { aim: T; diff: T; assess: T; d: T[]; t: T[]; ev: T[] }): LabPlan => {
  const k: [string, number][] = [['warmup', 5], ['explain', 10], ['example', 8], ['practice', 15], ['check', 7]];
  if (x.d.length !== 5 || x.t.length !== 5 || x.ev.length !== 5) throw new Error('plan10: five stages');
  return { prior, env: ENV, source: SOURCE(n), aim: x.aim, diff: x.diff, assess: x.assess, health: HEALTH, stages: k.map(([key, min], i) => ({ k: key, min, do: x.d[i], t: x.t[i], ev: x.ev[i] })) };
};

export { info, tag };
