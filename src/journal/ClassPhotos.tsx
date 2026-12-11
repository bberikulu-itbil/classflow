import React, { useRef, useState } from 'react';
import { ImageUp } from 'lucide-react';
import { sb } from '../config';
import { Button, Card, ErrorBox } from '../ui';
import { isImage, matchPhotos } from './photoMatch';

interface Stu { id: string; full_name: string; photo: string | null }
interface Row { s: Stu; file?: File; url?: string; state: 'wait' | 'busy' | 'ok' | 'err'; err?: string }

/** A square 512px JPEG under 1 MB: the «avatars» bucket takes only image/jpeg up to 1 MB. */
async function toAvatar(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file).catch(() => { throw new Error('Сурет ашылмады: HEIC/DNG болса, JPG-ке айналдырыңыз'); });
  const side = Math.min(bmp.width, bmp.height), N = Math.min(512, side);
  const c = document.createElement('canvas'); c.width = c.height = N;
  // centre crop, a little above the middle so the face stays in the circle
  c.getContext('2d')!.drawImage(bmp, (bmp.width - side) / 2, Math.max(0, (bmp.height - side) * 0.3), side, side, 0, 0, N, N);
  const b: Blob | null = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
  if (!b) throw new Error('Суретті өңдеу мүмкін болмады');
  return b;
}

