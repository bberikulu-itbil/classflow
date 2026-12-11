import React, { useState } from 'react';
import { Camera, Search, UserRound } from 'lucide-react';
import { sb } from '../config';
import { Button, EmptyState } from '../ui';
import { schoolYear } from '../lessons/model';
import { percents, quarter } from './grades';
import { loadBook, mkey } from './store';
import type { Me } from './store';
import type { ProfStu } from './StudentProfile';

/** PostgREST returns at most 1000 rows per request: read every page. */
async function all<T>(q: (from: number, to: number) => PromiseLike<{ data: unknown[] | null; error: { message: string } | null }>): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await q(from, from + 999);
    if (error) throw new Error(error.message);
    out.push(...((data || []) as T[]));
    if (!data || data.length < 1000) return out;
  }
}

export interface RosterRow {
  s: ProfStu; photo: string | null;
  lessons: number; came: number; last: string | null; away: number;
  checked: number; right: number; points: number;
  grade: { grade: number; pct: number; provisional: boolean } | null;
}
export type Tag = 'top' | 'ok' | 'watch' | 'none' | 'nolessons';

/** A lesson counts when at least a quarter of the class (and at least 3 students) joined it: sessions opened by mistake or for a test do not count as a missed lesson. */
export const minJoined = (classSize: number) => Math.max(3, Math.ceil(classSize / 4));

/** The short summary as a label for the consilium. */
export function tag(r: Pick<RosterRow, 'lessons' | 'came' | 'checked' | 'right'>): Tag {
  if (!r.lessons) return 'nolessons';
  if (!r.came) return 'none';
  const att = r.came / r.lessons, acc = r.checked >= 5 ? r.right / r.checked : null;
  if (att < 0.6 || (acc !== null && acc < 0.5)) return 'watch';
  if (att >= 0.8 && acc !== null && acc >= 0.8) return 'top';
  return 'ok';
}
export const needsAttention = (r: RosterRow) => ['watch', 'none'].includes(tag(r));
/** Why a card is flagged, in one line. */
function flagOf(r: RosterRow): string {
  const t = tag(r);
  if (t === 'none') return 'ClassFlow сабақтарына әлі кірмеген';
  if (t !== 'watch') return '';
  if (r.came / r.lessons < 0.6) return 'Сабақтардың жартысына жуығын өткізіп алған';
  return 'Дұрыс жауап үлесі 50%-дан төмен';
}

const dm = (iso: string) => new Date(iso).toLocaleDateString('kk-KZ', { day: '2-digit', month: '2-digit' });
export const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('');
const GRADE_CLS: Record<number, string> = { 5: 'bg-success-soft text-success', 4: 'bg-accent-soft text-on-accent-soft', 3: 'bg-warning-soft text-warning', 2: 'bg-danger-soft text-danger' };

/** Signed URLs for profiles.photo paths in the private «avatars» bucket (access rules unchanged). */
export async function signPhotos(students: ProfStu[]): Promise<Map<string, string>> {
  const pics = new Map<string, string>();
  for (const s of students) if (s.photo && /^(https?:|data:|blob:)/.test(s.photo)) pics.set(s.id, s.photo);
  const stored = students.filter(s => s.photo && !/^(https?:|data:|blob:)/.test(s.photo));
  if (stored.length) {
    const r = await sb.storage.from('avatars').createSignedUrls(stored.map(s => s.photo!), 3600).catch(() => null);
    const by = new Map((r?.data || []).map(x => [x.path, x.signedUrl]));
    for (const s of stored) { const u = by.get(s.photo!); if (u) pics.set(s.id, u); }
  }
  return pics;
}

