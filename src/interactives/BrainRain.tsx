import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CloudRain, ExternalLink, ImagePlus, Maximize, Minimize, Pause, Play as PlayIcon, RotateCcw, Trash2, Trophy } from 'lucide-react';
import { DEMO } from '../config';
import { Button, Card, EmptyState, ErrorBox, Field, Skeleton, inputCls, useLoad } from '../ui';
import { shrink, uploadSlideImage } from '../lessons/media';
import {
  CELL, MAX_TEAMS, addResult, fmt, league, listGames, newGame, newLive, problem, rankOf, readLive, readResults, removeGame, removeResult,
  sampleGame, saveGame, steps, table, writeLive, closest,
} from './brainRainData';
import type { Game, Live, Q, Round } from './brainRainData';

interface Me { id: string; school_id: string }
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const LETTERS = ['A', 'B', 'C', 'D'];
const nQs = (g: Game) => g.rounds.reduce((n, r) => n + r.qs.length, 0);

async function pickImage(file: File, me: Me): Promise<string> {
  if (!DEMO) return uploadSlideImage(file, me.school_id);
  const blob = await shrink(file); // ?demo has no storage: keep the picture inside the game
  return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(new Error('Суретті оқу мүмкін болмады')); r.readAsDataURL(blob); });
}

function ImageField({ label, value, onChange, me }: { label: string; value: string; onChange: (v: string) => void; me: Me }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const pick = async (f?: File) => {
    if (!f) return;
    setBusy(true); setErr('');
    try { onChange(await pickImage(f, me)); } catch (e) { setErr((e as Error).message || 'Қате'); }
    setBusy(false);
    if (input.current) input.current.value = '';
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {value && <img src={value} alt="" className="h-16 w-auto max-w-[8rem] rounded border border-border object-contain" />}
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={e => pick(e.target.files?.[0])} />
      <Button variant="secondary" loading={busy} onClick={() => input.current?.click()}><ImagePlus size={16} aria-hidden="true" />{value ? `${label}: ауыстыру` : label}</Button>
      {value && <Button variant="ghost" aria-label={`${label}: өшіру`} onClick={() => onChange('')}><Trash2 size={16} aria-hidden="true" /></Button>}
      {err && <span role="alert" className="text-sm text-danger">{err}</span>}
    </div>
  );
}

function QEditor({ r, ri, x, qi, set, me }: { r: Round; ri: number; x: Q; qi: number; set: (fn: (q: Q) => void) => void; me: Me }) {
  const tag = `${ri + 1}-раунд, ${qi + 1}-сұрақ`;
  return (
    <div className="space-y-2 rounded-lg border border-border p-3">
      <p className="text-sm font-semibold text-text-secondary">{qi + 1}-сұрақ{x.num !== undefined ? ' · ең жақын сан' : x.opts ? ' · тест' : ''}</p>
      <textarea className={inputCls + ' py-2'} rows={2} aria-label={`${tag}: сұрақ`} placeholder="Сұрақ" value={x.q} onChange={e => set(q => { q.q = e.target.value; })} />
      <div className="flex flex-wrap gap-2">
        <ImageField label="Сұрақ суреті" value={x.img} onChange={v => set(q => { q.img = v; })} me={me} />
        <input className={inputCls + ' !w-auto flex-1 min-w-[12rem]'} aria-label={`${tag}: медиа сілтемесі`} placeholder="Медиа сілтемесі (видео, ән), міндетті емес" value={x.link} onChange={e => set(q => { q.link = e.target.value.trim(); })} />
      </div>
      {x.opts ? (
        <fieldset className="grid gap-2 sm:grid-cols-2">
          <legend className="sr-only">{tag}: нұсқалар, дұрысын белгілеңіз</legend>
          {x.opts.map((o, oi) => (
            <label key={oi} className="flex items-center gap-2">
              <input type="radio" name={`ok-${ri}-${qi}`} checked={x.ok === oi} onChange={() => set(q => { q.ok = oi; })} aria-label={`${LETTERS[oi]} дұрыс`} className="size-5" />
              <span className="font-bold w-4">{LETTERS[oi]}</span>
              <input className={inputCls} aria-label={`${tag}: ${LETTERS[oi]} нұсқасы`} value={o} onChange={e => set(q => { q.opts![oi] = e.target.value; })} />
            </label>
          ))}
        </fieldset>
      ) : x.num !== undefined ? (
        <div className="grid gap-2 sm:grid-cols-[12rem_1fr]">
          <input type="number" step="any" className={inputCls} aria-label={`${tag}: дұрыс сан`} placeholder="Дұрыс сан" value={x.num ?? ''} onChange={e => set(q => { q.num = e.target.value === '' ? null : Number(e.target.value); })} />
          <input className={inputCls} aria-label={`${tag}: түсіндірме`} placeholder="Түсіндірме, міндетті емес" value={x.a} onChange={e => set(q => { q.a = e.target.value; })} />
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <input className={inputCls + ' !w-auto flex-1 min-w-[12rem]'} aria-label={`${tag}: жауап`} placeholder="Жауап" value={x.a} onChange={e => set(q => { q.a = e.target.value; })} />
          <ImageField label="Жауап суреті" value={x.aImg} onChange={v => set(q => { q.aImg = v; })} me={me} />
        </div>
      )}
      {r.kind === 'trio' && <p className="text-xs text-text-muted">Командалар бланкке 3 жауапқа дейін жазады, ұпайын кейін кестеде белгілейсіз.</p>}
    </div>
  );
}

