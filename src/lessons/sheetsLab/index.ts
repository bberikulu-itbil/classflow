// Informatics 8, textbook chapter 3 "Spreadsheets": 8 lessons (3.1-3.7 and "Check yourself") in Kazakh, Russian and English.
// They use the lesson features of migrations 038 and 041: slide kinds, practice with a picture and a marking scheme, and pair mode.
import { L1 } from './lesson1';
import { L2, L3, L4 } from './lessons1to4';
import { L5, L6, L7, L8 } from './lessons5to8';
import { planData, type LabLesson, type T } from './dsl';
import { standard } from './standard';
import { markLesson } from './cv';

export { PICS, SOLUTIONS } from './dsl';
const o4 = (...x: string[]): T[] => x.map(v => [v, v, v] as T);
// Lessons written before the lesson standard (3.2 and 3.3 already follow it): the plan, warm-up questions and the ★ problem are added here.
const UP: Record<string, Parameters<typeof standard>[1]> = {
  'inf8lab-1': {
    prior: ['Ұяшық адресі, диапазон, қарапайым формула (7-сынып).', 'Адрес ячейки, диапазон, простая формула (7 класс).', 'Cell address, range, a simple formula (Grade 7).'],
    warm: [
      { t: ['Қайталау: формула', 'Повторение: формула', 'Review: formula'], q: ['Формула қай таңбадан басталады?', 'С какого знака начинается формула?', 'Which sign starts a formula?'], options: o4('=', '+', '#', ':'), answer: 0,
        why: ['Кесте «=» таңбасынан кейінгі жазуды есептейді.', 'Таблица вычисляет запись, которая идёт после знака «=».', 'The sheet calculates what follows the “=” sign.'] },
      { t: ['Қайталау: диапазон', 'Повторение: диапазон', 'Review: range'], q: ['B2:B6 диапазонында неше ұяшық бар?', 'Сколько ячеек в диапазоне B2:B6?', 'How many cells are in the range B2:B6?'], options: o4('4', '6', '5', '2'), answer: 2,
        why: ['B2, B3, B4, B5, B6 — бес ұяшық.', 'B2, B3, B4, B5, B6 — пять ячеек.', 'B2, B3, B4, B5, B6 make five cells.'] },
    ],
    star: { t: ['★ Күрделі есеп: абсолютті сілтеме', '★ Сложная задача: абсолютная ссылка', '★ Hard problem: absolute reference'],
      q: ['B1 = 12 (пайыз), A3 = 2500, A4 = 4000. A3 жанына =A3*$B$1/100 жазылып, бір жол төмен көшірілді. Көшірілген формула қандай сан көрсетеді?', 'B1 = 12 (процент), A3 = 2500, A4 = 4000. Рядом с A3 записали =A3*$B$1/100 и скопировали на строку ниже. Какое число покажет скопированная формула?', 'B1 = 12 (percent), A3 = 2500, A4 = 4000. Next to A3 we wrote =A3*$B$1/100 and copied it one row down. What number does the copied formula show?'],
      accept: ['480'], why: ['Шешуі: көшіргенде A3 → A4 болады, $B$1 өзгермейді: 4000 × 12 / 100 = 480.', 'Решение: при копировании A3 → A4, а $B$1 не меняется: 4000 × 12 / 100 = 480.', 'Solution: copying turns A3 into A4 while $B$1 stays: 4000 × 12 / 100 = 480.'] },
  },
  'inf8lab-8': {
    prior: ['3-тараудың барлық тақырыптары (3.1–3.7).', 'Все темы главы 3 (3.1–3.7).', 'Every topic of chapter 3 (3.1–3.7).'],
    stages: [['warmup', 7], ['practice', 26], ['check', 12]], warmOwn: 3, wrapUp: false,
    star: { t: ['★ Күрделі есеп: SUMIF', '★ Сложная задача: SUMIF', '★ Hard problem: SUMIF'],
      q: ['A1:A4 — сыныптар: 8A, 8B, 8A, 8B. B1:B4 — ұпайлар: 10, 20, 30, 40. =SUMIF(A1:A4;"8A";B1:B4) нәтижесі қандай?', 'A1:A4 — классы: 8A, 8B, 8A, 8B. B1:B4 — баллы: 10, 20, 30, 40. Чему равно =SUMIF(A1:A4;"8A";B1:B4)?', 'A1:A4 hold the classes 8A, 8B, 8A, 8B. B1:B4 hold the points 10, 20, 30, 40. What does =SUMIF(A1:A4;"8A";B1:B4) give?'],
      accept: ['40'], why: ['Шешуі: 8A жолдары — бірінші және үшінші: 10 + 30 = 40.', 'Решение: строки 8A — первая и третья: 10 + 30 = 40.', 'Solution: the 8A rows are the first and the third: 10 + 30 = 40.'] },
    terms: [['absolute reference', 'Абсолютті сілтеме — көшіргенде өзгермейтін адрес, мысалы $B$1', 'Абсолютная ссылка — адрес, который не меняется при копировании, например $B$1', 'Absolute reference — an address that stays when copied, e.g. $B$1'],
      ['COUNTIF', 'COUNTIF — шартқа сай ұяшықтарды санайды', 'COUNTIF — считает ячейки, подходящие под условие', 'COUNTIF — counts the cells that meet a condition'],
      ['chart', 'Диаграмма — деректердің графиктік көрінісі', 'Диаграмма — графическое представление данных', 'Chart — a picture of the data']],
  },
};
export const SHEETSLAB_LESSONS: LabLesson[] = [L1, L2, L3, L4, L5, L6, L7, L8].map(l => (UP[l.id] ? standard(l, UP[l.id]) : l)).map(markLesson);

/** Same course as the textbook-copy module (crs-inf8); this is a second module next to it. */
export const SHEETSLAB_MODULE = {
  id: 'mod-sheets-lab', course_id: 'crs-inf8', title: 'Электрондық кестелер (3-тарау)', title_kk: 'Электрондық кестелер (3-тарау)', title_ru: 'Электронные таблицы (глава 3)',
  position: 1, kind: 'lesson', quarter: 2, grade: 8,
};

export const SHEETSLAB_LESSONS_META = SHEETSLAB_LESSONS.map(l => ({
  id: l.id, title: l.title[0], title_kk: l.title[0], title_ru: l.title[1], subject: 'Информатика',
}));

export const SHEETSLAB_LESSONS_DATA: Record<string, { id: string; title: string; subject: string; plan: any; terms: any[]; slides: any[] }> = Object.fromEntries(
  SHEETSLAB_LESSONS.map(l => [l.id, {
    id: l.id, title: l.title[0], subject: 'Информатика',
    plan: planData(l, 8),
    terms: l.terms.map(([term, kk, ru, en]) => ({ term, definition: `${kk} · ${ru} · ${en}` })),
    slides: l.slides,
  }]),
);