/** Demo rows: made-up numbers so the cards can be shown without a database. */
export function fakeRoster(students: ProfStu[]): RosterRow[] {
  return students.map((s, i) => {
    const lessons = 12, came = [12, 10, 8, 12, 11, 7, 0, 12, 9, 11][i % 10], checked = came ? came * 4 : 0;
    const right = Math.round(checked * [0.88, 0.71, 0.54, 0.93, 0.48, 0.41, 0, 0.9, 0.69, 0.8][i % 10]);
    return { s, photo: null, lessons, came, last: came ? new Date(Date.now() - (i % 3) * 86400000 * 3).toISOString() : null, away: i % 4 === 2 ? 9 : 0,
      checked, right, points: right * 10, grade: i % 3 === 1 ? null : { grade: [5, 4, 3][i % 3], pct: [90, 75, 55][i % 3], provisional: true } };
  });
}

export async function loadRoster(me: Me, classId: string, students: ProfStu[]): Promise<RosterRow[]> {
  const ids = students.map(s => s.id);
  if (!ids.length) return [];
  const [sess, book, subs, scores, pics] = await Promise.all([
    sb.from('cf_sessions').select('id,started_at').eq('class_id', classId).not('started_at', 'is', null).order('started_at', { ascending: false }).limit(60),
    loadBook(me, classId, schoolYear(new Date())).catch(() => null), // grades are a bonus: the list still shows without them
    all<{ student_id: string; is_correct: boolean | null }>((a, b) => sb.from('cf_submissions').select('student_id,is_correct').in('student_id', ids).not('is_correct', 'is', null).range(a, b)),
    all<{ student_id: string; points: number | null }>((a, b) => sb.from('cf_scores').select('student_id,points').in('student_id', ids).range(a, b)),
    signPhotos(students),
  ]);
  if (sess.error) throw new Error(sess.error.message);
  const sessions = (sess.data || []) as { id: string; started_at: string }[];
  const parts = sessions.length
    ? await all<{ session_id: string; student_id: string; away_count: number | null }>((a, b) => sb.from('cf_participants').select('session_id,student_id,away_count').in('session_id', sessions.map(x => x.id)).range(a, b))
    : [];
  const inClass = new Set(ids);
  const joined = new Map<string, number>();
  for (const p of parts) if (inClass.has(p.student_id)) joined.set(p.session_id, (joined.get(p.session_id) || 0) + 1);
  const lessons = sessions.filter(x => (joined.get(x.id) || 0) >= minJoined(ids.length)); // newest first
  const lessonAt = new Map(lessons.map(x => [x.id, x.started_at]));

  return students.map(s => {
    const mine = parts.filter(p => p.student_id === s.id && lessonAt.has(p.session_id));
    const last = mine.map(p => lessonAt.get(p.session_id)!).sort().pop() || null;
    const sub = subs.filter(x => x.student_id === s.id);
    const q = book ? [1, 2, 3, 4].map(n => quarter(percents(book.cols.filter(c => c.quarter === n).map(c => ({ kind: c.kind, max: c.max_points, points: book.marks[mkey(c.id, s.id)] ?? null }))))) : [];
    return {
      s, photo: pics.get(s.id) || null,
      lessons: lessons.length, came: new Set(mine.map(p => p.session_id)).size, last,
      away: mine.reduce((a, p) => a + (p.away_count || 0), 0),
      checked: sub.length, right: sub.filter(x => x.is_correct).length,
      points: scores.filter(x => x.student_id === s.id).reduce((a, x) => a + (x.points || 0), 0),
      grade: [...q].reverse().find(Boolean) || null,
    };
  });
}

