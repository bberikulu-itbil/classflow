// Points scale of a lesson: the points a student collected in one live lesson -> a grade 1..gradeMax (default 10, the ҚБ scale).
// Same rules as cf_scale_error / cf_scale_grade in supabase/104_grade_scales.sql. Pure functions, nothing here touches the network.

/** One threshold: from `min` points (inclusive) up to the next band's min, the grade is `grade`. */
export interface Band { min: number; grade: number }
export interface Scale { id?: string; lesson_id: string | null; grade_max: number; bands: Band[] }

export const GRADE_MAX = 10;

/** '' when the bands are valid, else the reason in Kazakh (the database gives the same words). */
export function scaleError(bands: Band[], gradeMax = GRADE_MAX): string {
  if (!Array.isArray(bands) || bands.length < 1 || bands.length > 30) return 'Шкалада 1–30 жол болуы керек';
  let prev: Band | null = null;
  for (const b of bands) {
    if (!b || typeof b.min !== 'number' || typeof b.grade !== 'number' || Number.isNaN(b.min) || Number.isNaN(b.grade)) return 'Әр жолда ұпай мен баға болуы керек';
    if (!Number.isInteger(b.grade)) return 'Баға бүтін сан болуы керек';
    if (b.min < 0 || b.min > 10000) return 'Ұпай 0–10000 аралығында болуы керек';
    if (b.grade < 1 || b.grade > gradeMax) return `Баға 1–${gradeMax} аралығында болуы керек`;
    if (!prev && b.min !== 0) return 'Бірінші жол 0 ұпайдан басталуы керек';
    if (prev && b.min <= prev.min) return 'Ұпайлар өсу ретімен жазылуы керек';
    if (prev && b.grade < prev.grade) return 'Көп ұпайға төмен баға қойылмайды';
    prev = b;
  }
  return '';
}

/** Grade for points: the grade of the last band whose min <= points. Null when there are no points or no bands. */
export function gradeOf(bands: Band[] | null | undefined, points: number | null | undefined): number | null {
  if (points == null || !bands?.length) return null;
  let g: number | null = null;
  for (const b of bands) if (b.min <= points) g = b.grade; else break;
  return g;
}

/** Bands as ranges for reading: 0–9 → 2, 10–19 → 4, 20+ → 6. Points are whole numbers in a lesson, so "to" = next min − 1. */
export function ranges(bands: Band[]): { from: number; to: number | null; grade: number }[] {
  return bands.map((b, i) => ({ from: b.min, to: i + 1 < bands.length ? bands[i + 1].min - 1 : null, grade: b.grade }));
}
export const rangeText = (r: { from: number; to: number | null }) => (r.to == null ? `${r.from}+` : r.to <= r.from ? `${r.from}` : `${r.from}–${r.to}`);

/** Even scale for a lesson worth `full` points: grade g starts at (g−1)/gradeMax of the points, so full points give the top grade. */
export function evenBands(full: number, gradeMax = GRADE_MAX): Band[] {
  const out: Band[] = [];
  for (let g = 1; g <= gradeMax; g++) {
    const min = g === 1 ? 0 : Math.ceil(((g - 1) * full) / gradeMax);
    if (out.length && min <= out[out.length - 1].min) out[out.length - 1] = { min: out[out.length - 1].min, grade: g }; // small lessons: merge, keep the higher grade
    else out.push({ min, grade: g });
  }
  return out;
}

/** The scale that applies to a lesson: the teacher's own scale for it, else their default, else none. */
export function effective(lessonId: string, scales: Scale[]): { scale: Scale | null; own: boolean } {
  const own = scales.find(s => s.lesson_id === lessonId);
  if (own) return { scale: own, own: true };
  return { scale: scales.find(s => s.lesson_id === null) || null, own: false };
}