function Editor({ initial, me, onSave, onCancel }: { initial: Game; me: Me; onSave: (g: Game, play: boolean) => void; onCancel: () => void }) {
  const [g, setG] = useState(initial);
  const [shown, setShown] = useState(false);
  const set = (fn: (g: Game) => void) => setG(p => { const n = structuredClone(p); fn(n); return n; });
  const msg = problem(g);
  const submit = (play: boolean) => { if (msg) setShown(true); else onSave({ ...g, title: g.title.trim() }, play); };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Brain Rain құрастыру</h2>
      <Field label="Ойын атауы">{id => <input id={id} className={inputCls} value={g.title} onChange={e => set(x => { x.title = e.target.value; })} placeholder="Мысалы: Brain Rain 3" />}</Field>
      {g.rounds.map((r, ri) => (
        <details key={ri} className="rounded-xl border border-border bg-surface" open={ri === 0}>
          <summary className="flex min-h-[48px] cursor-pointer items-center gap-2 px-4 font-semibold">
            <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs text-warning">{ri + 1} раунд</span>{r.name || 'Атаусыз'}
            <span className="ml-auto text-sm font-normal text-text-muted">{r.qs.length} сұрақ · {r.sec} с</span>
          </summary>
          <div className="space-y-3 px-4 pb-4">
            <div className="grid gap-2 sm:grid-cols-[1fr_9rem]">
              <Field label="Раунд атауы">{id => <input id={id} className={inputCls} value={r.name} onChange={e => set(x => { x.rounds[ri].name = e.target.value; })} />}</Field>
              <Field label="Бір сұраққа, секунд">{id => <input id={id} type="number" min={10} max={600} className={inputCls} value={r.sec} onChange={e => set(x => { x.rounds[ri].sec = Math.min(600, Math.max(10, Number(e.target.value) || 60)); })} />}</Field>
            </div>
            <Field label="Ережелер (раунд басында көрсетіледі)">{id => <textarea id={id} rows={2} className={inputCls + ' py-2'} value={r.rules} onChange={e => set(x => { x.rounds[ri].rules = e.target.value; })} />}</Field>
            {r.qs.map((q, qi) => <QEditor key={qi} r={r} ri={ri} x={q} qi={qi} me={me} set={fn => set(x => fn(x.rounds[ri].qs[qi]))} />)}
          </div>
        </details>
      ))}
      {shown && msg && <p role="alert" className="text-sm text-danger">{msg}</p>}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => submit(false)}>Сақтау</Button>
        <Button variant="success" onClick={() => submit(true)}>Сақтап ойнау</Button>
        <Button variant="ghost" onClick={onCancel}>Болдырмау</Button>
      </div>
    </div>
  );
}

