import React, { useEffect, useRef, useState } from 'react';
import { Music, Play as PlayIcon, RotateCcw } from 'lucide-react';
import type { Media } from './jeopardyStore';
import './jeopardy.css';

/** The game's own logo: the word spelled in small glowing board tiles. */
export function JeopardyLogo({ size = 'lg', sub = 'ClassFlow · командалық ойын' }: { size?: 'lg' | 'sm'; sub?: string }) {
  return (
    <div className={`jp-logo jp-logo-${size}`} role="img" aria-label="Jeopardy">
      <span className="jp-logo-word" aria-hidden="true">
        {'JEOPARDY'.split('').map((ch, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{ch}</span>)}
      </span>
      <span className="jp-logo-sub" aria-hidden="true">{sub}</span>
    </div>
  );
}

export const SBtn = ({ kind = '', big, className = '', ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: '' | 'gold' | 'ok' | 'bad'; big?: boolean }) =>
  <button type="button" className={`jp-btn ${kind && 'jp-btn-' + kind} ${big ? 'jp-btn-big' : ''} ${className}`} {...p} />;

export const ytId = (url: string) =>
  url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)?.[1] || '';

const Eq = () => <div className="jp-eq" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</div>;

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Elapsed / length of a clip, with a thin progress bar. */
function ClipTime({ at, len }: { at: number; len: number | null }) {
  return (
    <div className="w-full max-w-sm space-y-1" aria-label={`Үзінді: ${Math.floor(at)} / ${len ?? '?'} секунд`}>
      <div className="h-2 rounded-full bg-[#ffffff22] overflow-hidden"><div className="h-full bg-[var(--jp-gold)] transition-[width] duration-300" style={{ width: len ? `${Math.min(100, (at / len) * 100)}%` : '0%' }} /></div>
      <div className="flex justify-between text-sm font-bold text-[#c9d4ff]"><span>{mmss(at)}</span><span>{len ? mmss(len) : '…'}</span></div>
    </div>
  );
}

/**
 * Shows a question's picture, song or film clip. A song hides the YouTube picture behind an equaliser, so the class only hears it.
 * Clips play from `from` to `to` (YouTube stops by itself; a file is paused here); the clip's time is shown and `onDone` fires when it ends.
 */
