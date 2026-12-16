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

/**
 * Shows a question's picture, song or film clip. A song hides the YouTube picture behind an equaliser, so the class only hears it.
 * Clips play from `from` to `to` (YouTube stops by itself; a file is paused here).
 */
export function MediaView({ m, big }: { m: Media; big?: boolean }) {
  const [run, setRun] = useState(0);
  const el = useRef<HTMLMediaElement>(null);
  const from = m.from || 0;
  const [broken, setBroken] = useState(false);
  if (m.t === 'image') return broken ? null : (
    <figure className="flex flex-col items-center gap-1">
      <img src={m.url} alt="Көмекші сурет" onError={() => setBroken(true)} className={`mx-auto rounded-xl object-contain shadow-2xl ${big ? 'max-h-[50vh]' : 'max-h-72'}`} />
      {m.credit && <figcaption className="text-[11px] text-[#c9d4ff] opacity-80">{m.credit}</figcaption>}
    </figure>
  );
  const yt = ytId(m.url);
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
        <SBtn kind="gold" big onClick={() => setRun(r => r + 1)}>{run ? <><RotateCcw size={18} aria-hidden="true" />Қайта қосу</> : <><PlayIcon size={18} aria-hidden="true" />{label}</>}</SBtn>
      </div>
    );
  }
  const props = {
    ref: el as any, src: m.url, controls: true, preload: 'metadata',
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLMediaElement>) => { e.currentTarget.currentTime = from; },
    onTimeUpdate: (e: React.SyntheticEvent<HTMLMediaElement>) => { if (m.to && e.currentTarget.currentTime >= m.to) e.currentTarget.pause(); },
    onPlay: (e: React.SyntheticEvent<HTMLMediaElement>) => { const v = e.currentTarget; if (v.currentTime < from || (m.to && v.currentTime >= m.to)) v.currentTime = from; },
  };
  return (
    <div className="flex flex-col items-center gap-3">
      {audio ? <><Music size={56} aria-hidden="true" className="text-[var(--jp-gold)]" /><audio {...props} className="w-full max-w-md" /></>
        : <video {...props} playsInline className={`w-full rounded-xl bg-black ${big ? 'max-w-4xl max-h-[55vh]' : 'max-w-xl'}`} />}
      {(m.from || m.to) ? <span className="jp-chip">{from} – {m.to ?? '…'} с</span> : null}
    </div>
  );
}

/** Counts down from `sec`; a click restarts it. Announces only the end, so a screen reader is not flooded. */
export function Timer({ sec }: { sec: number }) {
  const [left, setLeft] = useState(sec);
  const [k, setK] = useState(0);
  useEffect(() => {
    setLeft(sec);
    const t = setInterval(() => setLeft(l => { if (l <= 1) clearInterval(t); return Math.max(0, l - 1); }), 1000);
    return () => clearInterval(t);
  }, [sec, k]);
  return (
    <>
      <button type="button" className={`jp-timer ${left === 0 ? 'jp-timer-out' : ''}`} style={{ '--p': left / sec } as React.CSSProperties}
        aria-label={`Таймер: ${left} секунд қалды. Басып қайта бастау`} onClick={() => setK(x => x + 1)}><span aria-hidden="true">{left}</span></button>
      <span role="status" className="sr-only">{left === 0 ? 'Уақыт бітті' : ''}</span>
    </>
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
