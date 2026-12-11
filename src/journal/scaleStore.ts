import { sb, DEMO } from '../config';
import type { Band, Scale } from './scale';
import { GRADE_MAX, scaleError } from './scale';

// Rows live in cf_grade_scales (supabase/104_grade_scales.sql). Without the table (and in the demo) they stay in this browser.
let noTable = !!DEMO;
const missing = (e: { code?: string }) => e.code === 'PGRST205' || e.code === '42P01' || e.code === 'PGRST202';
const localKey = (meId: string) => 'cf_scales_' + meId;

function readLocal(meId: string): Scale[] {
  try {
    const v = JSON.parse(localStorage.getItem(localKey(meId)) || 'null');
    if (Array.isArray(v)) return v.filter(s => s && Array.isArray(s.bands));
  } catch { /* unreadable: start empty */ }
  return DEMO ? [{ lesson_id: null, grade_max: GRADE_MAX, bands: [{ min: 0, grade: 1 }, { min: 50, grade: 3 }, { min: 100, grade: 5 }, { min: 200, grade: 7 }, { min: 300, grade: 9 }, { min: 400, grade: 10 }] }] : [];
}
const writeLocal = (meId: string, v: Scale[]) => {
  try { localStorage.setItem(localKey(meId), JSON.stringify(v)); } catch { throw new Error('Браузер сақтауға рұқсат бермеді (құпия режимде болуы мүмкін)'); }
};

/** True while the scales are kept in this browser (demo, or the table is not in the database yet). */
export const scalesLocal = () => noTable;

/** All of this teacher's scales: their default (lesson_id null) and one per lesson. */
export async function loadScales(meId: string): Promise<Scale[]> {
  if (!noTable) {
    const { data, error } = await sb.from('cf_grade_scales').select('id,lesson_id,grade_max,bands').eq('owner_id', meId);
    if (!error) return (data || []) as Scale[];
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  return readLocal(meId);
}

/** Saves the scale of a lesson, or the default when lessonId is null. Returns the full new list. */
export async function saveScale(meId: string, lessonId: string | null, bands: Band[], gradeMax = GRADE_MAX): Promise<Scale[]> {
  const e = scaleError(bands, gradeMax);
  if (e) throw new Error(e);
  if (!noTable) {
    const { error } = await sb.rpc('cf_save_scale', { p_lesson: lessonId, p_bands: bands, p_grade_max: gradeMax });
    if (!error) return loadScales(meId);
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  const list = readLocal(meId).filter(s => s.lesson_id !== lessonId);
  list.push({ lesson_id: lessonId, grade_max: gradeMax, bands });
  writeLocal(meId, list);
  return list;
}

/** Removes the lesson's own scale (the lesson then follows the default), or the default itself when lessonId is null. */
export async function dropScale(meId: string, lessonId: string | null): Promise<Scale[]> {
  if (!noTable) {
    const q = sb.from('cf_grade_scales').delete().eq('owner_id', meId);
    const { error } = await (lessonId === null ? q.is('lesson_id', null) : q.eq('lesson_id', lessonId));
    if (!error) return loadScales(meId);
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  const list = readLocal(meId).filter(s => s.lesson_id !== lessonId);
  writeLocal(meId, list);
  return list;
}
