import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, CircleMinus, Dices, Gem, Image as ImageIcon, Link2, ListChecks, Megaphone, Timer as TimerIcon, TrendingDown, X, Maximize, Minimize, Music, Play as PlayIcon, Save, Settings2, SlidersHorizontal, Target, Unlink, Upload, Video } from 'lucide-react';
import { sb, DEMO } from '../config';
import { Button, Card, EmptyState, ErrorBox, Field, Skeleton, inputCls, useLoad } from '../ui';
import { JeopardyPanel, RulesTab } from './JeopardyPanel';
import { Confetti, JeopardyLogo, MediaView, SBtn, Timer } from './JeopardyStage';
import { MediaPanel, useMediaStatus } from './JeopardyMedia';
import { uploadAudio, uploadSlideImage } from '../lessons/media';
import { MAX_CATS, MAX_OPTS, MAX_TEAMS, ROWS, addRun, applyScore, cellValues, cleanQ, isUrl, maxWager, newTeam, points, useSetup } from './jeopardyStore';
import type { Cat, Ctx, Game, Me, Media, MediaT, Q, Setup } from './jeopardyStore';
const newCat = (): Cat => ({ name: '', qs: Array.from({ length: ROWS }, () => ({ q: '', a: '' })) });
const newGame = (): Game => ({ id: crypto.randomUUID(), title: '', cats: [newCat(), newCat(), newCat()] });
const filled = (g: Game) => g.cats.reduce((n, c) => n + c.qs.filter(x => x.q.trim()).length, 0);

// Games are rows of cf_jeopardy (supabase/006_jeopardy.sql). Until that table exists (and in ?demo) they stay in this browser.
const read = (key: string): Game[] => {
  try {
    const v = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(v) ? v.filter(g => g && typeof g.id === 'string' && Array.isArray(g.cats)) : [];
  } catch { return []; }
};
const write = (key: string, games: Game[]) => { try { localStorage.setItem(key, JSON.stringify(games)); return true; } catch { return false; } };
const NO_SAVE = 'Браузер сақтауға рұқсат бермеді (құпия режимде болуы мүмкін)';
const localKey = (me: Me) => 'cf_jeopardy_' + me.id;
let noTable = !!DEMO; // flips to true on the first "table does not exist" answer
const missing = (e: { code?: string }) => e.code === 'PGRST205' || e.code === '42P01';

