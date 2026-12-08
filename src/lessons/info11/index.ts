// Informatics 11, chapter 3 "Processing hardware" (2nd quarter): 3.1–3.6 and Check yourself, in Kazakh, Russian and English.
// Simulations: src/components/sims/HwVm.tsx, HwPhone.tsx (logic ./hw.ts); pictures: scripts/gen-info11-art.mjs; load: scripts/gen-info11-sql.mjs.
import { H1 } from './a';
import { H2 } from './b';
import { H3 } from './c';
import { H4 } from './d';
import { H5 } from './e';
import { H6 } from './f';
import { H7 } from './g';
import { planData, type LabLesson } from '../sheetsLab/dsl';
import { markLesson } from '../sheetsLab/cv';

export const HW11_LESSONS: LabLesson[] = [H1, H2, H3, H4, H5, H6, H7].map(markLesson);
export const HW11_COURSE = { title: 'Informatics 11th grade', grade: 11 };
export const HW11_MODULE = { title: '3-тарау. Processing hardware', position: 0, quarter: 2 };

export const HW11_LESSONS_DATA = HW11_LESSONS.map(l => ({
  id: l.id, title: l.title[0], subject: 'Информатика',
  plan: planData(l, 11),
  terms: l.terms.map(([term, kk, ru, en]) => ({ term, definition: `${kk} · ${ru} · ${en}` })),
  slides: l.slides, exam: !!l.exam,
}));
/** The same, by lesson id (replica/unit/guide.test.mjs). */
export const HW11_BY_ID = Object.fromEntries(HW11_LESSONS_DATA.map(l => [l.id, l]));
