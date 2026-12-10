// Тапсырмалар → БЖБ / ТЖБ: every exam of the teacher's courses in one list (the exams themselves live in course modules, 071/087).
// Each row: where it is, its openings (cf_exams), how many sent it in (cf_exam_results) and the proctoring marks (cf_exam_focus).
// «Ашу / нәтиже» is the same dialog as in the course; «Өзгерту» opens the exam builder.
import React, { useMemo, useState } from 'react';
import { ClipboardCheck, Clock, Pencil, Play, ShieldAlert, Users } from 'lucide-react';
import { sb, DEMO } from '../config';
import { Card, EmptyState, ErrorBox, Skeleton, useLoad } from '../ui';
import * as st from '../curriculum/store';
import type { Me } from '../curriculum/store';
import { ExamDialog } from '../curriculum/ExamPanel';
import { courseTitle, lessonTitle, moduleTitle } from '../curriculum/display';
import { useLang } from '../lessons/lang';
import { currentQuarter } from '../lessons/model';

type Opening = { id: string; lesson_id: string; class_id: string | null; opens_at: string; closes_at: string | null };
type Row = { lessonId: string; title: string; course: string; module: string; quarter: number | null; grade: number | null; openings: Opening[]; sent: number; marks: number; marked: number };
const live = (e: Opening) => !e.closes_at || new Date(e.closes_at) > new Date();
const minsLeft = (e: Opening) => (e.closes_at ? Math.max(0, Math.round((new Date(e.closes_at).getTime() - Date.now()) / 60000)) : null);

async function load(me: Me, lang: Parameters<typeof lessonTitle>[1]): Promise<Row[]> {
  const curr = await st.loadCurr(me);
  const exams = curr.places.filter(p => p.exam);
  if (!exams.length) return [];
  const ids = exams.map(p => p.lesson_id);
  let openings: Opening[] = [], results: { lesson_id: string; student_id: string }[] = [], focus: { exam_id: string; student_id: string }[] = [];
  if (!DEMO) {
    const e = await sb.from('cf_exams').select('id,lesson_id,class_id,opens_at,closes_at').in('lesson_id', ids).order('opens_at', { ascending: false });
    if (e.error) throw new Error(e.error.message);
    openings = (e.data || []) as Opening[];
    const r = await sb.from('cf_exam_results').select('lesson_id,student_id').in('lesson_id', ids);
    results = (r.data || []) as any[];
    const oids = openings.map(o => o.id);
    if (oids.length) { const f = await sb.from('cf_exam_focus').select('exam_id,student_id').in('exam_id', oids); focus = (f.data || []) as any[]; }
  }
  return exams.map(p => {
    const m = curr.modules.find(x => x.id === p.module_id), c = m && curr.courses.find(x => x.id === m.course_id);
    const l = curr.lessons.find(x => x.id === p.lesson_id);
    const op = openings.filter(o => o.lesson_id === p.lesson_id), oid = new Set(op.map(o => o.id));
    const fm = focus.filter(f => oid.has(f.exam_id));
    return {
      lessonId: p.lesson_id, title: l ? lessonTitle(l, lang) : 'Емтихан', course: c ? courseTitle(c, lang) : '', module: m ? moduleTitle(m, lang) : '',
      quarter: m?.quarter ?? null, grade: m?.grade ?? c?.grade ?? null, openings: op,
      sent: new Set(results.filter(r => r.lesson_id === p.lesson_id).map(r => r.student_id)).size,
      marks: fm.length, marked: new Set(fm.map(f => f.student_id)).size,
    };
  });
}

function Stat({ icon: Icon, tone, label, value, note }: { icon: typeof Play; tone: string; label: string; value: React.ReactNode; note: string }) {
  return (
    <Card className="!p-4 space-y-2">
      <span aria-hidden="true" className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon size={20} /></span>
      <div><p className="text-sm text-text-muted">{label}</p><p className="text-2xl font-extrabold tabular-nums">{value}</p></div>
      <p className="text-xs text-text-muted">{note}</p>
    </Card>
  );
}

