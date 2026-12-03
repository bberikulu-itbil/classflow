// Informatics 10, chapter 3 "Programming" (Python): lessons 3.1–3.3 on strings, 3.4 functions, 3.5 built-in functions, 3.6 dict, 3.9 sorting, 3.10 comparing algorithms, 3.11 graphs, 3.12 DFS, 3.13 BFS (3.7–3.8 on files are skipped for now), in Kazakh, Russian and English. More topics come later.
// Simulations: src/components/sims/PySims.tsx; code tasks run in the browser (Pyodide); reference solutions: scripts/check-info10-py.mjs.
import { P1 } from './a';
import { P2 } from './b';
import { P3 } from './c';
import { P4 } from './d';
import { P5 } from './e';
import { P6 } from './f';
import { P9 } from './g';
import { P10 } from './h';
import { P11 } from './i';
import { P12 } from './j';
import { P13 } from './k';
import { planData, type LabLesson } from '../sheetsLab/dsl';
import { markLesson } from '../sheetsLab/cv';

export { REFS } from './lib';
export const PY10_LESSONS: LabLesson[] = [P1, P2, P3, P4, P5, P6, P9, P10, P11, P12, P13].map(markLesson);
export const PY10_COURSE = { title: 'Informatics 10th grade', grade: 10 };
export const PY10_MODULE = { title: '3-тарау. Бағдарламалау', position: 1, quarter: 3 };

export const PY10_LESSONS_DATA = PY10_LESSONS.map(l => ({
  id: l.id, title: l.title[0], subject: 'Информатика',
  plan: planData(l, 10),
  terms: l.terms.map(([term, kk, ru, en]) => ({ term, definition: `${kk} · ${ru} · ${en}` })),
  slides: l.slides,
}));
