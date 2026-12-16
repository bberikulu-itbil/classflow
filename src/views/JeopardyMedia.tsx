import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Image as ImageIcon, Loader2, Music, Upload, Video, X } from 'lucide-react';
import { uploadAudio, uploadSlideImage } from '../lessons/media';
import { SBtn, ytId } from './JeopardyStage';
import { isUrl, points } from './jeopardyStore';
import type { Game, Media, MediaT } from './jeopardyStore';

export type MState = 'ok' | 'load' | 'bad' | 'none';
const key = (c: number, r: number) => `${c}-${r}`;

/** Questions that need media: those that have some, plus the empty ones in a category that has songs or films (e.g. a song still to add). */
export function mediaSlots(g: Game) {
  const out: { c: number; r: number; m?: Media; want: MediaT }[] = [];
  g.cats.forEach((cat, c) => {
    const clip = cat.qs.find(x => x.media && x.media.t !== 'image')?.media?.t;
    cat.qs.forEach((x, r) => {
      if (!x.q.trim()) return;
      if (x.media) out.push({ c, r, m: x.media, want: x.media.t });
      else if (clip) out.push({ c, r, want: clip });
    });
  });
  return out;
}

/**
 * Loads every picture, song and film of the game ahead of play and reports each one's state.
 * Files stay referenced here so the browser keeps them; a YouTube clip is checked through its thumbnail (a missing video gives a 120 px stub).
 */
export function useMediaStatus(g: Game) {
  const [st, setSt] = useState<Record<string, MState>>({});
  const keep = useRef<unknown[]>([]);
  const sig = JSON.stringify(mediaSlots(g).map(s => [s.c, s.r, s.m?.url]));
  useEffect(() => {
    let live = true;
    const set = (k: string, v: MState) => live && setSt(p => ({ ...p, [k]: v }));
    keep.current = [];
    const init: Record<string, MState> = {};
    for (const s of mediaSlots(g)) {
      const k = key(s.c, s.r);
      if (!s.m || !isUrl(s.m.url)) { init[k] = 'none'; continue; }
      init[k] = 'load';
      const yt = ytId(s.m.url);
      if (s.m.t === 'image' || yt) {
        const img = new Image();
        img.onload = () => set(k, yt && img.naturalWidth <= 120 ? 'bad' : 'ok');
        img.onerror = () => set(k, 'bad');
        img.src = yt ? `https://i.ytimg.com/vi/${yt}/mqdefault.jpg` : s.m.url;
        keep.current.push(img);
      } else {
        const el = document.createElement(s.m.t === 'audio' ? 'audio' : 'video');
        el.preload = 'auto';
        el.oncanplaythrough = () => set(k, 'ok');
        el.onerror = () => set(k, 'bad');
        el.src = s.m.url;
        el.load();
        keep.current.push(el);
      }
    }
    setSt(init);
    return () => { live = false; };
  }, [sig]);
  const vals = Object.values(st);
  return { st, ready: vals.filter(v => v === 'ok').length, total: vals.length, missing: vals.filter(v => v === 'none' || v === 'bad').length };
}

const ICON = { image: ImageIcon, audio: Music, video: Video };
const LABEL: Record<MState, string> = { ok: 'Дайын', load: 'Жүктелуде', bad: 'Ашылмады', none: 'Қосылмаған' };

