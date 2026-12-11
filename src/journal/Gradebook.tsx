import { sb } from '../config';
import React, { useEffect, useState } from 'react';
import { ImageUp, KeyRound, Search, Trash2, Users } from 'lucide-react';
import { Button, Card, EmptyState, ErrorBox, Field, Skeleton, inputCls, useLoad } from '../ui';
import { Chips } from '../ui/Chips';
import { ClassChips, QuarterChips, useFilters } from '../lessons/Filters';
import { currentQuarter, schoolYear } from '../lessons/model';
import { KINDS, annual, gradeOfPoints, kindOf, maxOk, percents, quarter, thresholds } from './grades';
import type { Kind } from './grades';
import { addCol, addCols, delCol, loadBook, loadClasses, mkey, setMark } from './store';
import { getPrefs } from '../prefs';
import { loadSched } from '../schedule/store';
import { loadCurr } from '../curriculum/store';
import { ClassLogins } from './ClassLogins';
import { ClassPhotos } from './ClassPhotos';
import { ClassDuties } from './ClassDuties';
import type { Book, Col, Me } from './store';

const defaultMax = (k: Kind): number => (k === 'kb' ? getPrefs().kbMax : k === 'bzb' ? 15 : 25);
const MAX_HINT: Record<Kind, string> = { kb: '1–100', bzb: '7–20', tzb: '25 немесе 30' };
const dm = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}`;
const pct = (x: number | null) => (x === null ? '—' : Math.round(x) + '%');
const GRADE_CLS: Record<number, string> = { 5: 'bg-success-soft text-success', 4: 'bg-accent-soft text-accent', 3: 'bg-surface-2 text-text', 2: 'bg-danger-soft text-danger' };
const Grade = ({ g, label }: { g: number; label?: string }) => <span aria-label={label} className={`inline-flex min-w-[2rem] justify-center rounded-md px-2 py-0.5 text-sm font-bold ${GRADE_CLS[g]}`}>{g}</span>;

/** One mark. Commits on blur or Enter; an empty cell means "not assessed", 0 is a real zero. */
function Cell({ value, max, label, onCommit, onBad }: { value: number | undefined; max: number; label: string; onCommit: (v: number | null) => void; onBad: (m: string) => void }) {
  const tone = value === undefined ? 'bg-surface' : value / max >= 0.85 ? 'bg-success-soft font-semibold text-success' : value / max < 0.5 ? 'bg-warning-soft font-semibold text-warning' : 'bg-surface';
  const [v, setV] = useState(value === undefined ? '' : String(value));
  const [bad, setBad] = useState(false);
  useEffect(() => { setV(value === undefined ? '' : String(value)); setBad(false); }, [value]);
  const commit = () => {
    if (v.trim() === '') { setBad(false); if (value !== undefined) onCommit(null); return; }
    const n = Number(v.replace(',', '.'));
    if (!Number.isFinite(n) || n < 0 || n > max || (n * 2) % 1 !== 0) { setBad(true); onBad(`${label}: ұпай 0 мен ${max} аралығында болуы керек (0,5 қадаммен)`); return; }
    setBad(false);
    if (n !== value) onCommit(n);
  };
  return <input value={v} onChange={e => setV(e.target.value)} onBlur={commit} onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
    inputMode="decimal" aria-label={label} aria-invalid={bad || undefined}
    className={`h-10 w-14 rounded-md border text-center ${tone === 'bg-surface' ? 'bg-surface text-text' : tone} ${bad ? 'border-danger' : 'border-border-input'}`} />;
}

function AddColumn({ busy, count, onAdd }: { busy: boolean; count: Record<Kind, number>; onAdd: (c: { kind: Kind; title: string; held_on: string; max_points: number }) => void }) {
  const [kind, setKind] = useState<Kind>('kb');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [max, setMax] = useState(String(defaultMax('kb')));
  const [err, setErr] = useState('');
  const pick = (k: Kind) => { setKind(k); setMax(String(defaultMax(k))); setErr(''); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const m = Number(max);
    if (!maxOk(kind, m)) return setErr(`${kindOf(kind).short} үшін ең жоғары ұпай: ${MAX_HINT[kind]}`);
    if (!date) return setErr('Күнін көрсетіңіз');
    setErr(''); onAdd({ kind, title: title.trim() || `${kindOf(kind).short} ${count[kind] + 1}`, held_on: date, max_points: m }); setTitle('');
  };
  return (
    <Card className="space-y-3">
      <h2 className="font-semibold">Баған қосу</h2>
      <form onSubmit={submit} className="space-y-3" noValidate>
        <Chips legend="Түрі" name="kind" value={kind} onChange={v => pick(v as Kind)} options={KINDS.map(x => ({ v: x.k, label: `${x.short} · ${x.full}` }))} />
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Атауы">{id => <input id={id} className={inputCls} value={title} maxLength={80} placeholder={`${kindOf(kind).short} ${count[kind] + 1}`} onChange={e => setTitle(e.target.value)} />}</Field>
          <Field label="Күні">{id => <input id={id} type="date" className={inputCls} value={date} onChange={e => setDate(e.target.value)} />}</Field>
          <Field label={`Ең жоғары ұпай (${MAX_HINT[kind]})`} error={err}>{id => <input id={id} inputMode="numeric" className={inputCls} value={max} onChange={e => setMax(e.target.value)} aria-invalid={!!err || undefined} />}</Field>
        </div>
        <Button type="submit" loading={busy}>Қосу</Button>
      </form>
    </Card>
  );
}

export function Gradebook({ me }: { me: Me }) {
  const classes = useLoad(loadClasses, []);
  const [f, set] = useFilters();
  const q = f.q || currentQuarter(), year = schoolYear(new Date());
  const cls = f.cls || classes.data?.[0]?.id || '';
  const book = useLoad<Book | null>(() => (cls ? loadBook(me, cls, year) : Promise.resolve(null)), [cls, me.id]);
  const sched = useLoad(() => loadSched(me, year, q), [q, me.id]);
  const curr = useLoad(() => loadCurr(me), [me.id]);
  const [allCols, setCols] = useState<Col[]>([]);
  const cols = allCols.filter(c => c.quarter === q);
  const [lmax, setLmax] = useState(String(getPrefs().kbMax));
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [ask, setAsk] = useState<Col | null>(null);
  useEffect(() => { if (book.data) { setCols(book.data.cols); setMarks(book.data.marks); setMsg(''); setAsk(null); } }, [book.data]);

  const sorted = [...cols].sort((a, b) => KINDS.findIndex(k => k.k === a.kind) - KINDS.findIndex(k => k.k === b.kind) || a.held_on.localeCompare(b.held_on) || a.title.localeCompare(b.title, 'kk', { numeric: true }));
  const count = { kb: 0, bzb: 0, tzb: 0 } as Record<Kind, number>;
  cols.forEach(c => count[c.kind]++);
  const students = book.data?.students || [];
  // profiles.photo paths live in the private «avatars» bucket: one batch of signed URLs per class
  const [pics, setPics] = useState<Record<string, string>>({});
  useEffect(() => {
    const st = (book.data?.students || []).filter(s => s.photo && !/^(https?:|data:|blob:)/.test(s.photo));
    setPics({});
    if (!st.length) return;
    sb.storage.from('avatars').createSignedUrls(st.map(s => s.photo!), 3600).then(r => {
      const by = new Map((r.data || []).map(x => [x.path, x.signedUrl]));
      setPics(Object.fromEntries(st.map(s => [s.id, by.get(s.photo!) || ''])));
    }, () => {});
  }, [book.data]);
  // Attendance in this quarter: the class's ClassFlow lessons (schedule slots with a session) and who joined each one.
  const qSess = [...new Set((sched.data?.slots || []).filter(x => x.class_id === cls && x.session_id).map(x => x.session_id!))];
  const slotSess = new Map((sched.data?.slots || []).map(x => [x.id, x.session_id]));
  const [came, setCame] = useState<Map<string, Map<string, string>> | null>(null); // session -> student -> att
  const qKey = qSess.join(',');
  useEffect(() => {
    setCame(null);
    if (!qSess.length) return;
    sb.from('cf_participants').select('session_id,student_id,att').in('session_id', qSess).then(r => {
      if (r.error) return;
      const m = new Map<string, Map<string, string>>(qSess.map(id => [id, new Map()]));
      (r.data || []).forEach((p: any) => m.get(p.session_id)?.set(p.student_id, p.att || 'present'));
      setCame(m);
    }, () => {});
  }, [qKey]);
  const attOf = (stu: string) => {
    if (!came || !came.size) return null;
    const all = [...came.values()], here = all.filter(m => m.has(stu)).length;
    return { pct: Math.round(100 * here / all.length), miss: all.length - here, late: all.filter(m => m.get(stu) === 'late').length };
  };
  const absentAt = (c: Col, stu: string) => { const sid = c.slot_id && slotSess.get(c.slot_id); return !!(sid && came?.get(sid) && !came.get(sid)!.has(stu)); };
  const [tool, setTool] = useState<'' | 'logins' | 'photos' | 'duties'>('');
  const [find, setFind] = useState('');
  const who = (s: { id: string; full_name: string }) => (
    <span className="inline-flex items-center gap-2">
      {pics[s.id] ? <img src={pics[s.id]} alt="" loading="lazy" className="h-7 w-7 shrink-0 rounded-full object-cover" /> : <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full bg-surface-2" />}
      <span>{s.full_name}</span>
    </span>
  );
  const fail = (e: unknown) => setMsg(e instanceof Error ? e.message : 'Қате');

  const mark = async (col: Col, stu: string, v: number | null) => {
    const k = mkey(col.id, stu), prev = marks[k];
    setMarks(m => { const n = { ...m }; if (v === null) delete n[k]; else n[k] = v; return n; }); setMsg('');
    try { await setMark(me, col.id, stu, v); } catch (e) { setMarks(m => { const n = { ...m }; if (prev === undefined) delete n[k]; else n[k] = prev; return n; }); fail(e); }
  };
  const add = async (c: { kind: Kind; title: string; held_on: string; max_points: number }) => {
    setBusy(true); setMsg('');
    try { const col = await addCol(me, { ...c, class_id: cls, school_year: year, quarter: q }); setCols(x => [...x, col]); } catch (e) { fail(e); } finally { setBusy(false); }
  };
  const remove = async (col: Col) => {
    setAsk(null);
    try { await delCol(me, col.id); setCols(x => x.filter(c => c.id !== col.id)); setMarks(m => Object.fromEntries(Object.entries(m).filter(([k]) => !k.startsWith(col.id + '|')))); } catch (e) { fail(e); }
  };

  const resultIn = (list: Col[], stu: string) => {
    const p = percents(list.map(c => ({ kind: c.kind, max: c.max_points, points: marks[mkey(c.id, stu)] ?? null })));
    return { p, r: quarter(p) };
  };
  const result = (stu: string) => resultIn(sorted, stu);
  // Lessons already held (started, or dated today or earlier) that have a lecture and are not a column yet.
  const today = new Date(), todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const linked = new Set(allCols.map(c => c.slot_id).filter(Boolean));
  const lessonTitle = (id: string | null) => curr.data?.lessons.find(l => l.id === id)?.title;
  const cand = (sched.data?.slots || []).filter(x => x.class_id === cls && x.lesson_id && lessonTitle(x.lesson_id) && (x.session_id || x.held_on <= todayIso) && !linked.has(x.id));
  const lmaxErr = maxOk('kb', Number(lmax)) ? '' : `ҚБ үшін ең жоғары ұпай: ${MAX_HINT.kb}`;
  const addLessons = async () => {
    setBusy(true); setMsg('');
    try {
      const made = await addCols(me, cand.map(x => ({ class_id: cls, school_year: year, quarter: q, kind: 'kb' as Kind, title: lessonTitle(x.lesson_id)!.slice(0, 80), held_on: x.held_on, max_points: Number(lmax), slot_id: x.id })));
      setCols(x => [...x, ...made]);
    } catch (e) { fail(e); } finally { setBusy(false); }
  };
  const byQuarter = (stu: string) => [1, 2, 3, 4].map(n => resultIn(allCols.filter(c => c.quarter === n), stu).r);
  const groups = KINDS.map(k => ({ ...k, cols: sorted.filter(c => c.kind === k.k) })).filter(g => g.cols.length);

  return (
    <main className="mx-auto max-w-6xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Сынып журналы</h1>
      {classes.error && <ErrorBox message={classes.error} onRetry={classes.reload} />}
      <Card className="space-y-3">
        {classes.data && <ClassChips f={{ ...f, cls }} set={set} classes={classes.data} all={false} />}
        <QuarterChips f={{ ...f, q }} set={set} all={false} />
      </Card>
      {cls && classes.data && (() => {
        const cname = classes.data.find((c: any) => c.id === cls)?.name || '';
        const T = [['logins', 'Логин, құпия сөз', KeyRound], ['photos', 'Суреттер', ImageUp], ['duties', 'Міндеттер', Users]] as const;
        return (<>
          {/* the class tools sit closed in one row: passwords must not be on screen by default */}
          <div role="group" aria-label="Сынып құралдары" className="flex flex-wrap gap-2">
            {T.map(([k, l, I]) => <Button key={k} variant={tool === k ? 'primary' : 'secondary'} aria-pressed={tool === k} data-testid={`tool-${k}`} onClick={() => setTool(tool === k ? '' : k)}><I size={16} aria-hidden="true" />{l}</Button>)}
          </div>
          {tool === 'logins' && <ClassLogins classId={cls} className={cname} />}
          {tool === 'photos' && <ClassPhotos classId={cls} className={cname} onDone={book.reload} />}
          {tool === 'duties' && <ClassDuties key={cls} classId={cls} />}
        </>);
      })()}
      {book.data && students.length > 0 && cols.length > 0 && (() => {
        const res = students.map(s => ({ s, r: result(s.id).r })).filter(x => x.r);
        const avg = res.length ? Math.round(res.reduce((a, x) => a + x.r!.pct, 0) / res.length) : null;
        const dist = [5, 4, 3, 2].map(g => res.filter(x => x.r!.grade === g).length);
        const risk = res.filter(x => x.r!.pct < 50);
        const atts = students.map(s => attOf(s.id)).filter(Boolean) as { pct: number; miss: number }[];
        const att = atts.length ? Math.round(atts.reduce((a, x) => a + x.pct, 0) / atts.length) : null;
        const Stat = ({ l, v, sub, tone = 'text-text' }: { l: string; v: React.ReactNode; sub: string; tone?: string }) => (
          <div className="rounded-xl border border-border bg-surface p-4"><div className="text-sm font-semibold text-text-secondary">{l}</div><div className={`text-2xl font-extrabold ${tone}`}>{v}</div><div className="text-sm text-text-secondary">{sub}</div></div>);
        return (
          <div data-testid="class-stats" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat l="Сынып орташасы" v={avg === null ? '—' : avg + '%'} sub={`${q}-тоқсан, ${students.length} оқушы`} tone="text-accent" />
            <Stat l="Қатысу" v={att === null ? '—' : att + '%'} sub={came ? `${qSess.length} сабақ · ${atts.reduce((a, x) => a + x.miss, 0)} рет келмеді` : 'ClassFlow сабағы әлі жоқ'} tone={att === null ? 'text-text-muted' : 'text-success'} />
            <Stat l="«5» / «4» / «3» / «2»" v={dist.join(' · ')} sub={res.some(x => x.r!.provisional) ? 'уақытша бағалар' : 'тоқсандық бағалар'} />
            <Stat l="Назар аударыңыз" v={`${risk.length} оқушы`} sub={risk.length ? risk.map(x => x.s.full_name.split(' ')[0]).slice(0, 3).join(', ') + (risk.length > 3 ? '…' : '') : 'бәрі 50%-дан жоғары'} tone={risk.length ? 'text-warning' : 'text-text'} />
          </div>
        );
      })()}
      {book.data?.local && <p role="note" className="rounded-lg bg-surface-2 p-3 text-sm text-text-secondary">Баға тек осы браузерде сақталады: дерекқорда журнал кестелері әлі жоқ (007_gradebook.sql іске қосылмаған).</p>}
      <p role="status" aria-live="polite" className={msg ? 'rounded-lg bg-danger-soft p-3 text-sm text-danger' : 'sr-only'}>{msg}</p>
      {book.error && <ErrorBox message={book.error} onRetry={book.reload} />}
      {book.loading && !book.data && <Skeleton />}
      {book.data && students.length === 0 && <EmptyState text="Бұл сыныпта әлі оқушы жоқ. Оқушылар «Журнал › Сыныптар» арқылы қосылады." />}
      {book.data && students.length > 0 && (
        <>
          {cols.length === 0 && <EmptyState text="Бұл тоқсанда баған жоқ. Төмендегі форма арқылы алғашқы ҚБ, БЖБ немесе ТЖБ бағанын қосыңыз." />}
          {cols.length > 0 && students.length > 8 && (
            <label className="flex min-h-[44px] max-w-xs items-center gap-2 rounded-lg border border-border-input bg-surface px-3 text-text-secondary">
              <Search size={16} aria-hidden="true" /><input data-testid="stu-find" value={find} onChange={e => setFind(e.target.value)} placeholder="Оқушыны іздеу" aria-label="Оқушыны іздеу" className="w-full bg-transparent text-text outline-none" />
            </label>
          )}
          {cols.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <caption className="sr-only">{`Сынып журналы, ${q}-тоқсан: әр оқушының ұпайлары мен тоқсандық бағасы`}</caption>
                <thead className="bg-surface-2 text-text-secondary">
                  <tr>
                    <td rowSpan={2} className="sticky left-0 z-10 bg-surface-2 px-3 py-2 text-left align-bottom font-semibold">Оқушы</td>
                    {came && <th rowSpan={2} scope="col" className="px-2 py-2 align-bottom font-semibold">Қатысу</th>}
                    {groups.map(g => <th key={g.k} scope="colgroup" colSpan={g.cols.length} className="border-l border-border px-2 py-1 text-center" title={g.full}>{g.short}</th>)}
                    <th scope="colgroup" colSpan={5} className="border-l border-border px-2 py-1 text-center">Тоқсан</th>
                  </tr>
                  <tr>
                    {groups.flatMap(g => g.cols.map(c => (
                      <th key={c.id} scope="col" className="border-l border-border px-2 py-1 align-top font-normal">
                        <div className="flex items-start justify-center gap-1">
                          <span className="min-w-0 text-center"><span className="block font-semibold text-text break-words">{c.title}</span>
                            <span className="block text-xs">{dm(c.held_on)} · max {c.max_points}</span>
                            {c.session_id && <span className="block text-xs text-accent" title={c.sent_at ? `ClassFlow сабағынан жіберілген, соңғы рет ${dm(c.sent_at.slice(0, 10))}` : 'ClassFlow сабағынан жіберілген'}>сабақтан</span>}
                            {c.kind !== 'kb' && <span className="block text-xs">{(() => { const [a, b, d] = thresholds(c.max_points); return `3≥${a} · 4≥${b} · 5≥${d}`; })()}</span>}
                          </span>
                          <button type="button" aria-label={`${c.title}: бағанды өшіру`} onClick={() => setAsk(c)} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-muted hover:bg-border"><Trash2 size={14} aria-hidden="true" /></button>
                        </div>
                      </th>
                    )))}
                    {['ҚБ', 'БЖБ', 'ТЖБ', 'Барлығы', 'Баға'].map(h => <th key={h} scope="col" className="border-l border-border px-2 py-1 text-center font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {students.filter(s => !find.trim() || s.full_name.toLowerCase().includes(find.trim().toLowerCase())).map(s => {
                    const { p, r } = result(s.id);
                    const a = attOf(s.id);
                    return (
                      <tr key={s.id} className="border-t border-border">
                        <th scope="row" className="sticky left-0 z-10 bg-surface px-3 py-1 text-left font-medium">{who(s)}</th>
                        {came && <td className="px-2 py-1 text-center text-text-secondary" title={a ? `${a.miss} рет келмеді, ${a.late} рет кешікті` : ''}>{a ? a.pct + '%' : '—'}</td>}
                        {sorted.map(c => {
                          const v = marks[mkey(c.id, s.id)];
                          return (
                            <td key={c.id} className="border-l border-border px-2 py-1">
                              <div className="flex items-center justify-center gap-1">
                                <Cell value={v} max={c.max_points} label={`${s.full_name}: ${c.title}`} onCommit={x => mark(c, s.id, x)} onBad={setMsg} />
                                {v === undefined && absentAt(c, s.id) && <span title="Бұл сабаққа келмеді" className="rounded bg-surface-2 px-1.5 py-0.5 text-xs font-bold text-text-secondary">жоқ</span>}
                                {c.kind !== 'kb' && v !== undefined && <Grade g={gradeOfPoints(v, c.max_points)} label={`баға ${gradeOfPoints(v, c.max_points)}`} />}
                              </div>
                            </td>
                          );
                        })}
                        {(['kb', 'bzb', 'tzb'] as Kind[]).map(k => <td key={k} className="border-l border-border px-2 py-1 text-center">{pct(p[k])}</td>)}
                        <td className="border-l border-border px-2 py-1 text-center font-semibold">{r ? pct(r.pct) : '—'}</td>
                        <td className="border-l border-border px-2 py-1 text-center">{r ? <span className="inline-flex items-center gap-1"><Grade g={r.grade} />{r.provisional && <span className="text-xs text-text-muted">уақытша</span>}</span> : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {cols.length > 0 && (
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-3.5 w-3.5 rounded bg-success-soft" />85% және жоғары</span>
              <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-3.5 w-3.5 rounded bg-warning-soft" />50%-дан төмен</span>
              {came && <span className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-3.5 w-3.5 rounded bg-surface-2" />жоқ — сол сабаққа келмеді</span>}
            </p>
          )}
          {ask && (
            <div role="alertdialog" aria-label="Бағанды өшіру" className="flex flex-wrap items-center gap-3 rounded-lg bg-danger-soft p-3 text-sm text-danger">
              <span>«{ask.title}» бағаны және ондағы барлық ұпай өшіріледі. Жалғастырасыз ба?</span>
              <Button variant="danger" onClick={() => remove(ask)}>Өшіру</Button>
              <Button variant="secondary" onClick={() => setAsk(null)}>Болдырмау</Button>
            </div>
          )}
          <AddColumn busy={busy} count={count} onAdd={add} />
          {cand.length > 0 && (
            <Card className="space-y-3">
              <h2 className="font-semibold">Өткен сабақтар</h2>
              <p className="text-sm text-text-secondary">Дәрісі бар, өтіліп қойған, бірақ әлі бағанға айналмаған сабақтар: {cand.length}. Әрқайсысынан бір ҚБ бағаны жасалады (қажет емесін кейін өшіре аласыз).</p>
              <ul className="text-sm">{cand.map(x => <li key={x.id}>{dm(x.held_on)} · {x.period}-сабақ · {lessonTitle(x.lesson_id)}</li>)}</ul>
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-44"><Field label={`Ең жоғары ұпай (${MAX_HINT.kb})`} error={lmaxErr}>{id => <input id={id} inputMode="numeric" className={inputCls} value={lmax} aria-invalid={!!lmaxErr || undefined} onChange={e => setLmax(e.target.value)} />}</Field></div>
                <Button loading={busy} disabled={!!lmaxErr} onClick={addLessons}>Сабақтардан ҚБ бағандарын қосу</Button>
              </div>
            </Card>
          )}
          {allCols.length > 0 && (
            <section aria-label="Жылдық баға" className="space-y-2">
              <h2 className="font-semibold">Жылдық баға</h2>
              <div tabIndex={0} role="region" aria-label="Жылдық баға кестесі" className="overflow-x-auto rounded-lg border border-border focus-visible:ring-2 focus-visible:ring-accent">
                <table className="w-full text-sm">
                  <caption className="sr-only">Тоқсандық бағалар және жылдық баға</caption>
                  <thead className="bg-surface-2 text-text-secondary"><tr>
                    <th scope="col" className="px-3 py-2 text-left">Оқушы</th>
                    {[1, 2, 3, 4].map(n => <th key={n} scope="col" className="border-l border-border px-2 py-2 text-center">{n}-тоқсан</th>)}
                    <th scope="col" className="border-l border-border px-2 py-2 text-center">Жыл</th>
                  </tr></thead>
                  <tbody>{students.map(s => {
                    const qs = byQuarter(s.id), got = qs.filter(Boolean) as NonNullable<typeof qs[number]>[];
                    const y = annual(got.map(x => x.grade));
                    return (
                      <tr key={s.id} className="border-t border-border">
                        <th scope="row" className="px-3 py-1 text-left font-medium">{who(s)}</th>
                        {qs.map((r, i) => <td key={i} className="border-l border-border px-2 py-1 text-center">{r ? <span className="inline-flex items-center gap-1"><Grade g={r.grade} />{r.provisional && <span className="text-xs text-text-muted">уақытша</span>}</span> : '—'}</td>)}
                        <td className="border-l border-border px-2 py-1 text-center">{y ? <span className="inline-flex items-center gap-1"><Grade g={y} />{(got.length < 4 || got.some(x => x.provisional)) && <span className="text-xs text-text-muted">уақытша</span>}</span> : '—'}</td>
                      </tr>
                    );
                  })}</tbody>
                </table>
              </div>
              <p className="text-sm text-text-secondary">Жылдық баға — тоқсандық бағалардың орташасы, жақын бүтінге дөңгелектеледі. Төрт тоқсан толмағанша немесе тоқсандық баға уақытша болса, жыл бағасы да «уақытша».</p>
            </section>
          )}
          <p className="text-sm text-text-secondary">Тоқсандық баға = ҚБ 25% + БЖБ 25% + ТЖБ 50%. Пайыз: 0–39% — «2», 40–64% — «3», 65–84% — «4», 85–100% — «5». Бос ұяшық — «бағаланбады», ал 0 — нақты нөл. Бір бөлік (мысалы ТЖБ) әлі жоқ болса, баға «уақытша» деп белгіленеді.</p>
        </>
      )}
    </main>
  );
}
