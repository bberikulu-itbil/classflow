import { sb, DEMO } from '../config';
import { quarterOf, schoolYear } from '../lessons/model';

// One-click "send a lesson's grades to the class journal" (supabase/106_journal_send.sql).
// The lesson becomes one ҚБ column (10 points) of «Сынып журналы»; sending again updates the same column.

export interface JournalStatus { session_id: string; assessment_id: string | null; title: string | null; sent_at: string | null; graded: number; in_journal: number; differ: number }
export interface SendResult { assessment_id: string; title: string; held_on: string; created: boolean; max_points: number; added: number; changed: number; unchanged: number }
/** none = never sent, ok = journal matches the lesson grades, stale = a lesson grade or a journal cell changed after the send, empty = no grades yet. */
export type State = 'empty' | 'none' | 'ok' | 'stale';
export const stateOf = (s: JournalStatus | undefined): State =>
  !s ? 'empty' : !s.assessment_id ? (s.graded ? 'none' : 'empty') : s.differ ? 'stale' : 'ok';

const missing = (e: { code?: string }) => e.code === 'PGRST202' || e.code === '42883' || e.code === '42P01';
const NOT_READY = 'Журналға жіберу әлі қосылмаған (106_journal_send.sql іске қосылмаған)';

/** Status of many lessons in one call. Returns an empty map before the migration (the button then explains why it is off). */
export async function loadJournalStatus(sessionIds: string[]): Promise<Map<string, JournalStatus> | null> {
  if (DEMO || !sessionIds.length) return new Map();
  const { data, error } = await sb.rpc('cf_lesson_journal_status', { p_sessions: sessionIds });
  if (error) { if (missing(error)) return null; throw new Error(error.message); }
  return new Map(((data || []) as JournalStatus[]).map(r => [r.session_id, r]));
}

/** Year and quarter of the lesson date by the teacher's own quarter settings. */
export async function sendToJournal(sessionId: string, lessonDate: string | null | undefined): Promise<SendResult> {
  if (DEMO) throw new Error('Демо режимде журналға жіберілмейді');
  const d = lessonDate ? new Date(lessonDate) : new Date();
  const { data, error } = await sb.rpc('cf_send_lesson_grades', { p_session: sessionId, p_year: schoolYear(d), p_quarter: quarterOf(d) });
  if (error) throw new Error(missing(error) ? NOT_READY : error.message);
  return data as SendResult;
}