export function ExamsHub({ me }: { me: Me }) {
  const [lang] = useLang();
  const q = useLoad(() => load(me, lang), [me.id, lang]);
  const [quarter, setQuarter] = useState<number>(currentQuarter());
  const [dlg, setDlg] = useState<{ id: string; title: string } | null>(null);
  const rows = useMemo(() => (q.data || []).filter(r => !quarter || r.quarter === null || r.quarter === quarter), [q.data, quarter]);
  if (q.loading && !q.data) return <Skeleton rows={4} />;
  if (q.error) return <ErrorBox message={q.error} onRetry={q.reload} />;

  const open = rows.filter(r => r.openings.some(live));
  const firstLive = open[0]?.openings.find(live);
  return (
    <div className="space-y-5">
      <p className="text-text-secondary">Курс модульдеріндегі барлық жиынтық бағалау бір жерде: ашу, бақылау, нәтиже. Жаңа емтихан курс модулінде жасалады.</p>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Stat icon={Play} tone="bg-accent-soft text-on-accent-soft" label="Қазір ашық" value={open.length} note={firstLive && minsLeft(firstLive) !== null ? `${minsLeft(firstLive)} мин қалды` : 'Ашық емтихан жоқ'} />
        <Stat icon={Users} tone="bg-success-soft text-success" label="Тапсырғандар" value={rows.reduce((a, r) => a + r.sent, 0)} note="таңдалған тоқсанда" />
        <Stat icon={ClipboardCheck} tone="bg-warning-soft text-warning" label="Емтихандар" value={rows.length} note={`${rows.filter(r => !r.openings.length).length} әлі ашылмаған`} />
        <Stat icon={ShieldAlert} tone="bg-danger-soft text-danger" label="Прокторинг белгілері" value={rows.reduce((a, r) => a + r.marks, 0)} note={`${rows.reduce((a, r) => a + r.marked, 0)} оқушыда`} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-bold mr-auto">{quarter ? `${quarter}-тоқсан` : 'Барлық тоқсан'} <span className="text-sm font-normal text-text-muted">· {rows.length} емтихан</span></h2>
        <div role="radiogroup" aria-label="Тоқсан" className="inline-flex flex-wrap rounded-xl bg-surface-2 p-1">
          {[1, 2, 3, 4, 0].map(n => (
            <button key={n} type="button" role="radio" aria-checked={quarter === n} onClick={() => setQuarter(n)}
              className={`min-h-[36px] rounded-lg px-3 text-sm cursor-pointer ${quarter === n ? 'bg-surface font-semibold shadow-sm' : 'text-text-secondary hover:text-text'}`}>{n ? `${n}-т.` : 'Барлығы'}</button>))}
        </div>
      </div>
      {!rows.length ? <EmptyState text="Бұл тоқсанда емтихан жоқ. Курс модуліндегі «Емтихан қосу» батырмасымен жасаңыз." action={<a href="#lessons/courses" className="text-accent underline">Курстарға өту</a>} /> : (
        <ul className="space-y-2">
          {rows.map(r => {
            const lv = r.openings.find(live), was = r.openings.length > 0;
            return (
              <li key={r.lessonId}>
                <Card className={`!p-4 flex flex-wrap items-center gap-4 ${lv ? 'ring-2 ring-accent' : ''}`}>
                  <div className="min-w-0 flex-1 basis-64">
                    <p className="font-bold break-words">{r.title}</p>
                    <p className="text-sm text-text-muted">{[r.course, r.module, r.grade && `${r.grade}-сынып`].filter(Boolean).join(' · ')}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${lv ? 'bg-accent-soft text-on-accent-soft' : was ? 'bg-success-soft text-success' : 'bg-surface-2 text-text-secondary'}`}>
                    {lv ? <><Clock size={13} aria-hidden="true" />Ашық{minsLeft(lv) !== null ? ` · ${minsLeft(lv)} мин` : ''}</> : was ? 'Өтті' : 'Ашылмаған'}</span>
                  <span className="text-sm tabular-nums w-28"><b>{r.sent}</b> <span className="text-text-muted">тапсырды</span></span>
                  <span className={`text-sm w-28 ${r.marks ? 'text-danger font-semibold' : 'text-text-muted'}`}>{r.marks ? `${r.marks} белгі` : 'Белгі жоқ'}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setDlg({ id: r.lessonId, title: r.title })} className="min-h-[40px] rounded-lg bg-accent px-3.5 text-sm font-semibold text-on-accent hover:bg-accent-hover cursor-pointer">{lv ? 'Бақылау' : was ? 'Нәтиже' : 'Ашу'}</button>
                    <a href={'#exam/' + r.lessonId} aria-label={`${r.title}: өзгерту`} className="grid h-10 w-10 place-items-center rounded-lg border border-border text-text-secondary hover:bg-surface-2"><Pencil size={16} /></a>
                  </div>
                </Card>
              </li>);
          })}
        </ul>
      )}
      {dlg && <ExamDialog lessonId={dlg.id} title={dlg.title} onClose={() => { setDlg(null); q.reload(); }} />}
    </div>
  );
}