async function listGames(me: Me): Promise<{ games: Game[]; local: boolean }> {
  if (!noTable) {
    const { data, error } = await sb.from('cf_jeopardy').select('id,title,data').order('updated_at', { ascending: false });
    if (!error) return { games: (data || []).map((r: any) => ({ id: r.id, title: r.title, cats: r.data })), local: false };
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  return { games: read(localKey(me)), local: true };
}
async function saveGame(me: Me, g: Game) {
  if (!noTable) {
    const { error } = await sb.from('cf_jeopardy').upsert({ id: g.id, school_id: me.school_id, owner_id: me.id, title: g.title, data: g.cats });
    if (!error) return;
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  const all = read(localKey(me));
  if (!write(localKey(me), all.some(x => x.id === g.id) ? all.map(x => (x.id === g.id ? g : x)) : [g, ...all])) throw new Error(NO_SAVE);
}
async function removeGame(me: Me, id: string) {
  if (!noTable) {
    const { error } = await sb.from('cf_jeopardy').delete().eq('id', id);
    if (!error) return;
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  if (!write(localKey(me), read(localKey(me)).filter(x => x.id !== id))) throw new Error(NO_SAVE);
}

// The whole game travels inside the link (deflate + base64url), so no server is needed.
// shortcut: the link is a snapshot (later edits need a new link) and grows with the text; move to a database row if links get too long.
const pipe = async (data: Uint8Array, s: CompressionStream | DecompressionStream) =>
  new Uint8Array(await new Response(new Blob([data as BlobPart]).stream().pipeThrough(s)).arrayBuffer());
const toB64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0));
export async function encodeGame(g: Game) {
  // a question is [q, a] or, with extras (options, DOUBLE/RISK, media), [q, a, {o, k, m}]
  const json = JSON.stringify({ t: g.title, c: g.cats.map(c => [c.name, c.qs.map(x => (x.opts || x.kind || x.media ? [x.q, x.a, { o: x.opts, k: x.kind, m: x.media }] : [x.q, x.a]))]) });
  return toB64(await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw')));
}
export async function decodeGame(payload: string): Promise<Game> {
  if (!payload || payload.length > 20000) throw new Error('bad');
  const d = JSON.parse(new TextDecoder().decode(await pipe(fromB64(payload), new DecompressionStream('deflate-raw'))));
  const str = (v: unknown) => { if (typeof v !== 'string') throw new Error('bad'); return v; };
  if (!Array.isArray(d.c) || d.c.length < 1) throw new Error('bad');
  return {
    id: crypto.randomUUID(), title: str(d.t),
    cats: d.c.slice(0, MAX_CATS).map((c: unknown[]) => {
      const qs = (Array.isArray(c[1]) ? c[1] : []).slice(0, ROWS).map((x: any[]) => cleanQ({ q: str(x[0]), a: str(x[1]), opts: x[2]?.o, kind: x[2]?.k, media: x[2]?.m }));
      while (qs.length < ROWS) qs.push({ q: '', a: '' });
      return { name: str(c[0]), qs };
    }),
  };
}

/** Questions (by «category, points») that lack the full set of test options; the standard asks for them on every question. */
const lacksOpts = (q: Q) => !!q.q.trim() && (q.opts || []).filter(o => o.trim()).length < MAX_OPTS;
const noOpts = (g: Game) => g.cats.flatMap(c => c.qs.map((q, ri) => (lacksOpts(q) ? `«${c.name || '?'}, ${points(ri)}»` : ''))).filter(Boolean).slice(0, 4).join(', ');
const problem = (g: Game) =>
  !g.title.trim() ? 'Ойынға атау беріңіз.'
  : g.cats.some(c => !c.name.trim()) ? 'Әр тақырыптың атауы болуы керек (қажетсізін өшіріңіз).'
  : g.cats.some(c => c.qs.some(x => x.q.trim() && !x.a.trim())) ? 'Жауабы жоқ сұрақ бар.'
  : noOpts(g) ? `Әр сұрақта ${MAX_OPTS} қате тест нұсқасы болуы керек (стандарт). Толтырылмаған: ${noOpts(g)}.`
  : g.cats.some(c => c.qs.some(x => x.media && !isUrl(x.media.url))) ? 'Медиа сілтемесі http:// немесе https:// деп басталуы керек (немесе медианы алып тастаңыз).'
  : g.cats.some(c => c.qs.some(x => x.media?.to != null && x.media.to <= (x.media.from || 0))) ? 'Үзіндінің соңы басынан кейін болуы керек.'
  : filled(g) === 0 ? 'Кемінде бір сұрақ жазыңыз.' : '';

const MEDIA: [MediaT | '', string][] = [['', 'Жоқ'], ['image', 'Сурет (көмекші)'], ['audio', 'Аудио: әнді тап'], ['video', 'Видео: фильмді тап']];
const MEDIA_HINT: Record<MediaT, string> = {
  image: 'Сурет сілтемесі (https://…) немесе файлды жүктеңіз.',
  audio: 'YouTube сілтемесі, .mp3 сілтемесі немесе өз файлыңыз. Тек дыбыс естіледі, сурет жасырылады. 5–10 секундтық үзінді үшін басы мен соңын жазыңыз.',
  video: 'YouTube сілтемесі немесе .mp4 файл сілтемесі. Қысқа үзінді үшін басы мен соңын жазыңыз.',
};
const extras = (q: Q) => (q.kind ? 1 : 0) + (q.media ? 1 : 0);

/** One question of the editor: points, question, answer, and (folded) its options, DOUBLE/RISK mark and media. */
function QRow({ q, label, pts, set, schoolId }: { q: Q; label: string; pts: number; set: (fn: (q: Q) => void) => void; schoolId?: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [upErr, setUpErr] = useState('');
  const n = extras(q);
  const m = q.media;
  const setM = (patch: Partial<Media>) => set(x => { x.media = { ...(x.media as Media), ...patch }; });
  const sec = (v: string) => (v === '' ? undefined : Math.max(0, Math.round(+v) || 0));
  const upload = async (f?: File) => {
    if (!f || !schoolId) return;
    setBusy(true); setUpErr('');
    try { const url = await (m?.t === 'audio' ? uploadAudio : uploadSlideImage)(f, schoolId); setM({ url }); } catch (e) { setUpErr((e as Error).message || 'Қате'); }
    setBusy(false);
  };
  return (
    <div className="rounded-md border border-border p-2 space-y-2">
      <div className="grid gap-2 sm:grid-cols-[5rem_1fr_1fr_auto] sm:items-center">
        <span className="text-sm font-semibold text-text-secondary">{pts} ұпай</span>
        <input className={inputCls} aria-label={`${label}: сұрақ`} placeholder="Сұрақ" value={q.q} onChange={e => set(x => { x.q = e.target.value; })} />
        <input className={inputCls} aria-label={`${label}: жауап`} placeholder="Жауап" value={q.a} onChange={e => set(x => { x.a = e.target.value; })} />
        <Button variant={n ? 'primary' : 'secondary'} aria-expanded={open} aria-label={`${label}: қосымша (DOUBLE/RISK, медиа)${n ? `, ${n} қосылған` : ''}`} onClick={() => setOpen(o => !o)}>
          <Settings2 size={16} aria-hidden="true" />{n ? n : ''}
        </Button>
      </div>
      <div role="group" aria-label={`${label}: қате тест нұсқалары`} className="grid gap-2 sm:grid-cols-[5rem_1fr_1fr_1fr] sm:items-center">
        <span aria-hidden="true" className="text-xs font-semibold text-text-muted">Қате нұсқалар</span>
        {Array.from({ length: MAX_OPTS }, (_, i) => (
          <input key={i} className={inputCls} aria-label={`${label}: ${i + 1}-қате нұсқа`} placeholder={`${i + 1}-қате нұсқа`} value={q.opts?.[i] || ''}
            onChange={e => set(x => { const o = Array.from({ length: MAX_OPTS }, (_, j) => x.opts?.[j] || ''); o[i] = e.target.value; while (o.length && !o[o.length - 1]) o.pop(); if (o.length) x.opts = o; else delete x.opts; })} />
        ))}
      </div>
      {open && (
        <div className="grid gap-3 md:grid-cols-2 rounded-md bg-surface-2 p-3">
          <Field label="Ұяшық түрі">{id => (
            <select id={id} className={inputCls} value={q.kind || ''} onChange={e => set(x => { const v = e.target.value; if (v === 'double' || v === 'risk') x.kind = v; else delete x.kind; })}>
              <option value="">Қалыпты</option><option value="double">DOUBLE: дұрыс жауапқа ×2</option><option value="risk">RISK: команда өз ұпайын тігеді</option>
            </select>)}</Field>
          <div className="space-y-2">
            <Field label="Мультимедиа">{id => (
              <select id={id} className={inputCls} value={m?.t || ''} onChange={e => set(x => { const t = e.target.value as MediaT | ''; if (t) x.media = { t, url: x.media?.url || '' }; else delete x.media; })}>
                {MEDIA.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>)}</Field>
            {m && <>
              <input className={inputCls} aria-label={`${label}: медиа сілтемесі`} placeholder="https://…" value={m.url} onChange={e => setM({ url: e.target.value })} />
              {m.t !== 'video' && schoolId && (
                <label className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-border cursor-pointer text-sm font-semibold hover:bg-surface">
                  <Upload size={16} aria-hidden="true" />{busy ? 'Жүктелуде…' : m.t === 'audio' ? 'Аудио файлды жүктеу (MP3, ≤10 МБ)' : 'Суретті жүктеу'}
                  <input type="file" accept={m.t === 'audio' ? 'audio/*' : 'image/png,image/jpeg,image/webp,image/gif'} className="sr-only" disabled={busy}
                    onChange={e => { upload(e.target.files?.[0]); e.target.value = ''; }} />
                </label>)}
              {m.t === 'image' && <input className={inputCls} aria-label={`${label}: сурет авторы / лицензиясы`} placeholder="Автор, лицензия (міндетті емес)" value={m.credit || ''} onChange={e => setM({ credit: e.target.value })} />}
              {m.t !== 'image' && (
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Басы, с">{id => <input id={id} type="number" min={0} className={inputCls} value={m.from ?? ''} onChange={e => setM({ from: sec(e.target.value) })} />}</Field>
                  <Field label="Соңы, с">{id => <input id={id} type="number" min={0} className={inputCls} value={m.to ?? ''} onChange={e => setM({ to: sec(e.target.value) })} />}</Field>
                </div>)}
              <p className="text-xs text-text-secondary">{MEDIA_HINT[m.t]}</p>
              {upErr && <p role="alert" className="text-sm text-danger">{upErr}</p>}
            </>}
          </div>
          {m && isUrl(m.url) && <div className="md:col-span-2 rounded-md bg-[#0b1677] p-3"><MediaView m={m} /></div>}
        </div>
      )}
    </div>
  );
}

function Editor({ initial, onSave, onCancel, saveLabel = 'Сақтау', playLabel = 'Сақтап ойнау', schoolId }: { initial: Game; onSave: (g: Game, play: boolean) => void; onCancel: () => void; saveLabel?: string; playLabel?: string; schoolId?: string }) {
  const [g, setG] = useState(initial);
  const [shown, setShown] = useState(false);
  const set = (fn: (g: Game) => void) => setG(p => { const n = structuredClone(p); fn(n); return n; });
  const msg = problem(g);
  const submit = (play: boolean) => { if (msg) setShown(true); else onSave({ ...g, title: g.title.trim(), cats: g.cats.map(c => ({ ...c, qs: c.qs.map(cleanQ) })) }, play); };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Jeopardy құрастыру</h2>
      <details open className="rounded-md bg-accent-soft text-on-accent-soft p-3 text-sm">
        <summary className="font-semibold cursor-pointer">Ойын құру стандарттары</summary>
        <ol className="mt-2 ml-5 list-decimal space-y-1">
          <li>1–{MAX_CATS} тақырып, әр тақырыпта 100–500 ұпайлық {ROWS} сұрақ.</li>
          <li>Әр сұрақтың бір дұрыс жауабы және {MAX_OPTS} қате тест нұсқасы болады: «Тест нұсқаларын көру» ережесі қосылғанда команда A–D нұсқаларын көреді.</li>
          <li>Қате нұсқалар сенімді болсын: дұрыс жауапқа ұқсас, бірақ анық қате.</li>
          <li>Мультимедиа (⚙): ән немесе фильм үзіндісі 5–10 секунд, сурет тек көмекші, жауапты ашып қоймайды.</li>
          <li>DOUBLE мен RISK ұяшықтары тақтада жасырын, ойында ғана ашылады.</li>
        </ol>
      </details>
      <Field label="Ойын атауы">{id => <input id={id} className={inputCls} value={g.title} onChange={e => set(x => { x.title = e.target.value; })} placeholder="Мысалы: Python негіздері" />}</Field>
      {g.cats.map((c, ci) => (
        <Card key={ci} className="space-y-3">
          <div className="flex items-end gap-2">
            <div className="flex-1"><Field label={`${ci + 1}-тақырып атауы`}>{id => <input id={id} className={inputCls} value={c.name} onChange={e => set(x => { x.cats[ci].name = e.target.value; })} />}</Field></div>
            {g.cats.length > 1 && <Button variant="secondary" aria-label={`${ci + 1}-тақырыпты өшіру`} onClick={() => set(x => { x.cats.splice(ci, 1); })}>Өшіру</Button>}
          </div>
          {c.qs.map((q, ri) => (
            <QRow key={ri} q={q} label={`${c.name || ci + 1 + '-тақырып'}, ${points(ri)}`} pts={points(ri)} schoolId={schoolId}
              set={fn => set(x => { fn(x.cats[ci].qs[ri]); })} />
          ))}
        </Card>
      ))}
      {g.cats.length < MAX_CATS && <Button variant="secondary" onClick={() => set(x => { x.cats.push(newCat()); })}>+ Тақырып қосу</Button>}
      {shown && msg && <p role="alert" className="text-sm text-danger">{msg}</p>}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => submit(false)}>{saveLabel}</Button>
        <Button variant="success" onClick={() => submit(true)}>{playLabel}</Button>
        <Button variant="ghost" onClick={onCancel}>Болдырмау</Button>
      </div>
    </div>
  );
}

type SetupState = readonly [Setup, (fn: (p: Setup) => Setup) => void];

function PanelButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return <Button variant="secondary" aria-expanded={open} onClick={onClick}><SlidersHorizontal size={16} aria-hidden="true" />Параметрлер</Button>;
}

type Step = 'splash' | 'wager' | 'q';
interface Open {
  c: number; r: number; double: boolean; risk: boolean; step: Step;
  ox: string; oy: string;             // where the question grows from (the picked cell)
  team: number; wager: number;        // RISK: who bets and how much
  opts: boolean; picked: number | null; answer: boolean;
  scored: Record<number, { prev: number; d: number }>;
}
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const MEDIA_ICON = { image: ImageIcon, audio: Music, video: Video };

function Play({ game: initial, onExit, ctx, state, onSaveGame, schoolId }: { game: Game; onExit: () => void; ctx: Ctx; state: SetupState; onSaveGame?: (g: Game) => Promise<void>; schoolId?: string }) {
  const [game, setGame] = useState(initial);
  const media = useMediaStatus(game);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [clipDone, setClipDone] = useState(false);
  const setMedia = onSaveGame && (async (c: number, r: number, m: Media) => {
    const g = structuredClone(game);
    g.cats[c].qs[r].media = m;
    await onSaveGame(g);
    setGame(g);
  });
  const [setup, update] = state;
  const { teams, rules } = setup;
  const setTeams = (fn: (t: Setup['teams']) => Setup['teams']) => update(p => ({ ...p, teams: fn(p.teams) }));
  const [panel, setPanel] = useState(false);
  const [saved, setSaved] = useState('');
  const autoSaved = useRef(false);
  const [phase, setPhase] = useState<'intro' | 'board'>('intro');
  const [firstBoard, setFirstBoard] = useState(true);
  const [secret, setSecret] = useState<Set<string>>(new Set()); // hidden random DOUBLEs
  const [used, setUsed] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Open | null>(null);
  const [flash, setFlash] = useState<Record<number, { d: number; k: number }>>({});
  const head = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [fs, setFs] = useState(false);
  useEffect(() => { head.current?.focus(); }, [open?.step, open?.c, open?.r]);
  useEffect(() => {
    const h = () => setFs(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', h);
    return () => { document.removeEventListener('fullscreenchange', h); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  }, []);
  const toggleFs = () => (fs ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(() => {});

  const key = (c: number, r: number) => `${c}-${r}`;
  const playable = (c: number, r: number) => !!game.cats[c].qs[r].q.trim();
  const cells = game.cats.flatMap((c, ci) => c.qs.map((_, ri) => [ci, ri] as const)).filter(([c, r]) => playable(c, r));
  const total = cells.length;
  const missingOpts = cells.filter(([c, r]) => lacksOpts(game.cats[c].qs[r])).length;
  const optsOn = rules.options && missingOpts === 0;
  const [fineFor, setFineFor] = useState<number | null>(null);
  const [fine, setFine] = useState(0);
  const done = phase === 'board' && used.size >= total && total > 0;
  const best = Math.max(...teams.map(t => t.score));

  const start = () => {
    setTeams(t => t.map(x => ({ ...x, score: 0 })));
    const free = cells.filter(([c, r]) => !game.cats[c].qs[r].kind).map(([c, r]) => key(c, r));
    setSecret(new Set(rules.double ? shuffle(free).slice(0, rules.randomDoubles) : []));
    setUsed(new Set()); setSaved(''); autoSaved.current = false; setFirstBoard(true); setPhase('board');
  };
  const setScore = (i: number, score: number, d: number) => {
    setTeams(t => t.map((x, j) => (j === i ? { ...x, score } : x)));
    if (d) setFlash(f => ({ ...f, [i]: { d, k: (f[i]?.k || 0) + 1 } }));
  };
  const score = (i: number, d: number) => {
    if (!open) return;
    const prev = teams[i].score;
    setScore(i, applyScore(prev, d, rules), d);
    setOpen(o => o && { ...o, scored: { ...o.scored, [i]: { prev, d } } });
  };
  const undo = (i: number) => {
    const s = open?.scored[i];
    if (!s) return;
    setScore(i, s.prev, 0);
    setOpen(o => { if (!o) return o; const sc = { ...o.scored }; delete sc[i]; return { ...o, scored: sc }; });
  };
  const saveRun = async () => {
    try { await addRun(ctx, { id: crypto.randomUUID(), title: game.title, at: new Date().toISOString(), teams, rules }); setSaved('ok'); }
    catch (e) { setSaved((e as Error).message || 'Қате'); }
  };
  useEffect(() => { if (done && !autoSaved.current) { autoSaved.current = true; saveRun(); } }, [done]);

  const pick = (c: number, r: number, el: HTMLElement) => {
    const q = game.cats[c].qs[r];
    const double = rules.double && (q.kind === 'double' || secret.has(key(c, r)));
    const risk = rules.risk && q.kind === 'risk';
    const w = wrap.current?.getBoundingClientRect(), b = el.getBoundingClientRect();
    const ox = w ? `${b.left + b.width / 2 - w.left}px` : '50%', oy = w ? `${b.top + b.height / 2 - w.top}px` : '50%';
    const lead = teams.reduce((bi, t, i) => (t.score > teams[bi].score ? i : bi), 0);
    setClipDone(false);
    setOpen({ c, r, double, risk, step: double || risk ? 'splash' : 'q', ox, oy, team: lead, wager: 0, opts: false, picked: null, answer: false, scored: {} });
    setFirstBoard(false);
  };
  const go = (step: Step) => setOpen(o => o && { ...o, step });
  const close = (markUsed: boolean) => {
    if (markUsed && open) setUsed(u => new Set(u).add(key(open.c, open.r)));
    setOpen(null);
  };
  useEffect(() => { // the splash moves on by itself
    if (open?.step !== 'splash') return;
    const t = setTimeout(() => go(open.risk ? 'wager' : 'q'), 2200);
    return () => clearTimeout(t);
  }, [open?.step]);

  const q = open && game.cats[open.c].qs[open.r];
  const pts = open ? points(open.r) : 0;
  const options = useMemo(() => (q?.opts?.length ? shuffle([q.a, ...q.opts]) : []), [open?.c, open?.r]);
  const canOpts = !!(open && q && optsOn && !open.risk && options.length > 1);
  const vals = open ? cellValues(pts, rules, { double: open.double, options: open.opts }) : { plus: 0, minus: 0 };
  const big = fs ? 'text-5xl' : 'text-2xl sm:text-4xl';
  const chips = ([
    rules.penaltyPct > 0 && [CircleMinus, `Қате жауапқа айыппұл: −${rules.penaltyPct}%`],
    optsOn && [ListChecks, `Тест нұсқалары: дұрыс +${rules.optionsPct}%, қате −${rules.optionsPenaltyPct}%`],
    rules.double && [Gem, 'DOUBLE ×2'],
    rules.risk && [Dices, 'RISK: бәрі немесе ештеңе'],
    rules.timerSec > 0 && [TimerIcon, `Жауап уақыты: ${rules.timerSec} секунд`],
    rules.discipline && [Megaphone, 'Тәртіп айыппұлы'],
    rules.allowNegative && [TrendingDown, 'Ұпай минусқа түсе алады'],
  ].filter(Boolean) as [typeof Gem, string][]);

  const mediaBtn = media.total > 0 && (
    <SBtn kind={media.missing ? 'bad' : ''} aria-haspopup="dialog" onClick={() => setMediaOpen(true)}
      aria-label={`Мультимедиа: ${media.ready} / ${media.total} дайын`}>
      <Music size={16} aria-hidden="true" />Медиа {media.ready}/{media.total}
    </SBtn>
  );

  const teamBar = (
    <div aria-live="polite" className="flex flex-wrap items-start gap-2">
      {teams.map((t, i) => (
        <div key={i} className={`jp-team ${phase === 'board' && t.score === best && best > 0 ? 'jp-team-lead' : ''}`}>
          <div className="flex items-center gap-2">
            <input className="jp-input" aria-label={`${i + 1}-команда атауы`} value={t.name} onChange={e => setTeams(ts => ts.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
            <span className={`jp-score ${t.score < 0 ? 'jp-score-neg' : ''}`} aria-label={`${t.name}: ${t.score} ұпай`}>{t.score}</span>
            {rules.discipline && <button type="button" aria-label={`${t.name}: тәртіп айыппұлы`} aria-expanded={fineFor === i} title="Тәртіп айыппұлы"
              onClick={() => { setFineFor(f => (f === i ? null : i)); setFine(rules.fineStep); }}
              className="grid place-items-center min-h-[44px] min-w-[36px] cursor-pointer rounded-md text-[#ffb4b4] hover:text-white hover:bg-[#ffffff1a]"><Megaphone size={18} aria-hidden="true" /></button>}
            {teams.length > 1 && !open && <button type="button" aria-label={`${t.name}: командасын өшіру`} onClick={() => setTeams(ts => ts.filter((_, j) => j !== i))}
              className="grid place-items-center min-h-[44px] min-w-[32px] cursor-pointer rounded-md text-[#c9d4ff] hover:text-white"><X size={16} aria-hidden="true" /></button>}
          </div>
          {t.members.length > 0 && <div className="mt-1 max-w-[16rem] text-xs text-[#c9d4ff] break-words">{t.members.join(', ')}</div>}
          {fineFor === i && (
            <div className="mt-2 space-y-2 border-t border-[#ffffff2e] pt-2">
              <div className="text-sm font-bold text-[#ffb4b4]">Тыныштық сақтамады: айыппұл</div>
              <div className="flex flex-wrap items-center gap-1.5">
                {[1, 2, 4].map(k => <SBtn key={k} kind={fine === rules.fineStep * k ? 'gold' : ''} onClick={() => setFine(rules.fineStep * k)}>−{rules.fineStep * k}</SBtn>)}
                <input type="number" min={1} max={5000} className="jp-input !w-24" aria-label="Айыппұл, ұпай" value={fine}
                  onChange={e => setFine(Math.min(5000, Math.max(0, Math.round(+e.target.value) || 0)))} />
              </div>
              <div className="flex gap-1.5">
                <SBtn kind="bad" disabled={fine <= 0} onClick={() => { setScore(i, applyScore(t.score, -fine, rules), -fine); setFineFor(null); }}>−{fine} алып тастау</SBtn>
                <SBtn onClick={() => setFineFor(null)}>Болдырмау</SBtn>
              </div>
            </div>
          )}
          {flash[i] && <span key={flash[i].k} aria-hidden="true" className="jp-float" style={{ color: flash[i].d > 0 ? '#86efac' : '#fca5a5' }}>{flash[i].d > 0 ? '+' : '−'}{Math.abs(flash[i].d)}</span>}
        </div>
      ))}
      {teams.length < MAX_TEAMS && !open && <SBtn onClick={() => setTeams(t => [...t, newTeam(t.length + 1)])}>+ Команда</SBtn>}
    </div>
  );

  const scoreRows = open && (
    <ul className="space-y-2">
      {teams.map((t, i) => {
        if (open.risk && i !== open.team) return null;
        const plus = open.risk ? open.wager : vals.plus, minus = open.risk ? open.wager : vals.minus;
        const s = open.scored[i];
        return (
          <li key={i} className="flex flex-wrap items-center gap-2">
            <span className="font-bold min-w-[8rem] break-words">{t.name}</span>
            {s ? <>
              <span className="jp-chip"><Check size={14} aria-hidden="true" />{s.d >= 0 ? '+' : '−'}{Math.abs(s.d)}</span>
              <SBtn onClick={() => undo(i)} aria-label={`${t.name}: ұпайды қайтару`}>Қайтару</SBtn>
            </> : <>
              <SBtn kind="ok" aria-label={`${t.name}: дұрыс, +${plus}`} onClick={() => score(i, plus)}>Дұрыс +{plus}</SBtn>
              <SBtn kind="bad" aria-label={`${t.name}: қате, −${minus}`} onClick={() => score(i, -minus)}>Қате −{minus}</SBtn>
            </>}
          </li>
        );
      })}
    </ul>
  );

  let body: React.ReactNode;
  if (phase === 'intro') {
    body = (
      <div className="space-y-6">
        <div className="flex flex-col items-center text-center gap-5 py-4">
          <JeopardyLogo />
          <h2 className="text-2xl sm:text-3xl font-extrabold break-words">{game.title}</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {game.cats.map((c, i) => <span key={i} className="jp-chip">{c.name}</span>)}
          </div>
          <p className="text-[#c9d4ff]">{game.cats.length} тақырып · {total} сұрақ · {teams.length} команда</p>
        </div>
        <section aria-labelledby="jp-rules-h" className="rounded-xl bg-bg text-text p-4 shadow-pop">
          <h3 id="jp-rules-h" className="flex items-center gap-2 text-lg font-bold mb-3"><ListChecks size={20} aria-hidden="true" />Ойын ережелері</h3>
          <RulesTab setup={setup} update={update} wide missingOpts={missingOpts} />
        </section>
        <div className="flex flex-col items-center gap-2 text-center">
            <SBtn kind="gold" big onClick={start} disabled={total === 0}><PlayIcon size={20} aria-hidden="true" />Ойынды бастау</SBtn>
            {mediaBtn}
            <p className="text-sm text-[#c9d4ff]">Командалар мен қатысушылар: «Параметрлер» › «Қатысушылар».</p>
        </div>
      </div>
    );
  } else if (open && q) {
    const style = { '--ox': open.ox, '--oy': open.oy } as React.CSSProperties;
    if (open.step === 'splash') {
      body = (
        <div className="jp-splash" style={{ ...style, '--ray': open.risk ? '#ff3d6e33' : '#ffd54a33' } as React.CSSProperties}>
          <div className="flex flex-col items-center gap-3 text-center p-4">
            <h3 ref={head} tabIndex={-1} className="jp-splash-word" style={{ color: open.risk ? '#ff6b8b' : '#ffd54a' }}>{open.risk ? 'RISK' : 'DOUBLE'}</h3>
            <p className="jp-splash-sub">{open.risk ? 'Бәрі немесе ештеңе: команда өз ұпайын тігеді' : 'Дұрыс жауапқа екі есе ұпай!'}</p>
            <SBtn kind="gold" onClick={() => go(open.risk ? 'wager' : 'q')}>Жалғастыру</SBtn>
          </div>
        </div>
      );
    } else if (open.step === 'wager') {
      const max = maxWager(teams[open.team]?.score ?? 0, pts);
      body = (
        <div className="jp-q space-y-5 text-center" style={style}>
          <h3 ref={head} tabIndex={-1} className="text-3xl font-black" style={{ color: '#ff6b8b' }}>RISK · {game.cats[open.c].name}</h3>
          <fieldset className="space-y-2">
            <legend className="mx-auto font-semibold mb-2">Қай команда тігеді?</legend>
            <div className="flex flex-wrap justify-center gap-2">
              {teams.map((t, i) => <SBtn key={i} kind={open.team === i ? 'gold' : ''} aria-pressed={open.team === i}
                onClick={() => setOpen(o => o && { ...o, team: i, wager: Math.min(o.wager, maxWager(t.score, pts)) })}>{t.name} · {t.score}</SBtn>)}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-end justify-center gap-3">
            <label className="flex flex-col items-start gap-1 font-semibold">Ставка (0–{max})
              <input type="number" min={0} max={max} step={50} className="jp-input !w-40 text-2xl" value={open.wager}
                onChange={e => setOpen(o => o && { ...o, wager: Math.min(max, Math.max(0, Math.round(+e.target.value) || 0)) })} />
            </label>
            <SBtn onClick={() => setOpen(o => o && { ...o, wager: max })}>Бәрін тігу ({max})</SBtn>
          </div>
          <SBtn kind="gold" big disabled={open.wager <= 0} onClick={() => go('q')}>Сұрақты ашу</SBtn>
        </div>
      );
    } else {
      const ok = q.a;
      body = (
        <div className="jp-q space-y-5" style={style}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 ref={head} tabIndex={-1} className="font-bold text-[#c9d4ff] uppercase tracking-wide">
              {game.cats[open.c].name} · {pts}
              {open.double && <span className="jp-chip ml-2 !text-[#1a1240] !bg-[#ffd54a]">DOUBLE ×2</span>}
              {open.risk && <span className="jp-chip ml-2 !bg-[#ff6b8b]">RISK · {teams[open.team]?.name}: {open.wager}</span>}
            </h3>
            {rules.timerSec > 0 && !open.answer && <Timer key={`${open.c}-${open.r}`} sec={rules.timerSec} wait={!!q.media && q.media.t !== 'image' && !clipDone} />}
          </div>
          {q.media && <MediaView key={`${open.c}-${open.r}`} m={q.media} big={fs} onDone={() => setClipDone(true)} />}
          <p className={`jp-q-text ${big}`}>{q.q}</p>
          {open.opts && (
            <ul className="grid gap-2 sm:grid-cols-2" aria-label="Жауап нұсқалары">
              {options.map((o, i) => {
                const st = open.picked === null ? '' : o === ok ? 'ok' : i === open.picked ? 'bad' : 'dim';
                return <li key={i}><button type="button" className={`jp-opt w-full ${fs ? 'text-2xl' : 'text-lg'}`} data-s={st} disabled={open.picked !== null}
                  onClick={() => setOpen(x => x && { ...x, picked: i, answer: true })}>{String.fromCharCode(65 + i)}. {o}</button></li>;
              })}
            </ul>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            {canOpts && !open.opts && !open.answer && <SBtn onClick={() => setOpen(x => x && { ...x, opts: true })}>
              <ListChecks size={18} aria-hidden="true" />Нұсқаларды көрсету (+{cellValues(pts, rules, { double: open.double, options: true }).plus} / −{cellValues(pts, rules, { options: true }).minus})</SBtn>}
            {!open.answer && <SBtn kind="gold" onClick={() => setOpen(x => x && { ...x, answer: true })}>Жауапты көрсету</SBtn>}
          </div>
          {open.answer && <>
            <p className={`jp-answer text-center ${fs ? 'text-4xl' : 'text-2xl'}`}>{ok}</p>
            {scoreRows}
          </>}
          <div className="flex flex-wrap gap-2 pt-2">
            <SBtn kind="gold" onClick={() => close(true)}>Дайын, тақтаға</SBtn>
            <SBtn onClick={() => close(false)}><ArrowLeft size={16} aria-hidden="true" />Ашпай қайту</SBtn>
          </div>
        </div>
      );
    }
  } else if (done) {
    const ranked = teams.map((t, i) => ({ ...t, i })).sort((a, b) => b.score - a.score);
    body = (
      <div className="relative flex flex-col items-center gap-5 py-8 text-center">
        <Confetti />
        <JeopardyLogo size="sm" />
        <p role="status" className="text-3xl sm:text-5xl font-black" style={{ color: '#ffd54a' }}>
          Жеңімпаз: {teams.filter(t => t.score === best).map(t => t.name).join(', ')}
        </p>
        <ol className="w-full max-w-md space-y-2">
          {ranked.map((t, n) => (
            <li key={t.i} className={`jp-team flex items-center justify-between ${t.score === best ? 'jp-team-lead' : ''}`}>
              <span className="font-bold">{n + 1}. {t.name}</span><span className="jp-score">{t.score}</span>
            </li>
          ))}
        </ol>
        {saved === 'ok' ? <p className="font-semibold text-[#86efac]">Нәтиже тарихқа сақталды.</p> : saved && <p role="alert" className="text-[#fca5a5]">{saved}</p>}
        <div className="flex flex-wrap gap-2 justify-center">
          <SBtn kind="gold" onClick={() => setPhase('intro')}>Қайта ойнау</SBtn>
          {!fs && <SBtn onClick={onExit}><ArrowLeft size={16} aria-hidden="true" />Ойыннан шығу</SBtn>}
        </div>
      </div>
    );
  } else {
    body = (
      <div className="jp-board-in space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <ul aria-label="Ойын ережелері" className="flex flex-wrap gap-1.5">
            {chips.map(([Icon, label]) => <li key={label} title={label} aria-label={label} className="jp-chip !p-0 grid place-items-center h-9 w-9"><Icon size={18} aria-hidden="true" /></li>)}
          </ul>
          {rules.note && <span className="jp-chip">{rules.note}</span>}
          <span className="flex-1" />
          {saved === 'ok' ? <span role="status" className="text-sm font-semibold text-[#86efac]">Нәтиже сақталды.</span>
            : <SBtn onClick={saveRun}><Save size={16} aria-hidden="true" />Нәтижені сақтау</SBtn>}
          {saved && saved !== 'ok' && <span role="alert" className="text-sm text-[#fca5a5]">{saved}</span>}
          {mediaBtn}
        </div>
        <div className="overflow-x-auto pb-1">
          <div className="grid gap-2 min-w-[36rem]" style={{ gridTemplateColumns: `repeat(${game.cats.length}, minmax(0, 1fr))` }}>
            {game.cats.map((c, ci) => (
              <section key={ci} aria-label={c.name} className="space-y-2">
                <h3 className={`jp-cat ${fs ? 'text-xl' : 'text-sm sm:text-base'}`}>{c.name}</h3>
                {c.qs.map((x, ri) => {
                  const off = used.has(key(ci, ri)) || !playable(ci, ri);
                  const Icon = x.media && !off ? MEDIA_ICON[x.media.t] : null;
                  return (
                    <button key={ri} type="button" disabled={off} aria-label={`${c.name}, ${points(ri)}${used.has(key(ci, ri)) ? ', өтті' : ''}`}
                      onClick={e => pick(ci, ri, e.currentTarget)} style={{ '--d': `${(ri * game.cats.length + ci) * 40}ms` } as React.CSSProperties}
                      className={`jp-cell relative ${firstBoard ? 'jp-cell-in' : ''} ${fs ? 'min-h-[12vh] text-6xl' : 'min-h-[68px] text-3xl'}`}>
                      {points(ri)}
                      {Icon && <Icon size={16} aria-hidden="true" className="absolute top-1.5 right-1.5 opacity-70" />}
                    </button>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={root} className="jp-stage space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 min-w-0">
          {phase === 'board' && <JeopardyLogo size="sm" />}
          {phase === 'board' && <h2 className="text-lg font-bold break-words text-[#c9d4ff]">{game.title}</h2>}
        </div>
        <div className="flex flex-wrap gap-2">
          <SBtn aria-expanded={panel} onClick={() => setPanel(p => !p)}><SlidersHorizontal size={16} aria-hidden="true" />Параметрлер</SBtn>
          {document.fullscreenEnabled && <SBtn onClick={toggleFs}>{fs ? <><Minimize size={16} aria-hidden="true" />Толық экраннан шығу</> : <><Maximize size={16} aria-hidden="true" />Толық экран</>}</SBtn>}
          {!fs && <SBtn onClick={onExit}><ArrowLeft size={16} aria-hidden="true" />Ойыннан шығу</SBtn>}
        </div>
      </div>
      {phase === 'board' && teamBar}
      <div ref={wrap}>{body}</div>
      {panel && <JeopardyPanel ctx={ctx} setup={setup} update={update} onClose={() => setPanel(false)} />}
      {mediaOpen && <MediaPanel game={game} st={media.st} schoolId={schoolId} onSet={setMedia} onClose={() => setMediaOpen(false)} />}
    </div>
  );
}

/** The two links of a game: play (opens the board) and edit (opens the editor on a copy). Anyone who gets the edit link can change their own copy, students too. */
function ShareLinks({ game, note }: { game: Game; note?: string }) {
  const [links, setLinks] = useState<{ play: string; edit: string } | null>(null);
  const [copied, setCopied] = useState<'' | 'play' | 'edit' | 'fail'>('');
  const [err, setErr] = useState('');
  useEffect(() => {
    encodeGame(game).then(packed => {
      const base = `${location.origin}${location.pathname}#`;
      setLinks({ play: `${base}jeopardy/${packed}`, edit: `${base}jeopardy-edit/${packed}` });
    }, () => setErr('Сілтеме жасау мүмкін болмады'));
  }, [game]);
  if (err) return <p role="alert" className="text-sm text-danger">{err}</p>;
  if (!links) return null;
  const copy = async (k: 'play' | 'edit') => setCopied(await navigator.clipboard.writeText(links[k]).then(() => k, () => 'fail' as const));
  return (
    <div className="rounded-md bg-accent-soft p-3 space-y-3">
      {([['play', 'Орындауға арналған сілтеме', 'ашқан адам ойынды ойнайды'], ['edit', 'Өңдеуге арналған сілтеме', 'ашқан адам (оқушы да) ойынды өз көшірмесінде өзгерте алады']] as const).map(([k, title, hint]) => (
        <div key={k} className="space-y-1">
          <label htmlFor={`share-${k}`} className="block text-sm font-semibold text-on-accent-soft">{title} <span className="font-normal">— {hint}</span></label>
          <div className="flex gap-2">
            <input id={`share-${k}`} readOnly className={inputCls} value={links[k]} onFocus={e => e.currentTarget.select()} />
            <Button variant="secondary" aria-label={`${title}: көшіру`} onClick={() => copy(k)}>Көшіру</Button>
          </div>
        </div>
      ))}
      <p role="status" className="text-sm font-semibold text-on-accent-soft">{copied === 'play' ? 'Орындауға арналған сілтеме көшірілді.' : copied === 'edit' ? 'Өңдеуге арналған сілтеме көшірілді.' : copied === 'fail' ? 'Көшіру мүмкін болмады, сілтемені өзіңіз көшіріңіз.' : ''}</p>
      <p className="text-sm text-on-accent-soft">{note ?? 'Екі сілтемеде де сұрақтар мен жауаптар бар, оны тек білетін адамға жіберіңіз. Сілтеме ойынның сол кездегі көшірмесі: кейін өзгертсеңіз, жаңа сілтеме жасаңыз. Өңдеу сілтемесін алған адам өз көшірмесін өзгертеді, сіздің ойыныңыз өзгермейді.'}</p>
    </div>
  );
}

export function Jeopardy({ me }: { me: Me }) {
  const { data, error, loading, reload } = useLoad(() => listGames(me), [me.id]);
  const [mode, setMode] = useState<{ kind: 'list' } | { kind: 'edit' | 'play'; game: Game }>({ kind: 'list' });
  const ctx: Ctx = { me, staff: true };
  const state = useSetup(me);
  const [panel, setPanel] = useState(false);
  const [delId, setDelId] = useState('');
  const [err, setErr] = useState('');
  const [shared, setShared] = useState('');
  const games = data?.games || [];
  const stuck = data && !data.local ? read(localKey(me)).length : 0; // games made in this browser before the table existed

  const run = async (fn: () => Promise<void>) => {
    try { await fn(); setErr(''); reload(); return true; } catch (e) { setErr((e as Error).message || 'Қате'); return false; }
  };
  const save = async (g: Game, play: boolean) => { if (await run(() => saveGame(me, g))) setMode(play ? { kind: 'play', game: g } : { kind: 'list' }); };
  const moveUp = () => run(async () => { for (const g of read(localKey(me))) await saveGame(me, g); write(localKey(me), []); });
  if (mode.kind === 'edit') return <><Editor initial={mode.game} onSave={save} onCancel={() => setMode({ kind: 'list' })} schoolId={DEMO ? undefined : me.school_id} />{err && <p role="alert" className="mt-2 text-sm text-danger">{err}</p>}</>;
  if (mode.kind === 'play') return <Play game={mode.game} ctx={ctx} state={state} onExit={() => { setMode({ kind: 'list' }); reload(); }}
    onSaveGame={g => saveGame(me, g)} schoolId={DEMO ? undefined : me.school_id} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Jeopardy</h2>
        <div className="flex gap-2">
          <PanelButton open={panel} onClick={() => setPanel(p => !p)} />
          <Button onClick={() => setMode({ kind: 'edit', game: newGame() })}>+ Жаңа ойын</Button>
        </div>
      </div>
      {data?.local && !DEMO && <p role="status" className="rounded-md bg-warning-soft text-warning p-3 text-sm">Ойындар серверге әлі қосылмаған, сондықтан тек осы браузерде сақталады (006_jeopardy.sql жүргізілмеген).</p>}
      {stuck > 0 && (
        <div className="rounded-md bg-accent-soft text-on-accent-soft p-3 flex flex-wrap items-center gap-3">
          <span className="flex-1 min-w-[12rem] text-sm font-semibold">Осы браузерде {stuck} ойын бар, ол басқа құрылғыда көрінбейді.</span>
          <Button onClick={moveUp}>Аккаунтқа көшіру</Button>
        </div>
      )}
      {err && <p role="alert" className="text-sm text-danger">{err}</p>}
      {loading && !data && <Skeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && games.length === 0 && <EmptyState icon={<Target size={32} />} text="Әзірге ойын жоқ. «+ Жаңа ойын» басып тақырыптар мен сұрақтар жазыңыз." />}
      {games.map(g => (
        <React.Fragment key={g.id}>
        <Card className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[10rem]">
            <div className="font-semibold break-words">{g.title || 'Атаусыз'}</div>
            <div className="text-sm text-text-muted">{g.cats.length} тақырып · {filled(g)} сұрақ</div>
          </div>
          <Button variant="success" disabled={filled(g) === 0} onClick={() => setMode({ kind: 'play', game: g })}><PlayIcon size={16} aria-hidden="true" />Ойнау</Button>
          <Button variant="secondary" onClick={() => setMode({ kind: 'edit', game: g })}>Өңдеу</Button>
          <Button variant="secondary" aria-label={`${g.title || 'Атаусыз'}: бөлісу сілтемесі`} onClick={() => setShared(g.id)}><Link2 size={16} aria-hidden="true" />Сілтеме</Button>
          {delId === g.id
            ? <><Button variant="danger" onClick={() => { run(() => removeGame(me, g.id)); setDelId(''); }}>Иә, жою</Button><Button variant="ghost" onClick={() => setDelId('')}>Жоқ</Button></>
            : <Button variant="ghost" aria-label={`${g.title || 'Атаусыз'} ойынын жою`} onClick={() => setDelId(g.id)}>Жою</Button>}
        </Card>
        {shared === g.id && <ShareLinks game={g} />}
        </React.Fragment>
      ))}
      {panel && <JeopardyPanel ctx={ctx} setup={state[0]} update={state[1]} onClose={() => setPanel(false)} />}
    </div>
  );
}

/** Opens a game from a share link: play it right away, and teachers can keep a copy. */
export function SharedGame({ payload, me, canSave }: { payload: string; me: Me; canSave: boolean }) {
  const [state, setState] = useState<{ game?: Game; bad?: boolean }>({});
  const setup = useSetup(me);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => { decodeGame(payload).then(game => setState({ game }), () => setState({ bad: true })); }, [payload]);
  const keep = () => state.game && saveGame(me, state.game).then(() => setSaved(true), e => setErr(e.message || 'Қате'));
  return (
    <main className="max-w-5xl mx-auto p-4 space-y-4">
      {state.bad && <EmptyState icon={<Unlink size={32} />} text="Сілтеме бүлінген немесе толық емес. Жібергеннен жаңасын сұраңыз." action={<a className="text-accent underline" href="#">Басты бетке</a>} />}
      {state.game && (
        <>
          {canSave && (saved
            ? <p role="status" className="text-sm font-semibold text-success">Ойын «Тапсырмалар › Jeopardy» тізіміне сақталды.</p>
            : <Button variant="secondary" onClick={keep}>Менің ойындарыма сақтау</Button>)}
          {err && <p role="alert" className="text-sm text-danger">{err}</p>}
          <Play game={state.game} ctx={{ me, staff: canSave }} state={setup} onExit={() => { window.location.hash = canSave ? 'tasks/jeopardy' : ''; }}
            onSaveGame={canSave && saved ? g => saveGame(me, g) : undefined} schoolId={canSave && !DEMO ? me.school_id : undefined} />
        </>
      )}
    </main>
  );
}

/**
 * Opens a game from an edit link: whoever opens it (teacher or student) edits their own copy, the sender's game never changes.
 * A teacher keeps the copy in their list; a student has no list, so the edited game comes back as new links to send on.
 */
export function SharedEdit({ payload, me, canSave }: { payload: string; me: Me; canSave: boolean }) {
  const [state, setState] = useState<{ game?: Game; bad?: boolean }>({});
  const [sent, setSent] = useState<Game | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => { decodeGame(payload).then(game => setState({ game }), () => setState({ bad: true })); }, [payload]);
  const save = async (g: Game, play: boolean) => {
    try {
      if (canSave) await saveGame(me, g);
      if (play) window.location.hash = 'jeopardy/' + await encodeGame(g);
      else if (canSave) window.location.hash = 'tasks/jeopardy';
      else setSent(g);
    } catch (e) { setErr((e as Error).message || 'Қате'); }
  };
  return (
    <main className="max-w-5xl mx-auto p-4 space-y-4">
      {state.bad && <EmptyState icon={<Unlink size={32} />} text="Сілтеме бүлінген немесе толық емес. Жібергеннен жаңасын сұраңыз." action={<a className="text-accent underline" href="#">Басты бетке</a>} />}
      {state.game && sent && (
        <>
          <p role="status" className="rounded-md bg-accent-soft text-on-accent-soft p-3 text-sm font-semibold">Өзгерген ойын дайын. Ол ешқайда сақталған жоқ: төмендегі жаңа сілтемені (өңдеуге немесе орындауға) жіберуші адамға жіберіңіз.</p>
          <ShareLinks game={sent} note="Беттен шықсаңыз өзгерістер жоғалады, сондықтан алдымен сілтемені көшіріп алыңыз." />
          <Button variant="secondary" onClick={() => { setState({ game: sent }); setSent(null); }}>Қайта өңдеу</Button>
        </>
      )}
      {state.game && !sent && (
        <>
          <p role="status" className="rounded-md bg-accent-soft text-on-accent-soft p-3 text-sm font-semibold">
            {canSave ? 'Бұл — алынған ойынның көшірмесі. «Сақтау» басқанда ол «Тапсырмалар › Jeopardy» тізіміне түседі, жіберушінің ойыны өзгермейді.'
              : 'Бұл — алынған ойынның көшірмесі, жіберушінің ойыны өзгермейді. Аяқтаған соң «Сілтеме жасау» басып, жаңа сілтемені жіберушіге қайтарыңыз.'}
          </p>
          <Editor key={state.game.id} initial={state.game} onSave={save} onCancel={() => { window.location.hash = canSave ? 'tasks/jeopardy' : ''; }}
            schoolId={canSave && !DEMO ? me.school_id : undefined} saveLabel={canSave ? 'Сақтау' : 'Сілтеме жасау'} playLabel={canSave ? 'Сақтап ойнау' : 'Ойнап көру'} />
          {err && <p role="alert" className="text-sm text-danger">{err}</p>}
        </>
      )}
    </main>
  );
}