function Teams({ game, onStart, onCancel }: { game: Game; onStart: (teams: string[]) => void; onCancel: () => void }) {
  const [text, setText] = useState('1-команда\n2-команда\n3-команда');
  const names = [...new Set(text.split('\n').map(s => s.trim().slice(0, 40)).filter(Boolean))];
  const bad = names.length < 1 ? 'Кемінде бір команда жазыңыз.' : names.length > MAX_TEAMS ? `Ең көбі ${MAX_TEAMS} команда.` : '';
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold break-words">{game.title}: командалар</h2>
      <Field label={`Команда атаулары, әр жолға біреуден (${MAX_TEAMS}-ға дейін)`}>{id => <textarea id={id} rows={6} className={inputCls + ' py-2'} value={text} onChange={e => setText(e.target.value)} />}</Field>
      <p className="text-sm text-text-secondary">Рейтинг команда атауымен жиналады, сондықтан әр ойында атауды бірдей жазыңыз.</p>
      {bad && <p role="alert" className="text-sm text-danger">{bad}</p>}
      <div className="flex flex-wrap gap-2">
        <Button variant="success" disabled={!!bad} onClick={() => onStart(names)}><PlayIcon size={16} aria-hidden="true" />Ойынды бастау</Button>
        <Button variant="ghost" onClick={onCancel}>Болдырмау</Button>
      </div>
    </Card>
  );
}

function beep() {
  try {
    const a = new AudioContext(), o = a.createOscillator(), v = a.createGain();
    o.frequency.value = 880; v.gain.value = 0.2; o.connect(v).connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); o.onended = () => a.close();
  } catch { /* no sound is fine */ }
}

function Timer({ sec, big }: { sec: number; big: boolean }) {
  const [left, setLeft] = useState(sec);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setLeft(l => { if (l <= 1) { setRun(false); beep(); return 0; } return l - 1; }), 1000);
    return () => clearInterval(t);
  }, [run]);
  const mm = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span role="timer" aria-label={`Қалған уақыт ${mm}`} className={`font-mono font-bold tabular-nums ${left === 0 ? 'text-danger' : left <= 10 ? 'text-warning' : ''} ${big ? 'text-7xl' : 'text-5xl'}`}>{mm}</span>
      <div className="h-3 min-w-[8rem] flex-1 overflow-hidden rounded-full bg-surface-2" aria-hidden="true"><div className="h-full bg-accent transition-[width] duration-1000 ease-linear" style={{ width: `${(left / sec) * 100}%` }} /></div>
      <Button variant={run ? 'secondary' : 'success'} onClick={() => (left === 0 ? (setLeft(sec), setRun(true)) : setRun(r => !r))}>{run ? <><Pause size={16} aria-hidden="true" />Тоқтату</> : <><PlayIcon size={16} aria-hidden="true" />Таймер</>}</Button>
      <Button variant="ghost" aria-label="Таймерді басынан" onClick={() => { setRun(false); setLeft(sec); }}><RotateCcw size={16} aria-hidden="true" /></Button>
    </div>
  );
}

