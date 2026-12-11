import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { sb, DEMO } from '../config';
import { Button, ErrorBox, Skeleton, inputCls, useLoad } from '../ui';

// Grades of one held lesson (supabase/105_lesson_grades.sql): the scale's grade from the student's points, and the teacher's own grade over it.
// Grades run 1..grade_max of the teacher's scale (10 without one). The scale grade is never overwritten: the override sits beside it, so the change stays visible and can be undone.
export interface GradeRow {
  student_id: string; full_name: string; attended: boolean; points: number; max_points: number;
  auto_grade: number | null; manual_grade: number | null; grade: number | null; grade_max: number; note: string | null; changed_at: string | null;
}

// shortcut: the demo has no lesson grades (no server); add demo rows if the demo should show this screen.
async function loadSheet(sessionId: string): Promise<GradeRow[]> {
  if (DEMO) return [];
  const { data, error } = await sb.rpc('cf_lesson_grade_sheet', { p_session: sessionId });
  if (error) throw new Error(error.code === 'PGRST202' ? 'Сабақ бағалары үшін 104 және 105 SQL файлдары іске қосылуы керек' : error.message);
  return ((data || []) as GradeRow[]).map(r => ({ ...r, points: Number(r.points), max_points: Number(r.max_points) })); // numeric arrives as a string
}
async function saveGrade(sessionId: string, studentId: string, grade: number | null, note: string) {
  const { error } = await sb.rpc('cf_set_lesson_grade', { p_session: sessionId, p_student: studentId, p_grade: grade, p_note: note });
  if (error) throw new Error(error.message);
}

function Row({ sessionId, r, onSaved }: { sessionId: string; r: GradeRow; onSaved: () => void }) {
  const [note, setNote] = useState(r.note || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const save = async (grade: number | null, n = note) => {
    setBusy(true); setErr('');
    try { await saveGrade(sessionId, r.student_id, grade, n); onSaved(); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };
  const changed = r.manual_grade !== null;
  return (
    <tr className="border-b border-border align-top">
      <th scope="row" className="py-2 pr-3 font-medium">
        {r.full_name}
        {!r.attended && <span className="ml-2 rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-text-secondary">келмеген</span>}
      </th>
      <td className="py-2 pr-3 whitespace-nowrap">{r.attended ? `${r.points} / ${r.max_points}` : '—'}</td>
      <td className="py-2 pr-3 text-center">{r.auto_grade ?? '—'}</td>
      <td className="py-2 pr-3">
        <div className="flex items-center gap-1">
          <select aria-label={`${r.full_name}: соңғы баға`} className={`${inputCls} !w-20 ${changed ? 'font-bold text-accent' : ''}`} disabled={busy}
            value={r.grade ?? ''} onChange={e => save(e.target.value === '' ? null : Number(e.target.value))}>
            <option value="">—</option>
            {Array.from({ length: Math.max(r.grade_max || 10, r.grade || 0) }, (_, i) => i + 1).map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          {changed && r.auto_grade !== null && (
            <Button variant="ghost" className="!px-2" disabled={busy} onClick={() => { setNote(''); save(null, ''); }}
              aria-label={`${r.full_name}: шкаланың бағасына қайтару`} title="Шкаланың бағасына қайтару"><RotateCcw size={16} aria-hidden="true" /></Button>
          )}
        </div>
      </td>
      <td className="py-2">
        <input className={inputCls} maxLength={200} placeholder={changed ? 'Неге өзгертілді' : ''} disabled={busy || !changed}
          aria-label={`${r.full_name}: ескертпе`} value={note} onChange={e => setNote(e.target.value)}
          onBlur={() => { if (changed && note !== (r.note || '')) save(r.manual_grade, note); }} />
        {err && <p role="alert" className="mt-1 text-sm text-danger">{err}</p>}
      </td>
    </tr>
  );
}

/** "Бағалау" panel under one held lesson. Choosing a grade saves it at once; "—" clears it back to the scale's grade. */
export function LessonGrades({ sessionId }: { sessionId: string }) {
  const { data, error, loading, reload } = useLoad(() => loadSheet(sessionId), [sessionId]);
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (loading && !data) return <Skeleton rows={2} />;
  const rows = data || [];
  if (!rows.length) return <p className="text-sm text-text-muted">Бұл сабақтың оқушылары табылмады.</p>;
  const noScale = rows.every(r => !r.attended || r.auto_grade === null);
  const changedN = rows.filter(r => r.manual_grade !== null).length;
  return (
    <section aria-label="Сабақ бағалары" className="space-y-2">
      {noScale && <p className="rounded-md bg-surface-2 p-3 text-sm text-text-secondary">Бұл сабаққа ұпай шкаласы қойылмаған, сондықтан бағаны өзіңіз қоясыз.</p>}
      <p className="text-sm text-text-secondary">Баға таңдалған сәтте сақталады. Өзгертілгені: {changedN}.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Әр оқушының ұпайы, шкала бойынша бағасы және соңғы бағасы</caption>
          <thead><tr className="border-b border-border text-text-secondary">
            <th scope="col" className="py-2 pr-3">Оқушы</th><th scope="col" className="py-2 pr-3">Ұпай</th>
            <th scope="col" className="py-2 pr-3 text-center">Шкала</th><th scope="col" className="py-2 pr-3">Соңғы баға</th><th scope="col" className="py-2">Ескертпе</th>
          </tr></thead>
          <tbody>{rows.map(r => <Row key={r.student_id + (r.changed_at || '')} sessionId={sessionId} r={r} onSaved={reload} />)}</tbody>
        </table>
      </div>
    </section>
  );
}
