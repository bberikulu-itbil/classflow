// Оқушы → Бағаларым: one page instead of five tabs. Summative work (exams of my courses, cf_student_courses: result per exam, 071/095)
// and the teacher's marks and comments on homework (the former «Мұғалім пікірлері» tab).
// Attendance and Focus marks are not shown yet: students cannot read them (cf_exam_focus is staff-only, 087).
import React from 'react';
import { ClipboardCheck, ListChecks } from 'lucide-react';
import { Card, ErrorBox, Skeleton, useLoad } from '../ui';
import { loadCourses } from '../curriculum/StudentCourses';
import { api } from '../hw/types';
import { StudentFeedback } from './student';

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

function Ring({ value, label }: { value: number; label: string }) {
  const r = 26, c = 2 * Math.PI * r;
  return (
    <span className="relative grid h-16 w-16 shrink-0 place-items-center">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" className="absolute inset-0">
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth="7" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-accent)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} transform="rotate(-90 32 32)" />
      </svg>
      <span className="relative text-sm font-extrabold tabular-nums">{label}</span>
    </span>
  );
}

export function StudentGrades() {
  const courses = useLoad(loadCourses, []);
  const hw = useLoad(() => api().listMyAssignments(), []);
  if (courses.loading && !courses.data) return <Skeleton rows={4} />;
  if (courses.error) return <ErrorBox message={courses.error} onRetry={courses.reload} />;

  const exams = (courses.data || []).flatMap(c => c.modules.flatMap(m => m.lessons.filter(l => l.exam).map(l => ({ ...l, course: c.title, quarter: m.quarter }))));
  const scored = exams.filter(e => e.result && !e.result.hidden && e.result.max > 0);
  const got = scored.reduce((a, e) => a + e.result!.points, 0), max = scored.reduce((a, e) => a + e.result!.max, 0);
  const waiting = exams.filter(e => e.open && !e.done);
  const done = (hw.data || []).filter(a => a.status === 'finalized' && a.points != null);
  const hGot = done.reduce((n, a) => n + (a.points || 0), 0), hMax = done.reduce((n, a) => n + a.max_points, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="!p-4 flex items-center gap-4"><Ring value={pct(got, max)} label={scored.length ? `${pct(got, max)}%` : '—'} /><div><p className="text-sm text-text-muted">БЖБ / ТЖБ орташа</p><p className="font-bold">{scored.length} жұмыс</p></div></Card>
        <Card className="!p-4 flex items-center gap-4"><Ring value={pct(hGot, hMax)} label={done.length ? `${pct(hGot, hMax)}%` : '—'} /><div><p className="text-sm text-text-muted">Тапсырмалар ұпайы</p><p className="font-bold">{done.length} бағаланған</p></div></Card>
        <Card className="!p-4 flex items-center gap-4"><span aria-hidden="true" className={`grid h-16 w-16 shrink-0 place-items-center rounded-full text-xl font-extrabold ${waiting.length ? 'bg-warning-soft text-warning' : 'bg-surface-2 text-text-muted'}`}>{waiting.length}</span><div><p className="text-sm text-text-muted">Қазір ашық БЖБ</p><p className="font-bold">{waiting.length ? 'Тапсыру керек' : 'Жоқ'}</p></div></Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 items-start">
        <Card className="!p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold"><ClipboardCheck size={20} aria-hidden="true" className="text-accent" />БЖБ / ТЖБ</h2>
          {!exams.length ? <p className="mt-3 text-sm text-text-muted">Курстарыңда әзірге жиынтық жұмыс жоқ.</p> : (
            <ul className="mt-2">
              {exams.map(e => {
                const r = e.result, p = r && !r.hidden ? pct(r.points, r.max) : null;
                return (
                  <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_7rem_4rem] items-center gap-3 border-t border-border py-3">
                    <span className="min-w-0"><span className="block text-sm font-semibold break-words">{e.title}</span><span className="block text-xs text-text-muted">{e.course}{e.quarter ? ` · ${e.quarter}-тоқсан` : ''}</span></span>
                    {p !== null ? <span className="h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label={e.title} aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}><span className="block h-full rounded-full bg-accent" style={{ width: `${p}%` }} /></span>
                      : <span className="text-xs text-text-muted">{r?.hidden ? 'Нәтиже жасырын' : e.open && !e.done ? 'Ашық' : e.done ? 'Тексерілуде' : 'Алда'}</span>}
                    <span className="text-right text-sm font-bold tabular-nums">{p !== null ? `${r!.points}/${r!.max}` : '—'}</span>
                  </li>);
              })}
            </ul>
          )}
          {waiting.length > 0 && <a href="#courses/list" className="mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-accent px-3.5 text-sm font-semibold text-on-accent">Курсқа өтіп тапсыру</a>}
        </Card>
        <Card className="!p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold"><ListChecks size={20} aria-hidden="true" className="text-accent" />Тапсырмалар</h2>
          {hw.loading && !hw.data ? <Skeleton rows={2} /> : !done.length ? <p className="mt-3 text-sm text-text-muted">Әзірге бағаланған тапсырма жоқ.</p> : (
            <ul className="mt-2">{done.slice(0, 6).map(a => (
              <li key={a.assignment_id} className="flex items-center gap-3 border-t border-border py-3">
                <a href={'#hw/' + a.assignment_id} className="min-w-0 flex-1 text-sm font-semibold break-words hover:text-accent">{a.title}</a>
                <span className="text-sm font-bold tabular-nums">{a.points}/{a.max_points}</span>
              </li>))}</ul>
          )}
        </Card>
      </div>

      <StudentFeedback />
    </div>
  );
}
