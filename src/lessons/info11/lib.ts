// Shared builders of Informatics 11, chapter 3 "Processing hardware" (2nd quarter): 3.1–3.6 and Check yourself, in Kazakh, Russian and English.
// The topic order follows the Grade 11 textbook; texts, pictures and tasks are written anew, facts checked (see the notes of each page).
import { info, tag, titleSlide, type LabPlan, type Read, type SlideKind, type T } from '../sheetsLab/dsl';
export { levels, same, vquiz, opts, type Var } from '../info10/lib';
export { reflect } from '../sheetsLab7/lib';

export const SUBTITLE: T = ['Информатика 11-сынып · 3-тарау «Processing hardware»', 'Информатика 11 класс · глава 3 «Processing hardware»', 'Informatics Grade 11 · Chapter 3 “Processing hardware”'];
export const hwTitle = (t: T, art: string) => ({ ...titleSlide(t, SUBTITLE), art, badge: ['🖥 Информатика 11', '🖥 Информатика 11', '🖥 Informatics 11'] as T });

/** A textbook page (text on the left, «Есте сақта» on the right, pictures inside the text). */
export const page = (t: T, bullets: T[], o: { notes?: T; code?: string } & Read) => tag(info('explain', t, bullets, o), 'explain');
/** A simulation page (src/components/sims/HwVm.tsx, HwPhone.tsx). */
export const lab = (t: T, bullets: T[], widget: object, notes: T) => tag({ ...info('explain', t, bullets, { notes }), widget }, 'explain');
/** «Бүгін нені үйренеміз?»: one line per textbook page, then the practice. */
export const today = (items: T[], notes: T) => tag(info('check', ['Бүгін нені үйренеміз?', 'Что узнаем сегодня?', 'What will we learn today?'],
  [...items, ['Практика: L1–L3 есептері және тест.', 'Практика: задачи L1–L3 и тест.', 'Practice: tasks L1–L3 and a test.']]), 'warmup', notes);

const ENV: T = ['ClassFlow: оқулық беттері, түсіндірме суреттер, симуляциялар (виртуалды машина, сенсорлық экран, сенсорлар, даму уақыт сызығы), автоматты тексерілетін тапсырмалар мен тест. Әр оқушыға компьютер немесе телефон және интернет.',
  'ClassFlow: страницы учебника, поясняющие рисунки, симуляции (виртуальная машина, сенсорный экран, датчики, лента развития), автоматически проверяемые задания и тест. Каждому ученику компьютер или телефон и интернет.',
  'ClassFlow: textbook pages, explanatory pictures, simulations (virtual machine, touchscreen, sensors, timeline), auto-checked tasks and a test. A computer or phone and the internet per student.'];
const SOURCE = (n: string): T => [`Информатика 11-сынып оқулығы, 3-тарау «Processing hardware», ${n} тақырыбы. Мәтін, суреттер мен тапсырмалар осы сабаққа жаңадан жазылған; фактілер қайта тексерілген, оқулықтағы ескірген мәліметтер түзетілген.`,
  `Учебник информатики 11 класса, глава 3 «Processing hardware», тема ${n}. Текст, рисунки и задания написаны для урока заново; факты перепроверены, устаревшие сведения учебника исправлены.`,
  `Grade 11 Informatics textbook, chapter 3 “Processing hardware”, topic ${n}. Texts, pictures and tasks are written anew for this lesson; facts were checked again and outdated textbook data corrected.`];
const HEALTH: T = ['Экранға дейін 50–70 см. Өздік жұмыстың ортасында 1 минут көзге сергіту: алысқа қарап, көзді жұму. Телефонды бөлшектеп көрсетсе — тек мұғалім, қуаттан ажыратылған құрылғыда.',
  'До экрана 50–70 см. В середине самостоятельной работы минута гимнастики для глаз: посмотреть вдаль, закрыть глаза. Разбирать устройство может только учитель, на выключенном устройстве.',
  'Keep 50–70 cm from the screen. Halfway through the practice, one minute for the eyes: look far away, close them. Only the teacher opens a device, and only when it is switched off.'];

/** The 45-minute plan: warmup 5, explain 12, example 6, practice 15, check 7. `d`, `t`, `ev` = student, teacher, assessment per stage. */
export const plan11 = (n: string, prior: T, x: { aim: T; codes: string[]; diff: T; assess: T; d: T[]; t: T[]; ev: T[] }): LabPlan => {
  const k: [string, number][] = [['warmup', 5], ['explain', 12], ['example', 6], ['practice', 15], ['check', 7]];
  if (x.d.length !== 5 || x.t.length !== 5 || x.ev.length !== 5) throw new Error('plan11: five stages');
  return { prior, env: ENV, source: SOURCE(n), aim: x.aim, codes: x.codes, diff: x.diff, assess: x.assess, health: HEALTH, stages: k.map(([key, min], i) => ({ k: key, min, do: x.d[i], t: x.t[i], ev: x.ev[i] })) };
};
/** The same assessment line in every lesson. */
export const EV: T[] = [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
  ['L1–L3: 1 + 2 + 3 ұпай (автоматты)', 'L1–L3: 1 + 2 + 3 балла (автоматически)', 'L1–L3: 1 + 2 + 3 points (automatic)'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']];

export { info, tag };
