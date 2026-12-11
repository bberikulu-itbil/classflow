import React, { useEffect, useState } from 'react';
import { ArrowLeft, ImageUp, KeyRound, Lock, Search, UserCog, Users } from 'lucide-react';
import { StudentProfile } from '../journal/StudentProfile';
import type { ProfStu } from '../journal/StudentProfile';
import { ClassRoster, fakeRoster, loadRoster, needsAttention } from '../journal/ClassRoster';
import { ClassLogins } from '../journal/ClassLogins';
import { ClassPhotos } from '../journal/ClassPhotos';
import { ClassDuties } from '../journal/ClassDuties';
import type { Me } from '../journal/store';
import { sb, DEMO } from '../config';
import { Button, Card, EmptyState, ErrorBox, Skeleton, useLoad } from '../ui';
import { Tabs } from '../ui/Tabs';
import { byName } from './session';

type ClassRow = { id: string; name: string; grade?: number | null; teacher_id?: string | null; tutor_id?: string | null; demo?: boolean };
type StudentRow = ProfStu;
type Viewer = Me & { role?: string };

const NAMES = ['Айдана Нұрлан', 'Әлихан Бек', 'Данияр Серік', 'Жансая Тоқтар', 'Ерасыл Қайрат', 'Мөлдір Ермек', 'Нұрсұлтан Асқар', 'Аружан Марат', 'Темірлан Жақсылық', 'Інжу Рахым', 'Бекзат Оспан', 'Ақбота Қуаныш'];
const fakeStudents = (cls: string, n: number): StudentRow[] => NAMES.slice(0, n).map((full_name, i) => ({ id: `${cls}-st-${i}`, full_name, class_id: cls, photo: null }));
/** «Демо сынып»: a made-up class to show the page to guests; nothing of it is written to the journal. */
const DEMO_CLASS: ClassRow = { id: 'cf-demo-class', name: 'Демо сынып', demo: true };
const DEMO_STUDENTS = fakeStudents(DEMO_CLASS.id, 3);
/** ?demo=teacher: a few made-up classes; the demo teacher is the class teacher of 7B, 9B has none. */
const demoData = (meId: string) => {
  const classes: ClassRow[] = [
    { id: 'c7a', name: '7A', grade: 7, teacher_id: 'someone', demo: true }, { id: 'c7b', name: '7B', grade: 7, teacher_id: meId, demo: true },
    { id: 'c8a', name: '8A', grade: 8, teacher_id: 'someone', demo: true }, { id: 'c9b', name: '9B', grade: 9, demo: true },
  ];
  const students = [...fakeStudents('c7a', 10), ...fakeStudents('c7b', 12), ...fakeStudents('c8a', 9), ...fakeStudents('c9b', 7)];
  return { classes, students };
};
const gradeOf = (c: ClassRow) => c.grade ?? (Number((c.name.match(/\d+/) || [])[0]) || null);