function Row({ title, slot, state, schoolId, onSet }: {
  title: string; slot: ReturnType<typeof mediaSlots>[number]; state: MState; schoolId?: string; onSet: (m: Media) => Promise<void>;
}) {
  const [url, setUrl] = useState(slot.m?.url || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const t = slot.m?.t || slot.want;
  const Icon = ICON[t];
  const put = async (u: string) => {
    setBusy(true); setErr('');
    try { await onSet({ ...(slot.m || { t }), t, url: u }); setUrl(u); } catch (e) { setErr((e as Error).message || 'Қате'); }
    setBusy(false);
  };
  const upload = async (f?: File) => {
    if (!f || !schoolId) return;
    setBusy(true); setErr('');
    try { await put(await (t === 'audio' ? uploadAudio : uploadSlideImage)(f, schoolId)); } catch (e) { setErr((e as Error).message || 'Қате'); setBusy(false); }
  };
  const S = state === 'ok' ? CheckCircle2 : state === 'load' ? Loader2 : AlertTriangle;
  return (
    <li className="rounded-lg bg-[#ffffff10] border border-[#ffffff22] p-2 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Icon size={18} aria-hidden="true" className="text-[var(--jp-gold)]" />
        <span className="font-bold flex-1 min-w-[8rem]">{title}</span>
        <span className={`jp-chip ${state === 'ok' ? '!bg-[#16a34a]' : state === 'load' ? '' : '!bg-[#b91c1c]'}`}>
          <S size={14} aria-hidden="true" className={state === 'load' ? 'animate-spin motion-reduce:animate-none' : ''} />{LABEL[state]}
        </span>
      </div>
      {t !== 'image' || state !== 'ok' ? (
        <div className="flex flex-wrap items-center gap-2">
          <input className="jp-input flex-1 !w-auto min-w-[12rem]" aria-label={`${title}: сілтеме`} placeholder="YouTube немесе файл сілтемесі" value={url} onChange={e => setUrl(e.target.value)} />
          <SBtn disabled={busy || !isUrl(url) || url === slot.m?.url} onClick={() => put(url.trim())}>Сақтау</SBtn>
          {schoolId && t !== 'video' && (
            <label className={`jp-btn ${busy ? 'opacity-50' : ''}`}>
              <Upload size={16} aria-hidden="true" />{busy ? 'Жүктелуде…' : t === 'audio' ? 'MP3 жүктеу' : 'Сурет жүктеу'}
              <input type="file" className="sr-only" disabled={busy} accept={t === 'audio' ? 'audio/*' : 'image/png,image/jpeg,image/webp,image/gif'}
                onChange={e => { upload(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
          )}
        </div>
      ) : null}
      {err && <p role="alert" className="text-sm text-[#fca5a5]">{err}</p>}
    </li>
  );
}

/** The game's media in one list: what is ready, what failed, and a place to add a missing song (link or file) without leaving the game. */
export function MediaPanel({ game, st, schoolId, onSet, onClose }: {
  game: Game; st: Record<string, MState>; schoolId?: string; onSet?: (c: number, r: number, m: Media) => Promise<void>; onClose: () => void;
}) {
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { const opener = document.activeElement as HTMLElement | null; head.current?.focus(); return () => opener?.focus?.(); }, []);
  const slots = mediaSlots(game);
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="jp-media-h" onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } }}
      className="absolute inset-0 z-30 grid place-items-start justify-items-center bg-[#02041ecc] p-4 overflow-auto">
      <div className="w-full max-w-3xl rounded-2xl bg-[#0b1677] border border-[#8ea6ff66] p-4 space-y-3 shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <h3 id="jp-media-h" ref={head} tabIndex={-1} className="text-xl font-black">Мультимедиа</h3>
          <button type="button" aria-label="Жабу" onClick={onClose} className="grid place-items-center min-h-[44px] min-w-[44px] rounded-md hover:bg-[#ffffff1a] cursor-pointer"><X size={20} aria-hidden="true" /></button>
        </div>
        <p className="text-sm text-[#c9d4ff]">Ойын басталғанда барлық сурет пен ән алдын ала жүктеледі. Жетіспейтін әнді осында сілтеме немесе MP3 файл арқылы қосыңыз{onSet ? ', ол ойынға бірден сақталады' : ''}.</p>
        {slots.length === 0 && <p className="text-[#c9d4ff]">Бұл ойында медиа жоқ.</p>}
        <ul className="space-y-2">
          {slots.map(s => (
            <Row key={key(s.c, s.r) + (s.m?.url || '')} slot={s} state={st[key(s.c, s.r)] || 'none'} schoolId={onSet ? schoolId : undefined}
              title={`${game.cats[s.c].name} · ${points(s.r)}`} onSet={m => (onSet ? onSet(s.c, s.r, m) : Promise.reject(new Error('Бұл ойынды өзгертуге болмайды')))} />
          ))}
        </ul>
      </div>
    </div>
  );
}