/** Bulk profile photos for one class: pick the class folder (e.g. downloaded from Drive), files are matched by the student's name in the folder or file name, then uploaded through set_student_photo (class teacher, tutor or deputy only). */
export function ClassPhotos({ classId, className, student, onDone, onClose }: { classId: string; className: string; student?: Stu; onDone?: () => void; onClose?: () => void }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null); // class_council: class teacher, tutor or deputy
  React.useEffect(() => { setAllowed(null); sb.rpc('class_council', { p_class: classId }).then(r => setAllowed(r.error ? null : !!r.data), () => {}); }, [classId]);
  const dirRef = useRef<HTMLInputElement>(null), fileRef = useRef<HTMLInputElement>(null);
  React.useEffect(() => { setRows(null); setErr(''); }, [classId, student?.id]);

  const pick = async (list: FileList | null) => {
    if (!list?.length) return;
    setErr('');
    if (student) { // one student, from the camera button on a card: the file is theirs whatever its name
      const f = [...list].find(x => isImage(x.name));
      if (!f) { setErr('Сурет файлын таңдаңыз (JPG, PNG)'); return; }
      rows?.forEach(r => r.url && URL.revokeObjectURL(r.url));
      setRows([{ s: student, file: f, url: URL.createObjectURL(f), state: 'wait' }]);
      if (fileRef.current) fileRef.current.value = '';
      return;
    }
    const { data, error } = await sb.from('profiles').select('id,full_name,photo').eq('class_id', classId).eq('role', 'student').is('removed_at', null).order('full_name');
    if (error) { setErr(error.message); return; }
    const files = [...list].filter(f => isImage(f.webkitRelativePath || f.name));
    const byPath = new Map(files.map(f => [f.webkitRelativePath || f.name, f]));
    const m = matchPhotos([...byPath.keys()], data as Stu[]);
    rows?.forEach(r => r.url && URL.revokeObjectURL(r.url));
    setRows((data as Stu[]).map(s => { const f = m.has(s.id) ? byPath.get(m.get(s.id)!) : undefined; return { s, file: f, url: f && URL.createObjectURL(f), state: 'wait' }; }));
    if (dirRef.current) dirRef.current.value = ''; if (fileRef.current) fileRef.current.value = '';
  };

  const put = async () => {
    if (!rows) return;
    setBusy(true);
    const next = [...rows];
    for (let i = 0; i < next.length; i++) {
      const r = next[i];
      if (!r.file || r.state === 'ok') continue;
      next[i] = { ...r, state: 'busy' }; setRows([...next]);
      try {
        const path = `${r.s.id}/${crypto.randomUUID()}.jpg`;
        const up = await sb.storage.from('avatars').upload(path, await toAvatar(r.file), { contentType: 'image/jpeg' });
        if (up.error) throw up.error;
        const { error } = await sb.rpc('set_student_photo', { p_student: r.s.id, p_path: path });
        if (error) { await sb.storage.from('avatars').remove([path]); throw error; }
        next[i] = { ...r, state: 'ok' };
      } catch (e: any) {
        const m = String(e?.message || 'Қате');
        next[i] = { ...r, state: 'err', err: /row-level security|Суретті өзі/i.test(m) ? 'Құқық жоқ: тек сынып жетекшісі, тәрбиеші немесе орынбасар' : m };
      }
      setRows([...next]);
    }
    setBusy(false);
    onDone?.(); // the journal shows the new photos
  };

  const found = rows?.filter(r => r.file).length || 0, done = rows?.filter(r => r.state === 'ok').length || 0;
  return (
    <Card className="space-y-3" aria-label="Оқушылардың суреттері">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">{student ? `Сурет: ${student.full_name}` : `Сыныптың суреттері · ${className}`}</h2>
        <div className="flex flex-wrap gap-2">
          {/* webkitdirectory: the whole class folder at once; the second button takes loose files named after students */}
          <input ref={dirRef} type="file" className="hidden" multiple {...({ webkitdirectory: '' } as any)} onChange={e => pick(e.target.files)} />
          <input ref={fileRef} type="file" className="hidden" multiple={!student} accept="image/*" onChange={e => pick(e.target.files)} />
          {!student && <Button variant="secondary" disabled={busy} onClick={() => dirRef.current?.click()}><ImageUp size={16} aria-hidden="true" />Папканы таңдау</Button>}
          <Button variant="secondary" disabled={busy} onClick={() => fileRef.current?.click()}>{student ? <><ImageUp size={16} aria-hidden="true" />Файлды таңдау</> : 'Файлдарды таңдау'}</Button>
          {rows && found > 0 && <Button data-testid="photos-put" disabled={busy || done === found || allowed === false} onClick={put}>{busy ? `Жүктелуде… ${done}/${found}` : done === found ? `✓ ${done} сурет қойылды` : `${found - done} суретті қою`}</Button>}
        </div>
      </div>
      {!rows && student && <p className="text-sm text-text-secondary">Бір суретті таңдаңыз (JPG, PNG). Ол 512×512 болып қиылып, профильге қойылады. Мұны сынып жетекшісі, тәрбиеші немесе орынбасар жасай алады.</p>}
      {!rows && !student && <p className="text-sm text-text-secondary">Сыныптың папкасын таңдаңыз: ішінде әр оқушының атымен папка немесе файл болсын («Абдимажитов Нуржан/фото.jpg»). Сурет 512×512 болып қиылып, профильге қойылады. Мұны сынып жетекшісі, тәрбиеші немесе орынбасар жасай алады.</p>}
      {allowed === false && <p role="note" data-testid="photos-denied" className="rounded-lg bg-warning-soft p-3 text-sm text-warning">Бұл сыныпқа сурет қоюға құқығыңыз жоқ. Суретті сынып жетекшісі, тәрбиеші немесе орынбасар қояды. Сәйкестікті алдын ала қарап шығуға болады.</p>}
      {err && <ErrorBox message={err} />}
      {rows && (
        <ul data-testid="class-photos" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(r => (
            <li key={r.s.id} className="flex items-center gap-3 rounded-xl border border-border bg-surface p-2">
              {r.url ? <img src={r.url} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" /> : <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface-2 text-text-muted" aria-hidden="true">?</span>}
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{r.s.full_name}</div>
                <div className={`text-xs ${r.state === 'err' ? 'text-danger' : r.state === 'ok' ? 'text-success' : 'text-text-secondary'}`}>
                  {r.state === 'ok' ? '✓ Қойылды' : r.state === 'busy' ? 'Жүктелуде…' : r.state === 'err' ? r.err : r.file ? (r.s.photo ? 'Бұрынғы суреттің орнына қойылады' : 'Табылды') : 'Сурет табылмады'}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