/** Journal › Classes › one class: the students as cards (photo, name, short summary, profile button) to recognise and discuss each one. */
export function ClassRoster({ className, rows, onOpen, onPhoto }: { className: string; rows: RosterRow[]; onOpen?: (s: ProfStu) => void; onPhoto?: (s: ProfStu) => void }) {
  const [find, setFind] = useState('');
  const [only, setOnly] = useState(false);
  if (!rows.length) return <EmptyState text="Бұл сыныпта оқушы жоқ." />;
  const watch = rows.filter(needsAttention).length;
  const q = find.trim().toLocaleLowerCase('kk');
  const shown = rows.filter(r => r.s.full_name.toLocaleLowerCase('kk').includes(q) && (!only || needsAttention(r)));
  const chip = (on: boolean, warn = false) => `inline-flex min-h-[40px] items-center rounded-full border px-4 text-sm font-semibold cursor-pointer ${on ? (warn ? 'border-warning bg-warning-soft text-warning' : 'border-accent bg-accent text-on-accent') : 'border-border bg-surface text-text hover:bg-surface-2'}`;
  return (
    <div data-testid="class-roster" className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex min-h-[40px] w-full max-w-xs items-center gap-2 rounded-lg border border-border-input bg-surface px-3 text-text-secondary">
          <Search size={16} aria-hidden="true" /><input data-testid="roster-find" type="search" value={find} onChange={e => setFind(e.target.value)} placeholder="Сыныптан іздеу" aria-label={`${className}: оқушыны іздеу`} className="w-full bg-transparent text-text outline-none" />
        </label>
        <button type="button" aria-pressed={!only} onClick={() => setOnly(false)} className={chip(!only)}>Барлығы · {rows.length}</button>
        <button type="button" aria-pressed={only} onClick={() => setOnly(true)} className={chip(only, true)}>Назар керек · {watch}</button>
      </div>
      <p className="text-xs text-text-secondary">Қатысу сыныптың кемінде {minJoined(rows.length)} оқушысы кірген ClassFlow сабақтарынан есептеледі ({rows[0]?.lessons ?? 0} сабақ). Дұрыс жауап пен ұпай барлық ClassFlow жұмысынан алынады.</p>
      {shown.length === 0 && <p className="text-sm text-text-secondary">Сәйкес оқушы табылмады.</p>}
      <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
        {shown.map(r => {
          const acc = r.checked ? Math.round(100 * r.right / r.checked) : null;
          const att = r.lessons ? Math.round(100 * r.came / r.lessons) : null;
          const flag = flagOf(r);
          const sum = [r.lessons ? `Келді: ${r.came} / ${r.lessons} сабақ` : 'Сабақ әлі жоқ', acc !== null ? `дұрыс жауап ${acc}%` : '', r.away ? `беттен ${r.away} рет шықты` : ''].filter(Boolean).join(' · ');
          return (
            <li key={r.s.id} data-testid="roster-card" className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  {r.photo ? <img src={r.photo} alt="" loading="lazy" className="h-16 w-16 rounded-full border border-border object-cover" />
                    : <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-border-input bg-surface text-xl font-extrabold text-text-secondary">{initials(r.s.full_name)}</span>}
                  {onPhoto && <button type="button" onClick={() => onPhoto(r.s)} aria-label={(r.photo ? 'Суретті ауыстыру: ' : 'Сурет қою: ') + r.s.full_name}
                    className="absolute -bottom-1.5 -right-1.5 grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-surface bg-accent text-on-accent cursor-pointer"><Camera size={14} aria-hidden="true" /></button>}
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h3 className="font-bold leading-snug break-words">{r.s.full_name}</h3>
                  <span className="text-[13px] text-text-secondary">{sum}</span>
                  {!r.photo && <span className="text-xs text-warning">Сурет жоқ</span>}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
                <span className="rounded-md bg-success-soft px-2 py-0.5 text-success">Қатысу {att === null ? '—' : att + '%'}</span>
                <span className={`rounded-md px-2 py-0.5 ${r.grade ? GRADE_CLS[r.grade.grade] : 'bg-surface-2 text-text-secondary'}`}>Тоқсан: {r.grade ? r.grade.grade + (r.grade.provisional ? ' (уақытша)' : '') : '—'}</span>
                <span className="rounded-md bg-surface-2 px-2 py-0.5 text-text-secondary">Соңғы сабақ {r.last ? dm(r.last) : '—'}</span>
              </div>
              {flag && <div className="rounded-lg bg-warning-soft px-2.5 py-1.5 text-[13px] text-warning">{flag}</div>}
              <Button variant="secondary" className="mt-auto" disabled={!onOpen} onClick={() => onOpen?.(r.s)} aria-label={`${r.s.full_name}: профильді ашу`}
                title={onOpen ? undefined : 'Демо сыныпта профиль ашылмайды'}><UserRound size={16} aria-hidden="true" />Профильді ашу →</Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
