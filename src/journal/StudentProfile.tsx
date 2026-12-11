import React, { useEffect, useState } from 'react';
import { ArrowLeft, Camera } from 'lucide-react';
import { ClassPhotos } from './ClassPhotos';
import { sb } from '../config';
import { Button, Card, ErrorBox, Skeleton, useLoad } from '../ui';
import { schoolYear } from '../lessons/model';
import { percents, quarter } from './grades';
import { loadBook, mkey } from './store';
import type { Me } from './store';

export interface ProfStu { id: string; full_name: string; class_id: string | null; photo?: string | null }

const GRADE_CLS: Record<number, string> = { 5: 'bg-success-soft text-success', 4: 'bg-accent-soft text-accent', 3: 'bg-warning-soft text-warning', 2: 'bg-danger-soft text-danger' };
const dm = (iso: string) => new Date(iso).toLocaleDateString('kk-KZ', { day: '2-digit', month: '2-digit' });

/** Everything the teacher needs about one student: quarter grades (journal), attendance, answers and points (ClassFlow lessons of the class). */
async function loadProfile(me: Me, s: ProfStu) {
  const cls = s.class_id!;
  const [book, sess, subs, scores] = await Promise.all([
    loadBook(me, cls, schoolYear(new Date())),
    sb.from('cf_sessions').select('id,title,started_at').eq('class_id', cls).not('started_at', 'is', null).order('started_at', { ascending: false }).limit(60),
    sb.from('cf_submissions').select('task_id,session_id,answer,is_correct,points,created_at').eq('student_id', s.id).order('created_at', { ascending: false }).limit(300),
    sb.from('cf_scores').select('points').eq('student_id', s.id),
  ]);
  if (sess.error) throw new Error(sess.error.message);
  const sessions = (sess.data || []) as { id: string; title: string; started_at: string }[];
  const parts = sessions.length
    ? await sb.from('cf_participants').select('session_id,att,away_count').eq('student_id', s.id).in('session_id', sessions.map(x => x.id))
    : { data: [], error: null };
  const sub = (subs.data || []) as { task_id: string; session_id: string; answer: any; is_correct: boolean | null; points: number | null; created_at: string }[];
  const taskIds = [...new Set(sub.slice(0, 30).map(x => x.task_id))];
  const tasks = taskIds.length ? await sb.from('cf_tasks').select('id,prompt,kind,options').in('id', taskIds) : { data: [] };
  // the current path, not the one the list loaded: the photo may have just been changed here
  const cur = await sb.from('profiles').select('photo').eq('id', s.id).maybeSingle();
  const path: string | null = cur.error ? s.photo ?? null : (cur.data as { photo: string | null } | null)?.photo ?? null;
  let photo: string | null = null;
  if (path) photo = /^(https?:|data:|blob:)/.test(path) ? path : (await sb.storage.from('avatars').createSignedUrl(path, 3600)).data?.signedUrl || null;
  return {
    book, sessions, sub, photo, path,
    parts: new Map(((parts.data || []) as any[]).map(p => [p.session_id, p as { att: string | null; away_count: number | null }])),
    tasks: new Map(((tasks.data || []) as any[]).map(t => [t.id, t])),
    points: ((scores.data || []) as { points: number }[]).reduce((a, x) => a + (x.points || 0), 0),
  };
}

const Stat = ({ l, v, sub, tone = 'text-text' }: { l: string; v: React.ReactNode; sub: string; tone?: string }) => (
  <div className="rounded-xl border border-border bg-surface p-4"><div className="text-sm font-semibold text-text-secondary">{l}</div><div className={`text-2xl font-extrabold ${tone}`}>{v}</div><div className="text-sm text-text-secondary">{sub}</div></div>
);