function QView({ x, big, answer }: { x: Q; big: boolean; answer: boolean }) {
  return (
    <div className="space-y-4">
      {x.q && <p className={`whitespace-pre-line break-words font-bold ${big ? 'text-5xl leading-tight' : 'text-2xl sm:text-3xl'}`}>{x.q}</p>}
      {x.img && <img src={x.img} alt="Сұрақ суреті" className={`mx-auto w-auto rounded-lg object-contain ${big ? 'max-h-[50vh]' : 'max-h-80'}`} />}
      {x.link && <a href={x.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-surface-2 px-4 font-semibold text-accent hover:underline"><ExternalLink size={16} aria-hidden="true" />Медианы ашу</a>}
      {x.opts && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {x.opts.map((o, oi) => {
            const right = answer && x.ok === oi;
            return <li key={oi} className={`flex items-center gap-3 rounded-lg border p-3 ${right ? 'border-success bg-success-soft text-success' : 'border-border'} ${big ? 'text-3xl' : 'text-xl'}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-base font-bold text-on-accent">{LETTERS[oi]}</span>{o}{right && <span className="sr-only"> (дұрыс жауап)</span>}
            </li>;
          })}
        </ul>
      )}
    </div>
  );
}

function Standings({ live }: { live: Live }) {
  const t = table(live);
  const done = (ri: number) => live.step > steps(live.game).findIndex(s => s.t === 'score' && s.r === ri);
  const rows = live.teams.map((name, ti) => ({ name, rounds: t[ti], total: t[ti].reduce((a, b) => a + b, 0) })).sort((a, b) => b.total - a.total);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] text-left">
        <caption className="sr-only">Нәтиже</caption>
        <thead><tr className="text-sm text-text-secondary"><th className="py-2 pr-2">#</th><th className="pr-2">Команда</th>{live.game.rounds.map((_, ri) => <th key={ri} className="px-2 text-center">{ROMAN[ri]}</th>)}<th className="px-2 text-center">Жалпы</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name} className="border-t border-border text-lg">
              <td className="py-2 pr-2 font-bold">{i + 1}</td>
              <td className="pr-2 font-semibold break-words">{r.name}</td>
              {r.rounds.map((v, ri) => <td key={ri} className="px-2 text-center tabular-nums">{done(ri) ? fmt(v) : '—'}</td>)}
              <td className="px-2 text-center text-xl font-bold tabular-nums">{fmt(r.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScoreTable({ live, ri, update }: { live: Live; ri: number; update: (fn: (l: Live) => void) => void }) {
  const r = live.game.rounds[ri];
  const t = table(live);
  const numQ = r.qs.findIndex(x => x.num !== undefined);
  const near = numQ >= 0 && r.qs[numQ].num != null ? closest(live.guesses.map(g => g[ri]), r.qs[numQ].num!) : [];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left">
        <caption className="sr-only">{r.name}: ұпайлар</caption>
        <thead><tr className="text-sm text-text-secondary"><th className="py-2 pr-2">Команда</th>{r.qs.map((_, qi) => <th key={qi} className="px-1 text-center">{qi + 1}</th>)}<th className="px-2 text-center">Раунд</th></tr></thead>
        <tbody>
          {live.teams.map((name, ti) => (
            <tr key={ti} className="border-t border-border">
              <th scope="row" className="py-2 pr-2 font-semibold break-words">{name}</th>
              {r.qs.map((x, qi) => {
                const label = `${name}, ${qi + 1}-сұрақ`;
                const v = live.marks[ti][ri][qi];
                if (x.num !== undefined) return (
                  <td key={qi} className="px-1 text-center">
                    <input type="number" step="any" className={inputCls + ' !w-28'} aria-label={`${label}: команданың саны`} value={live.guesses[ti][ri] ?? ''}
                      onChange={e => update(l => { l.guesses[ti][ri] = e.target.value === '' ? null : Number(e.target.value); })} />
                    <span className="block text-xs text-text-muted">+{near[ti] ?? 0}</span>
                  </td>
                );
                const opts = CELL[r.kind];
                if (opts.length === 2) return (
                  <td key={qi} className="px-1 text-center">
                    <button type="button" aria-pressed={v === 1} aria-label={`${label}: дұрыс`} onClick={() => update(l => { l.marks[ti][ri][qi] = v === 1 ? 0 : 1; })}
                      className={`size-11 cursor-pointer rounded-md border text-lg font-bold ${v === 1 ? 'border-success bg-success text-on-success' : 'border-border bg-surface text-text-muted'}`}>{v === 1 ? '✓' : '–'}</button>
                  </td>
                );
                return (
                  <td key={qi} className="px-1 text-center">
                    <select className={inputCls + ' !w-auto'} aria-label={label} value={v} onChange={e => update(l => { l.marks[ti][ri][qi] = Number(e.target.value); })}>
                      {opts.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}
                    </select>
                  </td>
                );
              })}
              <td className="px-2 text-center text-xl font-bold tabular-nums">{fmt(t[ti][ri])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Host({ me, initial, onExit }: { me: Me; initial: Live; onExit: (finished: boolean) => void }) {
  const [live, setLive] = useState(initial);
  const [shown, setShown] = useState(false);
  const [fs, setFs] = useState(false);
  const [saved, setSaved] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const all = steps(live.game);
  const s = all[Math.min(live.step, all.length - 1)];
  const update = (fn: (l: Live) => void) => setLive(p => { const n = structuredClone(p); fn(n); return n; });
  const go = (d: number) => { setShown(false); update(l => { l.step = Math.max(0, Math.min(all.length - 1, l.step + d)); }); };
  useEffect(() => { writeLive(me, live); }, [live]);
  useEffect(() => { head.current?.focus({ preventScroll: true }); }, [live.step]);
  useEffect(() => {
    if (s.t !== 'final') return; // again on every visit: scores fixed after going back are kept (same id replaces)
    const t = table(live);
    try { addResult(me, { id: live.id, title: live.game.title, at: new Date().toISOString(), teams: live.teams.map((name, ti) => ({ name, rounds: t[ti], total: t[ti].reduce((a, b) => a + b, 0) })) }); setSaved('ok'); }
    catch (e) { setSaved((e as Error).message); }
  }, [s.t]);
  useEffect(() => {
    const h = () => setFs(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', h);
    return () => { document.removeEventListener('fullscreenchange', h); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,select,textarea')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  const toggleFs = () => (fs ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(() => {});

  const r = 'r' in s ? live.game.rounds[s.r] : null;
  const roundChip = r && 'r' in s && <span className="rounded-full bg-warning-soft px-3 py-1 text-sm font-bold text-warning">{s.r + 1} раунд · {r.name}</span>;
  const best = s.t === 'final' ? (() => { const t = table(live).map(x => x.reduce((a, b) => a + b, 0)); const m = Math.max(...t); return live.teams.filter((_, i) => t[i] === m).join(', ') + ` (${fmt(m)})`; })() : '';

  return (
    <div ref={root} className={`space-y-4 ${fs ? 'overflow-auto bg-bg p-8 text-text' : ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto flex items-center gap-2 text-lg font-semibold break-words"><CloudRain size={20} aria-hidden="true" className="text-accent" />{live.game.title}</h2>
        <span className="text-sm text-text-muted">{live.step + 1} / {all.length}</span>
        {document.fullscreenEnabled && <Button variant="secondary" onClick={toggleFs}>{fs ? <><Minimize size={16} aria-hidden="true" />Толық экраннан шығу</> : <><Maximize size={16} aria-hidden="true" />Толық экран</>}</Button>}
        {!fs && <Button variant="secondary" onClick={() => onExit(s.t === 'final')}><ArrowLeft size={16} aria-hidden="true" />{s.t === 'final' ? 'Аяқтау' : 'Кейін жалғастыру'}</Button>}
      </div>

      <Card className={`space-y-5 ${fs ? 'min-h-[70vh]' : 'min-h-[22rem]'}`}>
        <div ref={head} tabIndex={-1} aria-live="polite" className="space-y-5 outline-none">
          {s.t === 'intro' && r && (
            <div className="grid place-items-center gap-4 py-8 text-center">
              {roundChip}
              <h3 className={`font-extrabold tracking-wide ${fs ? 'text-8xl' : 'text-5xl'}`}>{r.name}</h3>
              <p className={`max-w-3xl text-text-secondary ${fs ? 'text-3xl' : 'text-lg'}`}>{r.rules}</p>
              <p className="text-sm text-text-muted">{r.qs.length} сұрақ · әрқайсысына {r.sec} секунд</p>
            </div>
          )}
          {s.t === 'q' && r && (
            <>
              <div className="flex flex-wrap items-center gap-2">{roundChip}<span className="font-semibold">{s.i + 1}-сұрақ</span></div>
              <QView x={r.qs[s.i]} big={fs} answer={false} />
              <Timer key={live.step} sec={r.sec} big={fs} />
            </>
          )}
          {s.t === 'repeat' && r && (
            <>
              <div className="flex flex-wrap items-center gap-2">{roundChip}<span className="font-semibold">Сұрақтарды қайталау</span></div>
              <ol className={`list-decimal space-y-2 pl-6 ${fs ? 'text-2xl' : 'text-lg'}`}>
                {r.qs.map((x, i) => <li key={i} className="break-words">{x.q || (x.img ? 'Суретті сұрақ' : 'Медиа')}{x.opts && <span className="text-text-secondary"> — {x.opts.map((o, oi) => `${LETTERS[oi]}) ${o}`).join('; ')}</span>}</li>)}
              </ol>
              <p className="text-text-secondary">Соңғы талқылау. Содан кейін бланктерді тапсыруға 10 секунд, уақыт біткен соң бланк қабылданбайды.</p>
              <Timer key={live.step} sec={10} big={fs} />
            </>
          )}
          {s.t === 'answer' && r && (
            <>
              <div className="flex flex-wrap items-center gap-2">{roundChip}<span className="font-semibold">{s.i + 1}-сұрақтың жауабы</span></div>
              <QView x={r.qs[s.i]} big={fs} answer={shown} />
              {!shown ? <Button onClick={() => setShown(true)}>Жауапты көрсету</Button> : (r.qs[s.i].a || r.qs[s.i].aImg || r.qs[s.i].num != null) && (
                <div className={`space-y-3 rounded-lg bg-success-soft p-4 text-success ${fs ? 'text-4xl' : 'text-2xl'}`}>
                  <p className="break-words font-bold">{r.qs[s.i].num != null && !r.qs[s.i].a ? r.qs[s.i].num : r.qs[s.i].a}</p>
                  {r.qs[s.i].aImg && <img src={r.qs[s.i].aImg} alt="Жауап суреті" className={`w-auto rounded-lg object-contain ${fs ? 'max-h-[45vh]' : 'max-h-72'}`} />}
                </div>
              )}
            </>
          )}
          {s.t === 'score' && r && (
            <>
              <div className="flex flex-wrap items-center gap-2">{roundChip}<span className="font-semibold">Бланктерді тексеру</span></div>
              <p className="text-sm text-text-secondary">{r.kind === 'trio' ? 'Қай жауабы дұрыс болғанын таңдаңыз: 1-ші — 1, 2-ші — 0,75, 3-ші — 0,5.'
                : r.kind === 'gohard' ? 'Ставка (✓) қойылған жауап: дұрыс +2, қате −2. Ставкасыз: дұрыс 1, қате 0.'
                : r.kind === 'sniper' ? 'Тест сұрақтарына ✓ белгілеңіз. 5-ші сұраққа команданың санын жазыңыз: ұпай өзі есептеледі (ең жақыны — 2, келесі үшеуі — 1).'
                : 'Дұрыс жауаптарды ✓ белгілеңіз (әрқайсысы 1 ұпай).'}</p>
              <ScoreTable live={live} ri={s.r} update={update} />
            </>
          )}
          {s.t === 'table' && <><h3 className="text-2xl font-bold">Үзіліс. Қазіргі рейтинг</h3><Standings live={live} /></>}
          {s.t === 'final' && (
            <>
              <h3 className="flex items-center gap-2 text-3xl font-bold"><Trophy size={28} aria-hidden="true" className="text-warning" />Ойын аяқталды</h3>
              <p role="status" className="rounded-md bg-accent-soft p-3 text-lg font-semibold text-on-accent-soft">Жеңімпаз: {best}</p>
              <Standings live={live} />
              {saved === 'ok' ? <p className="text-sm font-semibold text-success">Нәтиже тарих пен рейтингке сақталды.</p> : saved && <p role="alert" className="text-sm text-danger">{saved}</p>}
            </>
          )}
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" disabled={live.step === 0} onClick={() => go(-1)}><ArrowLeft size={16} aria-hidden="true" />Артқа</Button>
        {s.t !== 'final' && <Button onClick={() => go(1)}>Келесі<ArrowRight size={16} aria-hidden="true" /></Button>}
        <span className="text-sm text-text-muted">Пернетақта: ← →</span>
      </div>
    </div>
  );
}

function Results({ me }: { me: Me }) {
  const [list, setList] = useState(() => readResults(me));
  const [del, setDel] = useState('');
  if (!list.length) return null;
  const lg = league(list);
  return (
    <Card className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold"><Trophy size={20} aria-hidden="true" className="text-warning" />Командалар рейтингі</h3>
      <p className="text-sm text-text-secondary">Әр ойынның ұпайы команда атауы бойынша қосылады, жалпы ұпайға қарай ранг беріледі.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] text-left">
          <thead><tr className="text-sm text-text-secondary"><th className="py-1 pr-2">#</th><th className="pr-2">Команда</th><th className="px-2">Ойын</th><th className="px-2">Ұпай</th><th className="px-2">Ранг</th></tr></thead>
          <tbody>{lg.map((t, i) => <tr key={t.name} className="border-t border-border"><td className="py-1.5 pr-2">{i + 1}</td><td className="pr-2 font-semibold break-words">{t.name}</td><td className="px-2">{t.games}</td><td className="px-2 font-bold tabular-nums">{fmt(t.total)}</td><td className="px-2">{rankOf(t.total)}</td></tr>)}</tbody>
        </table>
      </div>
      <h4 className="font-semibold">Өткен ойындар</h4>
      <ul className="space-y-2">
        {list.map(r => {
          const top = [...r.teams].sort((a, b) => b.total - a.total)[0];
          return (
            <li key={r.id} className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-2">
              <span className="flex-1 min-w-[12rem] text-sm"><span className="font-semibold">{r.title}</span> · {new Date(r.at).toLocaleDateString('kk-KZ')} · {r.teams.length} команда{top && ` · жеңімпаз: ${top.name} (${fmt(top.total)})`}</span>
              {del === r.id
                ? <><Button variant="danger" onClick={() => { removeResult(me, r.id); setList(readResults(me)); setDel(''); }}>Иә, жою</Button><Button variant="ghost" onClick={() => setDel('')}>Жоқ</Button></>
                : <Button variant="ghost" aria-label={`${r.title}: нәтижені жою`} onClick={() => setDel(r.id)}>Жою</Button>}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export function BrainRain({ me }: { me: Me }) {
  const { data, error, loading, reload } = useLoad(() => listGames(me), [me.id]);
  const [mode, setMode] = useState<{ kind: 'list' } | { kind: 'edit' | 'teams'; game: Game } | { kind: 'play'; live: Live }>({ kind: 'list' });
  const [paused, setPaused] = useState(() => readLive(me));
  const [delId, setDelId] = useState('');
  const [err, setErr] = useState('');
  const games = data?.games || [];

  const run = async (fn: () => Promise<void>) => {
    try { await fn(); setErr(''); reload(); return true; } catch (e) { setErr((e as Error).message || 'Қате'); return false; }
  };
  const save = async (g: Game, play: boolean) => { if (await run(() => saveGame(me, g))) setMode(play ? { kind: 'teams', game: g } : { kind: 'list' }); };
  const addSample = () => run(() => saveGame(me, sampleGame()));

  if (mode.kind === 'edit') return <><Editor initial={mode.game} me={me} onSave={save} onCancel={() => setMode({ kind: 'list' })} />{err && <p role="alert" className="mt-2 text-sm text-danger">{err}</p>}</>;
  if (mode.kind === 'teams') return <Teams game={mode.game} onCancel={() => setMode({ kind: 'list' })} onStart={teams => { const l = newLive(mode.game, teams); writeLive(me, l); setMode({ kind: 'play', live: l }); }} />;
  if (mode.kind === 'play') return <Host me={me} initial={mode.live} onExit={finished => { if (finished) writeLive(me, null); setPaused(readLive(me)); setMode({ kind: 'list' }); }} />;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><CloudRain size={20} aria-hidden="true" className="text-accent" />Brain Rain</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={addSample}>Үлгі ойынды қосу</Button>
          <Button onClick={() => setMode({ kind: 'edit', game: newGame() })}>+ Жаңа ойын</Button>
        </div>
      </div>
      <p className="text-sm text-text-secondary">6 раунд, әрқайсысында 4 сұрақ (Sniper-де 5). Командалар жауапты бланкке жазады, раунд соңында сұрақтар қайталанып, 10 секундта бланк тапсырылады. Жүргізуші жауаптарды көрсетіп, ұпайды кестеге белгілейді. 2- және 4-раундтан кейін үзіліс пен рейтинг.</p>
      {paused && (
        <div className="flex flex-wrap items-center gap-3 rounded-md bg-accent-soft p-3 text-on-accent-soft">
          <span className="flex-1 min-w-[12rem] text-sm font-semibold">Аяқталмаған ойын бар: «{paused.game.title}», {paused.teams.length} команда.</span>
          <Button onClick={() => setMode({ kind: 'play', live: paused })}><PlayIcon size={16} aria-hidden="true" />Жалғастыру</Button>
          <Button variant="ghost" onClick={() => { writeLive(me, null); setPaused(null); }}>Тастау</Button>
        </div>
      )}
      {data?.local && !DEMO && <p role="status" className="rounded-md bg-warning-soft p-3 text-sm text-warning">Ойындар серверге әлі қосылмаған, сондықтан тек осы браузерде сақталады (104_brainrain.sql жүргізілмеген).</p>}
      {err && <p role="alert" className="text-sm text-danger">{err}</p>}
      {loading && !data && <Skeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && games.length === 0 && <EmptyState icon={<CloudRain size={32} />} text="Әзірге ойын жоқ. «Үлгі ойынды қосу» басып дайын ойынды алыңыз немесе «+ Жаңа ойын» басып өзіңіз жазыңыз." />}
      {games.map(g => (
        <Card key={g.id} className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[10rem]">
            <div className="font-semibold break-words">{g.title || 'Атаусыз'}</div>
            <div className="text-sm text-text-muted">{g.rounds.length} раунд · {nQs(g)} сұрақ</div>
          </div>
          <Button variant="success" disabled={!!problem(g)} title={problem(g) || undefined} onClick={() => setMode({ kind: 'teams', game: g })}><PlayIcon size={16} aria-hidden="true" />Ойнау</Button>
          <Button variant="secondary" onClick={() => setMode({ kind: 'edit', game: g })}>Өңдеу</Button>
          {delId === g.id
            ? <><Button variant="danger" onClick={() => { run(() => removeGame(me, g.id)); setDelId(''); }}>Иә, жою</Button><Button variant="ghost" onClick={() => setDelId('')}>Жоқ</Button></>
            : <Button variant="ghost" aria-label={`${g.title || 'Атаусыз'} ойынын жою`} onClick={() => setDelId(g.id)}>Жою</Button>}
        </Card>
      ))}
      <Results me={me} />
    </div>
  );
}