/** Journal › Classes: class cards, then one class with its students (cards, photos), logins and duties. */
export function ClassesView({ me }: { me?: Viewer }) {
  const [openCls, setOpenCls] = useState<string | null>(null);
  const [prof, setProf] = useState<{ s: ProfStu; cls: string } | null>(null);
  const [g, setG] = useState('all');
  const [find, setFind] = useState('');
  const { data, error, loading, reload } = useLoad(async () => {
    if (DEMO) return { ...demoData(me?.id || 't1'), studentsError: '' };
    const [c, s] = await Promise.all([
      sb.from('classes').select('id,name,grade,teacher_id,tutor_id'),
      // shortcut: one request for the whole school's students, grouped here; paginate if a school passes a few thousand
      sb.from('profiles').select('id,full_name,class_id,photo').eq('role', 'student').is('removed_at', null).order('full_name'),
    ]);
    if (c.error) throw new Error(c.error.message);
    const students = [...((s.data || []) as StudentRow[]), ...DEMO_STUDENTS];
    const classes = ((c.data || []) as ClassRow[]).sort((a, b) => byName(a.name, b.name));
    classes.push(DEMO_CLASS);
    return { classes, students, studentsError: s.error?.message || '' };
  }, []);

  useEffect(() => { window.scrollTo?.(0, 0); }, [openCls]);
  const mine = (c: ClassRow) => !!me && (c.teacher_id === me.id || c.tutor_id === me.id);

  if (prof && me) return <StudentProfile me={me} s={prof.s} className={prof.cls} onBack={() => setProf(null)} />;
  if (loading && !data) return <Skeleton />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return null;

  const cls = openCls ? data.classes.find(c => c.id === openCls) : null;
  if (cls) return <ClassPage me={me} cls={cls} students={data.students.filter(s => s.class_id === cls.id)} onBack={() => setOpenCls(null)}
    onProfile={me && !cls.demo ? s => setProf({ s, cls: cls.name }) : undefined} onChanged={reload} />;

  const grades = [...new Set(data.classes.map(gradeOf).filter((x): x is number => !!x))].sort((a, b) => a - b);
  const shown = data.classes.filter(c => g === 'all' || (g === 'mine' ? mine(c) : String(gradeOf(c)) === g));
  const q = find.trim().toLocaleLowerCase('kk');
  const hits = q.length >= 2 ? data.students.filter(s => s.full_name.toLocaleLowerCase('kk').includes(q)).slice(0, 30) : [];
  const chip = (on: boolean) => `inline-flex min-h-[40px] items-center rounded-full border px-4 text-sm font-semibold cursor-pointer ${on ? 'border-accent bg-accent text-on-accent' : 'border-border bg-surface text-text hover:bg-surface-2'}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold">Сыныптар</h2>
          <p className="text-sm text-text-secondary">Сыныпты таңдаңыз: оқушылар, суреттер, логиндер және міндеттер бір жерде.</p>
        </div>
        <label className="flex min-h-[44px] w-full max-w-sm items-center gap-2 rounded-lg border border-border-input bg-surface px-3 text-text-secondary">
          <Search size={16} aria-hidden="true" /><input type="search" value={find} onChange={e => setFind(e.target.value)} placeholder="Оқушыны барлық сыныптан іздеу" aria-label="Оқушыны барлық сыныптан іздеу" className="w-full bg-transparent text-text outline-none" />
        </label>
      </div>
      {data.studentsError && <ErrorBox message={'Оқушылар тізімі қолжетімсіз: ' + data.studentsError} onRetry={reload} />}
      {q.length >= 2 && (
        <Card className="space-y-2" aria-label="Іздеу нәтижесі">
          {hits.length === 0 ? <p className="text-sm text-text-secondary">Оқушы табылмады.</p> : (
            <ul className="divide-y divide-border/60">
              {hits.map(s => {
                const c = data.classes.find(x => x.id === s.class_id);
                return <li key={s.id}><button type="button" disabled={!c} onClick={() => { setFind(''); setOpenCls(c!.id); }} className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left cursor-pointer hover:text-accent">
                  <span>{s.full_name}</span><span className="text-sm text-text-secondary">{c?.name || 'сыныпсыз'}</span></button></li>;
              })}
            </ul>
          )}
        </Card>
      )}
      <div role="group" aria-label="Параллель" className="flex flex-wrap gap-2">
        {[['all', 'Барлығы'], ['mine', 'Менің сыныбым'], ...grades.map(x => [String(x), String(x)])].map(([k, l]) =>
          <button key={k} type="button" aria-pressed={g === k} onClick={() => setG(k)} className={chip(g === k)}>{l}</button>)}
      </div>
      {shown.length === 0 && <EmptyState text={g === 'mine' ? 'Сізге сынып жетекшісі не тәрбиеші ретінде бекітілген сынып жоқ.' : 'Сынып табылмады.'} />}
      <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]">
        {shown.map(c => {
          const list = data.students.filter(s => s.class_id === c.id), withPhoto = list.filter(s => s.photo).length;
          const pct = list.length ? Math.round(100 * withPhoto / list.length) : 0;
          return (
            <li key={c.id}>
              <button type="button" onClick={() => setOpenCls(c.id)} data-testid="class-card"
                className={`flex h-full min-h-[150px] w-full flex-col gap-2.5 rounded-2xl border bg-surface p-4 text-left shadow-sm cursor-pointer hover:border-accent ${c.demo && !DEMO ? 'border-accent/50' : 'border-border'}`}>
                <span className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span className="text-2xl font-extrabold">{c.name}</span>
                  {!!me && c.teacher_id === me.id && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-on-accent-soft">Сынып жетекшісі</span>}
                  {!!me && c.tutor_id === me.id && c.teacher_id !== me.id && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-on-accent-soft">Тәрбиеші</span>}
                  {c.demo && !DEMO && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-on-accent-soft">Көрсетуге арналған</span>}
                </span>
                <span className="text-text-secondary">{data.studentsError ? '—' : `${list.length} оқушы`}</span>
                <span className="flex w-full flex-col gap-1">
                  <span className="text-xs text-text-secondary">Сурет: {withPhoto} / {list.length}</span>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-surface-2"><span className={`block h-full rounded-full ${list.length && pct === 100 ? 'bg-success' : 'bg-accent'}`} style={{ width: pct + '%' }} /></span>
                </span>
                <span className="mt-auto text-sm font-semibold text-accent">Ашу →</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ClassPage({ me, cls, students, onBack, onProfile, onChanged }: { me?: Viewer; cls: ClassRow; students: StudentRow[]; onBack: () => void; onProfile?: (s: ProfStu) => void; onChanged: () => void }) {
  const [tab, setTab] = useState('students');
  const [upload, setUpload] = useState<{ s?: ProfStu } | null>(null);
  const fake = !!cls.demo;
  const roster = useLoad(() => (fake || !me ? Promise.resolve(fakeRoster(students)) : loadRoster(me, cls.id, students)), [cls.id, students.map(s => s.photo).join()]);
  useEffect(() => { setUpload(null); }, [tab]);
  const rows = roster.data || [];
  const withLessons = rows.filter(r => r.lessons);
  const avgAtt = withLessons.length ? Math.round(withLessons.reduce((a, r) => a + r.came / r.lessons, 0) / withLessons.length * 100) : null;
  const attn = rows.filter(needsAttention).length;
  const photos = students.filter(s => s.photo).length;
  const isTeacher = !!me && !!cls.teacher_id && cls.teacher_id === me.id;
  // the user's rule (11 Dec): stored logins only for this class's class teacher and for admins
  const canLogins = isTeacher || me?.role === 'admin';
  const who = isTeacher ? 'Сынып жетекшісі: Сіз' : cls.teacher_id || cls.id === DEMO_CLASS.id ? '' : 'Сынып жетекшісі тағайындалмаған';
  const done = () => { onChanged(); roster.reload(); };

  return (
    <div className="space-y-4">
      <nav aria-label="Жол" className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="secondary" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />Сыныптар</Button>
        <span className="text-text-secondary">Журнал › Сыныптар ›</span><strong>{cls.name}</strong>
      </nav>
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold">{cls.name} сыныбы</h2>
          <p className="text-text-secondary">{[`${students.length} оқушы`, who].filter(Boolean).join(' · ')}</p>
          {fake && <p className="text-xs text-text-secondary">Көрсетуге арналған: деректер ойдан алынған, ештеңе сақталмайды.</p>}
        </div>
        <dl className="flex flex-wrap gap-2.5">
          <div className="rounded-xl border border-border px-3.5 py-2"><dt className="text-xs text-text-secondary">Орташа қатысу</dt><dd className="text-xl font-extrabold text-success">{avgAtt === null ? '—' : avgAtt + '%'}</dd></div>
          <div className="rounded-xl border border-border px-3.5 py-2"><dt className="text-xs text-text-secondary">Суреті бар</dt><dd className="text-xl font-extrabold">{photos} / {students.length}</dd></div>
          <div className="rounded-xl border border-border px-3.5 py-2"><dt className="text-xs text-text-secondary">Назар керек</dt><dd className="text-xl font-extrabold text-warning">{roster.data ? attn : '—'}</dd></div>
        </dl>
      </Card>

      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0 flex-1">
          <Tabs id="cls" label="Сынып бөлімдері" value={tab} onChange={setTab} tabs={[
            { key: 'students', label: `Оқушылар · ${students.length}`, icon: Users },
            { key: 'logins', label: 'Логин және құпия сөз', icon: KeyRound },
            { key: 'duties', label: 'Міндеттер', icon: UserCog },
          ]} />
        </div>
        {tab === 'students' && !fake && <Button onClick={() => setUpload(upload && !upload.s ? null : {})} aria-pressed={!!upload && !upload.s}><ImageUp size={16} aria-hidden="true" />Суреттерді жүктеу</Button>}
      </div>

      <div id="cls-panel" role="tabpanel" aria-labelledby={`cls-tab-${tab}`} className="space-y-3">
        {tab === 'students' && (<>
          {upload && <ClassPhotos key={upload.s?.id || 'all'} classId={cls.id} className={cls.name} student={upload.s && { id: upload.s.id, full_name: upload.s.full_name, photo: upload.s.photo ?? null }} onDone={done} onClose={() => setUpload(null)} />}
          {roster.loading && !roster.data && <Skeleton />}
          {roster.error && <ErrorBox message={roster.error} onRetry={roster.reload} />}
          {roster.data && <ClassRoster className={cls.name} rows={rows} onOpen={onProfile} onPhoto={fake ? undefined : s => setUpload({ s })} />}
        </>)}
        {tab === 'logins' && (canLogins
          ? <ClassLogins classId={cls.id} className={cls.name} fake={fake ? students.map(s => s.full_name) : undefined} />
          : <Card className="space-y-2" data-testid="logins-locked">
              <Lock size={24} aria-hidden="true" className="text-text-secondary" />
              <h3 className="font-semibold">Логин және құпия сөз · {cls.name}</h3>
              <p className="max-w-2xl text-text-secondary">{cls.teacher_id || cls.id === DEMO_CLASS.id
                ? 'Бұл сыныптың логиндері мен құпия сөздерін тек сынып жетекшісі мен әкімші көреді.'
                : `${cls.name} сыныбына сынып жетекшісі тағайындалмаған, сондықтан бұл тізімді қазір тек әкімші көреді.`}</p>
            </Card>)}
        {tab === 'duties' && <ClassDuties key={cls.id} classId={cls.id} autoOpen fake={fake ? students : undefined} />}
      </div>
    </div>
  );
}
