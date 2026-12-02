// «Олимпиада 7», module 1 «C++ тілінде бағдарламалауға кіріспе»: lectures added one by one (1.1–1.3 now), in Kazakh and Russian.
// Code tasks run on the server compiler (edge function cf-cpp); the reference solutions are checked by scripts/check-olymp7-cpp.mjs.
import { C1 } from './a';
import { C2 } from './b';
import { C3 } from './c';
import { planData, type LabLesson } from '../../sheetsLab/dsl';
import { markLesson } from '../../sheetsLab/cv';

export { REFS } from './lib';
export const CPP7_LESSONS: LabLesson[] = [C1, C2, C3].map(markLesson);
export const CPP7_MODULE = { title: '1-модуль. C++ тілінде бағдарламалауға кіріспе', position: 1 };

export const CPP7_LESSONS_DATA = CPP7_LESSONS.map(l => ({
  id: l.id, title: l.title[0], subject: 'Информатика',
  plan: planData(l, 7),
  terms: l.terms.map(([term, kk, ru]) => ({ term, definition: `${kk} · ${ru}` })),
  slides: l.slides,
}));