export function StudentProfile({ me, s, className, onBack, onPhotoChanged }: { me: Me; s: ProfStu; className: string; onBack: () => void; onPhotoChanged?: () => void }) {
  const { data, error, loading, reload } = useLoad(() => loadProfile(me, s), [s.id]);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  useEffect(() => { window.scrollTo?.(0, 0); }, [s.id]);

  // quarter results from the journal, as in the gradebook
  const qRes = data ? [1, 2, 3, 4].map(n => {
    const cols = data.book.cols.filter(c => c.quarter === n);
    return quarter(percents(cols.map(c => ({ kind: c.kind, max: c.max_points, points: data.book.marks[mkey(c.id, s.id)] ?? null }))));
  }) : [];
  const cur = [...qRes].reverse().find(Boolean) || null;
  const came = data ? data.sessions.filter(x => data.parts.has(x.id)) : [];
  const attPct = data?.sessions.length ? Math.round(100 * came.length / data.sessions.length) : null;
  const checked = data ? data.sub.filter(x => x.is_correct !== null) : [];
  const right = checked.filter(x => x.is_correct).length;
  const away = came.reduce((a, x) => a + (data!.parts.get(x.id)?.away_count || 0), 0);
  // per-lesson share of correct answers, oldest → newest, last 10 lessons with checked answers
  const trend = data ? data.sessions.map(x => { const c = checked.filter(y => y.session_id === x.id); return c.length ? { d: x.started_at, p: Math.round(100 * c.filter(y => y.is_correct).length / c.length) } : null; }).filter(Boolean).slice(0, 10).reverse() as { d: string; p: number }[] : [];
  const ansText = (x: { task_id: string; answer: any }) => {
    const t = data?.tasks.get(x.task_id), a = x.answer;
    if (t?.kind === 'quiz' && Array.isArray(t.options) && /^\d+$/.test(String(a))) { const o = t.options[Number(a)]; return `${String.fromCharCode(65 + Number(a))}. ${typeof o === 'string' ? o : o?.text ?? ''}`; }
    const v = typeof a === 'string' ? a : a == null ? '' : JSON.stringify(a);
    return v.length > 60 ? v.slice(0, 60) + '…' : v;
  };
  const shown = (onlyWrong ? data?.sub.filter(x => x.is_correct === false) : data?.sub)?.slice(0, 15) || [];

  return (
    <div data-testid="student-profile" className="space-y-4">
      <nav aria-label="Жол" className="flex items-center gap-2 text-sm">
        <Button variant="secondary" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />Сыныптар</Button>
        <span className="text-text-secondary">{className} ›</span><span className="font-semibold">{s.full_name}</span>
      </nav>
      {loading && !data && <Skeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && (<>
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center gap-5">
            {/* 3:4 portrait, as on the school photo */}
            <div className="flex shrink-0 flex-col items-center gap-2">
              {data.photo ? <img src={data.photo} alt="" className="h-[224px] w-[168px] rounded-[28px] border border-border object-cover" />
                : <span aria-hidden="true" className="grid h-[224px] w-[168px] place-items-center rounded-[28px] border border-border bg-accent-soft text-4xl font-extrabold text-on-accent-soft">{s.full_name.split(/\s+/).slice(0, 2).map(w => w[0]).join('')}</span>}
              {s.class_id && <Button variant="secondary" data-testid="profile-photo" aria-pressed={photoOpen} onClick={() => setPhotoOpen(!photoOpen)}><Camera size={16} aria-hidden="true" />{data.photo ? 'Суретті ауыстыру' : 'Сурет қою'}</Button>}
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <h2 className="text-2xl font-extrabold">{s.full_name}</h2>
              <div className="flex flex-wrap gap-2 text-sm"><span className="rounded-lg bg-surface-2 px-2.5 py-1 font-bold">{className}</span>
                {came[0] && <span className="rounded-lg bg-success-soft px-2.5 py-1 font-semibold text-success">Соңғы сабақ: {dm(came[0].started_at)}</span>}</div>
            </div>
          </div>
          {photoOpen && s.class_id && <ClassPhotos classId={s.class_id} className={className} student={{ id: s.id, full_name: s.full_name, photo: data.path }}
            onDone={() => { reload(); onPhotoChanged?.(); }} onClose={() => setPhotoOpen(false)} />}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <Stat l="Тоқсандық баға" v={cur ? cur.grade : '—'} sub={cur ? `${Math.round(cur.pct)}%${cur.provisional ? ' · уақытша' : ''}` : 'журналда ұпай жоқ'} tone="text-accent" />
            <Stat l="Қатысу" v={attPct === null ? '—' : attPct + '%'} sub={`${came.length} / ${data.sessions.length} сабақ`} tone={attPct === null ? 'text-text-muted' : 'text-success'} />
            <Stat l="Дұрыс жауап" v={checked.length ? Math.round(100 * right / checked.length) + '%' : '—'} sub={`${checked.length} жауаптан ${right}`} />
            <Stat l="Ұпай" v={data.points} sub="ClassFlow сабақтарында" />
            <Stat l="Беттен шығу" v={`${away} рет`} sub={`соңғы ${data.sessions.length} сабақта`} tone={away ? 'text-warning' : 'text-text'} />
          </div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-[7fr_5fr]">
          <Card className="space-y-3">
            <h3 className="text-lg font-extrabold">Аналитика: соңғы {trend.length || ''} сабақ</h3>
            {trend.length < 2 ? <p className="text-sm text-text-secondary">Сызба үшін тексерілген жауабы бар кемінде екі сабақ керек.</p> : (() => {
              const W = 560, H = 180, x = (i: number) => 24 + i * (W - 48) / (trend.length - 1), y = (p: number) => H - 24 - p / 100 * (H - 48);
              return (
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Дұрыс жауап үлесі: ${trend.map(t => t.p + '%').join(', ')}`}>
                  {[0, 50, 100].map(p => <g key={p}><line x1="24" x2={W - 24} y1={y(p)} y2={y(p)} stroke="var(--color-border)" strokeDasharray="4 4" /><text x="0" y={y(p) + 4} fontSize="11" fill="var(--color-text-secondary)">{p}</text></g>)}
                  <polyline points={trend.map((t, i) => `${x(i)},${y(t.p)}`).join(' ')} fill="none" stroke="var(--color-accent)" strokeWidth="3" />
                  {trend.map((t, i) => <g key={i}><circle cx={x(i)} cy={y(t.p)} r="4" fill="var(--color-accent)" /><text x={x(i)} y={H - 4} fontSize="11" textAnchor="middle" fill="var(--color-text-secondary)">{dm(t.d)}</text></g>)}
                </svg>
              );
            })()}
          </Card>
          <Card className="space-y-3">
            <h3 className="text-lg font-extrabold">Бағалар</h3>
            <div className="grid grid-cols-4 gap-2">
              {qRes.map((r, i) => (
                <div key={i} className="flex flex-col items-center gap-1 rounded-xl border border-border p-2 text-center">
                  <span className="text-xs font-semibold text-text-secondary">{i + 1}-тоқсан</span>
                  {r ? <span className={`inline-grid h-8 w-8 place-items-center rounded-lg font-extrabold ${GRADE_CLS[r.grade]}`}>{r.grade}</span> : <span className="text-text-muted">—</span>}
                  <span className="text-xs text-text-secondary">{r ? `${Math.round(r.pct)}%${r.provisional ? ' · уақытша' : ''}` : 'жоқ'}</span>
                </div>
              ))}
            </div>
            <h3 className="pt-1 text-lg font-extrabold">Қатысу</h3>
            {data.sessions.length === 0 ? <p className="text-sm text-text-secondary">Бұл сыныпта ClassFlow сабағы әлі өтпеген.</p> : (
              <ul data-testid="profile-att" className="flex flex-wrap gap-1.5">
                {data.sessions.slice(0, 24).map(x => {
                  const p = data.parts.get(x.id), st = !p ? 'келмеді' : p.att === 'late' ? 'кешікті' : 'келді';
                  return <li key={x.id} title={`${x.title} · ${st}`} className={`rounded-md px-2 py-1 text-xs font-semibold ${!p ? 'bg-danger-soft text-danger' : p.att === 'late' ? 'bg-warning-soft text-warning' : 'bg-success-soft text-success'}`}>{dm(x.started_at)}<span className="sr-only"> {st}</span></li>;
                })}
              </ul>
            )}
          </Card>
        </div>

        <Card className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="flex-1 text-lg font-extrabold">Соңғы жауаптары</h3>
            <Button variant={onlyWrong ? 'secondary' : 'primary'} aria-pressed={!onlyWrong} onClick={() => setOnlyWrong(false)}>Барлығы</Button>
            <Button variant={onlyWrong ? 'primary' : 'secondary'} aria-pressed={onlyWrong} onClick={() => setOnlyWrong(true)}>Қателері</Button>
          </div>
          {shown.length === 0 ? <p className="text-sm text-text-secondary">{onlyWrong ? 'Қате жауап жоқ.' : 'Жауап әлі жоқ.'}</p> : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table data-testid="profile-answers" className="w-full text-sm">
                <thead className="bg-surface-2 text-left text-text-secondary"><tr><th scope="col" className="px-3 py-2">Күні</th><th scope="col" className="px-3 py-2">Сабақ</th><th scope="col" className="px-3 py-2">Тапсырма</th><th scope="col" className="px-3 py-2">Жауабы</th><th scope="col" className="px-3 py-2 text-center">Нәтиже</th><th scope="col" className="px-3 py-2 text-center">Ұпай</th></tr></thead>
                <tbody>{shown.map((x, i) => {
                  const t = data.tasks.get(x.task_id);
                  return (
                    <tr key={i} className="border-t border-border">
                      <td className="whitespace-nowrap px-3 py-2 text-text-secondary">{dm(x.created_at)}</td>
                      <td className="px-3 py-2">{data.sessions.find(z => z.id === x.session_id)?.title || '—'}</td>
                      <td className="px-3 py-2">{t?.prompt ? (t.prompt.length > 70 ? t.prompt.slice(0, 70) + '…' : t.prompt) : '—'}</td>
                      <td className={`px-3 py-2 font-mono font-semibold ${x.is_correct ? 'text-success' : x.is_correct === false ? 'text-danger' : ''}`}>{ansText(x) || '—'}</td>
                      <td className="px-3 py-2 text-center">{x.is_correct === null ? <span className="text-text-muted">тексерілмеген</span> : <span className={`inline-grid h-7 w-7 place-items-center rounded-full font-extrabold ${x.is_correct ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'}`}>{x.is_correct ? '✓' : '✗'}<span className="sr-only">{x.is_correct ? 'дұрыс' : 'қате'}</span></span>}</td>
                      <td className="px-3 py-2 text-center font-mono font-bold">{x.points ?? '—'}</td>
                    </tr>
                  );
                })}</tbody>
              </table>
            </div>
          )}
        </Card>
      </>)}
    </div>
  );
}
