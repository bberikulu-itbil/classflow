// Points scale editor: rows "from N points -> grade", live check and preview. Used by the lesson page (own scale of a lesson)
// and by Профиль және баптаулар › Бағалау шкаласы (the teacher's default scale for lessons without their own).
import React, { useState } from 'react';
import { Plus, Ruler, Trash2, Wand2 } from 'lucide-react';
import { Button, Card, ErrorBox, Field, Skeleton, inputCls, useLoad } from '../ui';
import type { Band, Scale } from './scale';
import { GRADE_MAX, effective, evenBands, gradeOf, rangeText, ranges, scaleError } from './scale';
import { dropScale, loadScales, saveScale, scalesLocal } from './scaleStore';

/** The scale as small chips: "0–9 → 1 · 10–19 → 3 · 20+ → 5". */
export function ScaleChips({ bands }: { bands: Band[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Шкала">
      {ranges(bands).map(r => (
        <li key={r.from} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-text-secondary whitespace-nowrap">
          {rangeText(r)} ұпай → <span className="text-text">{r.grade}</span>
        </li>
      ))}
    </ul>
  );
}

export function ScaleEditor({ initial, gradeMax = GRADE_MAX, onSave, onCancel, saving }: {
  initial: Band[]; gradeMax?: number; onSave: (b: Band[]) => void; onCancel?: () => void; saving?: boolean;
}) {
  // text inputs so a half-typed number does not jump; parsed on every change
  const [rows, setRows] = useState(() => (initial.length ? initial : [{ min: 0, grade: 1 }]).map(b => ({ min: String(b.min), grade: String(b.grade) })));
  const [full, setFull] = useState('');
  const [test, setTest] = useState('');
  const bands: Band[] = rows.map(r => ({ min: r.min.trim() === '' ? NaN : Number(r.min.replace(',', '.')), grade: r.grade.trim() === '' ? NaN : Number(r.grade) }));
  const err = scaleError(bands, gradeMax);
  const set = (i: number, k: 'min' | 'grade', v: string) => setRows(rs => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const add = () => setRows(rs => {
    const last = rs[rs.length - 1];
    const min = (Number(last?.min) || 0) + 5, grade = Math.min(gradeMax, (Number(last?.grade) || 0) + 1);
    return [...rs, { min: String(min), grade: String(grade) }];
  });
  const fill = () => { const f = Number(full); if (f > 0) setRows(evenBands(f, gradeMax).map(b => ({ min: String(b.min), grade: String(b.grade) }))); };
  const t = test.trim() === '' ? null : Number(test.replace(',', '.'));
  const grades = Array.from({ length: gradeMax }, (_, i) => i + 1);

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full max-w-md text-left text-sm">
          <caption className="sr-only">Шкала жолдары: қанша ұпайдан бастап қандай баға</caption>
          <thead><tr className="border-b border-border text-text-secondary"><th scope="col" className="py-2 pr-3">Ұпайдан бастап</th><th scope="col" className="py-2 pr-3">Аралық</th><th scope="col" className="py-2 pr-3">Баға</th><th scope="col"><span className="sr-only">Өшіру</span></th></tr></thead>
          <tbody>
            {rows.map((r, i) => {
              const rg = !err ? ranges(bands)[i] : null;
              return (
                <tr key={i} className="border-b border-border">
                  <td className="py-2 pr-3 w-32">
                    <input aria-label={`${i + 1}-жол: ұпайдан бастап`} inputMode="decimal" className={inputCls} value={r.min} disabled={i === 0}
                      onChange={e => set(i, 'min', e.target.value)} />
                  </td>
                  <td className="py-2 pr-3 text-text-muted whitespace-nowrap">{rg ? rangeText(rg) + ' ұпай' : '—'}</td>
                  <td className="py-2 pr-3 w-24">
                    <select aria-label={`${i + 1}-жол: баға`} className={inputCls} value={r.grade} onChange={e => set(i, 'grade', e.target.value)}>
                      {grades.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </td>
                  <td className="py-2 text-right">
                    {i > 0 && <Button variant="ghost" aria-label={`${i + 1}-жолды өшіру`} onClick={() => setRows(rs => rs.filter((_, j) => j !== i))}><Trash2 size={16} aria-hidden="true" /></Button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <Button variant="secondary" onClick={add} disabled={rows.length >= 30}><Plus size={16} aria-hidden="true" />Жол қосу</Button>
        <div className="w-36"><Field label="Сабақтың толық ұпайы">{id => <input id={id} inputMode="numeric" className={inputCls} value={full} placeholder="мысалы 55" onChange={e => setFull(e.target.value)} />}</Field></div>
        <Button variant="secondary" onClick={fill} disabled={!(Number(full) > 0)}><Wand2 size={16} aria-hidden="true" />Біркелкі толтыру</Button>
      </div>
      <p className="text-sm text-text-muted">Бірінші жол әрқашан 0 ұпайдан басталады. Әр жол келесі жолдың ұпайына дейін созылады. «Біркелкі толтыру» толық ұпайды 1–{gradeMax} бағаға тең бөледі, кейін кез келген жолды өзгертуге болады.</p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-36"><Field label="Тексеріп көру: ұпай">{id => <input id={id} inputMode="decimal" className={inputCls} value={test} onChange={e => setTest(e.target.value)} />}</Field></div>
        {t !== null && !Number.isNaN(t) && !err && <p role="status" className="pb-3 text-sm">{t} ұпай → баға <strong>{gradeOf(bands, t)}</strong></p>}
      </div>
      {err && <p role="alert" className="text-sm text-danger">{err}</p>}
      <div className="flex flex-wrap gap-2">
        <Button disabled={!!err} loading={saving} onClick={() => onSave(bands)}>Шкаланы сақтау</Button>
        {onCancel && <Button variant="secondary" onClick={onCancel}>Болдырмау</Button>}
      </div>
    </div>
  );
}

const localNote = 'Шкала әзірге осы браузерде сақталады: дерекқорда шкала кестесі әлі жоқ.';

/** Lesson page card: which scale grades this lesson (own / default / none), edit it, or go back to the default. */
export function LessonScaleCard({ lessonId, meId, scales, onChange }: { lessonId: string; meId: string; scales: Scale[]; onChange: (s: Scale[]) => void }) {
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const { scale, own } = effective(lessonId, scales);
  const run = async (f: () => Promise<Scale[]>) => { setBusy(true); setErr(''); try { onChange(await f()); setEdit(false); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); } };
  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-on-accent-soft"><Ruler size={20} /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">Бағалау шкаласы</h2>
          <p className="text-sm text-text-muted">{own ? 'Осы сабақтың өз шкаласы' : scale ? 'Әдепкі шкала қолданылып тұр' : 'Шкала қойылмаған: ұпай бағаға айналмайды'}</p>
        </div>
        {!edit && <Button variant="secondary" onClick={() => setEdit(true)}>{own ? 'Өзгерту' : 'Осы сабаққа шкала қою'}</Button>}
        {!edit && own && <Button variant="ghost" loading={busy} onClick={() => run(() => dropScale(meId, lessonId))}>Әдепкіге қайту</Button>}
      </div>
      {!edit && scale && <ScaleChips bands={scale.bands} />}
      {!edit && !scale && <p className="text-sm text-text-secondary">Әдепкі шкаланы <a className="text-accent underline" href="#settings/scale">Профиль және баптаулар › Бағалау шкаласы</a> бетінде қоюға болады.</p>}
      {edit && <ScaleEditor initial={scale?.bands || []} gradeMax={scale?.grade_max || GRADE_MAX} saving={busy}
        onSave={b => run(() => saveScale(meId, lessonId, b, scale?.grade_max || GRADE_MAX))} onCancel={() => { setEdit(false); setErr(''); }} />}
      {err && <p role="alert" className="text-sm text-danger">{err}</p>}
      {scalesLocal() && <p className="text-xs text-text-muted">{localNote}</p>}
    </Card>
  );
}

/** Профиль және баптаулар › Бағалау шкаласы: the default scale for every lesson that has no scale of its own. */
export function DefaultScale({ me }: { me: { id: string } }) {
  const { data, error, loading, reload } = useLoad(() => loadScales(me.id), [me.id]);
  const [list, setList] = useState<Scale[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ t: string; bad?: boolean } | null>(null);
  const all = list || data || [];
  const def = all.find(s => s.lesson_id === null) || null;
  const nOwn = all.filter(s => s.lesson_id !== null).length;
  const run = async (f: () => Promise<Scale[]>, ok: string) => { setBusy(true); setMsg(null); try { setList(await f()); setMsg({ t: ok }); } catch (e) { setMsg({ t: (e as Error).message, bad: true }); } finally { setBusy(false); } };
  if (loading && !data) return <Skeleton rows={2} />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div className="space-y-4">
      <p className="text-text-secondary">Сабақта жиналған ұпай осы шкала бойынша 1–{GRADE_MAX} бағаға айналады. Өз шкаласы жоқ әр сабаққа осы әдепкі шкала қолданылады. Бір сабаққа бөлек шкала керек болса, оны сабақтың бетінде қойыңыз{nOwn ? ` (қазір өз шкаласы бар сабақ: ${nOwn})` : ''}.</p>
      <Card className="space-y-3">
        <h2 className="font-semibold">Әдепкі шкала</h2>
        {def && <ScaleChips bands={def.bands} />}
        <ScaleEditor key={def ? JSON.stringify(def.bands) : 'new'} initial={def?.bands || []} saving={busy}
          onSave={b => run(() => saveScale(me.id, null, b), 'Әдепкі шкала сақталды')} />
        {def && <Button variant="ghost" disabled={busy} onClick={() => run(() => dropScale(me.id, null), 'Әдепкі шкала өшірілді')}>Әдепкі шкаланы өшіру</Button>}
        {msg && <p role={msg.bad ? 'alert' : 'status'} className={'text-sm ' + (msg.bad ? 'text-danger' : 'text-success')}>{msg.t}</p>}
        {scalesLocal() && <p className="text-xs text-text-muted">{localNote}</p>}
      </Card>
    </div>
  );
}