export function MediaView({ m, big, onDone }: { m: Media; big?: boolean; onDone?: () => void }) {
  const [run, setRun] = useState(0);
  const [at, setAt] = useState(0);
  const [len, setLen] = useState<number | null>(m.to ? m.to - (m.from || 0) : null);
  const done = useRef(false);
  const from = m.from || 0;
  const [broken, setBroken] = useState(false);
  const yt = ytId(m.url);
  const finish = () => { if (!done.current) { done.current = true; onDone?.(); } };
  useEffect(() => { // YouTube gives no events without its API: count the clip's seconds from the play press
    if (!yt || !run) return;
    const t0 = Date.now();
    setAt(0);
    const t = setInterval(() => {
      const s = (Date.now() - t0) / 1000;
      setAt(len ? Math.min(s, len) : s);
      if (len && s >= len + 1) { clearInterval(t); finish(); } // +1 s for the player to start
    }, 250);
    return () => clearInterval(t);
  }, [run]);
  if (m.t === 'image') return broken ? null : (
    <figure className="flex flex-col items-center gap-1">
      <img src={m.url} alt="Көмекші сурет" onError={() => setBroken(true)} className={`mx-auto rounded-xl object-contain shadow-2xl ${big ? 'max-h-[50vh]' : 'max-h-72'}`} />
      {m.credit && <figcaption className="text-[11px] text-[#c9d4ff] opacity-80">{m.credit}</figcaption>}
    </figure>
  );
  const audio = m.t === 'audio';
  const label = audio ? 'Әнді тыңдау' : 'Үзіндіні көрсету';
  if (yt) {
    const src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1&start=${from}${m.to ? `&end=${m.to}` : ''}${audio ? '&controls=0' : ''}`;
    return (
      <div className="flex flex-col items-center gap-3">
        {run ? (
          <div className={`relative w-full overflow-hidden rounded-xl ${audio ? 'max-w-sm h-28' : big ? 'max-w-4xl aspect-video' : 'max-w-xl aspect-video'}`}>
            <iframe key={run} src={src} title={label} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="absolute inset-0 w-full h-full border-0" />
            {audio && <div className="absolute inset-0 grid place-items-center bg-[#0b1677]"><Eq /></div>}
          </div>
        ) : audio ? <Music size={56} aria-hidden="true" className="text-[var(--jp-gold)]" /> : null}
        <ClipTime at={at} len={len} />
        <div className="flex flex-wrap justify-center gap-2">
          <SBtn kind="gold" big onClick={() => setRun(r => r + 1)}>{run ? <><RotateCcw size={18} aria-hidden="true" />Қайта қосу</> : <><PlayIcon size={18} aria-hidden="true" />{label}</>}</SBtn>
          {run > 0 && !len && <SBtn onClick={finish}>Ән бітті</SBtn>}
        </div>
      </div>
    );
  }
  const props = {
    src: m.url, controls: true, preload: 'auto',
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLMediaElement>) => { const v = e.currentTarget; v.currentTime = from; if (!m.to && Number.isFinite(v.duration)) setLen(Math.max(0, v.duration - from)); },
    onTimeUpdate: (e: React.SyntheticEvent<HTMLMediaElement>) => {
      const v = e.currentTarget;
      setAt(Math.max(0, v.currentTime - from));
      if (m.to && v.currentTime >= m.to) { v.pause(); finish(); }
    },
    onEnded: finish,
    onPlay: (e: React.SyntheticEvent<HTMLMediaElement>) => { const v = e.currentTarget; if (v.currentTime < from || (m.to && v.currentTime >= m.to)) v.currentTime = from; },
  };
  return (
    <div className="flex flex-col items-center gap-3">
      {audio ? <><Music size={56} aria-hidden="true" className="text-[var(--jp-gold)]" /><audio {...props} className="w-full max-w-md" /></>
        : <video {...props} playsInline className={`w-full rounded-xl bg-black ${big ? 'max-w-4xl max-h-[55vh]' : 'max-w-xl'}`} />}
      <ClipTime at={at} len={len} />
    </div>
  );
}

/**
 * Counts down from `sec`; a click (re)starts it. While `wait` is on (a song or film clip still playing) it holds full and starts
 * by itself when `wait` turns off. Announces only the end, so a screen reader is not flooded.
 */
export function Timer({ sec, wait }: { sec: number; wait?: boolean }) {
  const [left, setLeft] = useState(sec);
  const [k, setK] = useState(0);
  const held = wait && k === 0;
  useEffect(() => {
    setLeft(sec);
    if (held) return;
    const t = setInterval(() => setLeft(l => { if (l <= 1) clearInterval(t); return Math.max(0, l - 1); }), 1000);
    return () => clearInterval(t);
  }, [sec, k, held]);
  return (
    <div className="flex items-center gap-2">
      {held && <span className="text-xs font-bold text-[#c9d4ff] max-w-[9rem] text-right">Ән біткен соң басталады</span>}
      <button type="button" className={`jp-timer ${left === 0 ? 'jp-timer-out' : ''} ${held ? 'opacity-60' : ''}`} style={{ '--p': left / sec } as React.CSSProperties}
        aria-label={held ? `Таймер ${sec} секунд, ән біткен соң басталады. Басып қазір бастау` : `Таймер: ${left} секунд қалды. Басып қайта бастау`} onClick={() => setK(x => x + 1)}><span aria-hidden="true">{left}</span></button>
      <span role="status" className="sr-only">{left === 0 ? 'Уақыт бітті' : ''}</span>
    </div>
  );
}

const COLORS = ['#ffd54a', '#4a6bff', '#ff5ea8', '#3ee8b5', '#ffffff', '#ff8a3d'];
export function Confetti() {
  const bits = useRef(Array.from({ length: 60 }, (_, i) => ({
    left: Math.random() * 100, delay: -Math.random() * 4, dur: 2.8 + Math.random() * 2.5, c: COLORS[i % COLORS.length], r: Math.random() * 360,
  }))).current;
  return (
    <div className="jp-confetti" aria-hidden="true">
      {bits.map((b, i) => <i key={i} style={{ left: b.left + '%', background: b.c, animationDelay: b.delay + 's', animationDuration: b.dur + 's', transform: `rotate(${b.r}deg)` }} />)}
    </div>
  );
}
