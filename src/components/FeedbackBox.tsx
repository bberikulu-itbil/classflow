import React, { useEffect, useState } from 'react';
import { sb } from '../config';
import { BTN_P, INP } from './Widgets';
import { pick, type Lang } from '../lessons/lang';

/** The summary slide is the lesson's «Қорытынды» page, or its last page. */
export const isSummarySlide = (slide: any, idx: number, count: number) =>
  slide?.type === 'summary' || /^(Қорытынды|Итог|Summary|Wrap)/i.test(slide?.title || '') || (count > 0 && idx === count - 1);

const MOODS = [
  { v: 1, e: '😕', l: ['Қиын болды', 'Было трудно', 'It was hard'] },
  { v: 2, e: '🙂', l: ['Жақсы', 'Нормально', 'OK'] },
  { v: 3, e: '🤩', l: ['Керемет', 'Отлично', 'Great'] },
] as const;

/** Student feedback on the summary slide (103_lesson_feedback.sql): a mood and a short text; sending again replaces it. */
export function FeedbackBox({ sid, me, lang }: { sid: string; me: any; lang: Lang }) {
  const [mood, setMood] = useState(0);
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => {
    sb.from('cf_feedback').select('mood,body').eq('session_id', sid).eq('student_id', me.id).maybeSingle()
      .then(({ data }) => { if (data) { setMood(data.mood); setText(data.body || ''); setSent(true); } }, () => {});
  }, [sid, me.id]);
  const send = async () => {
    if (!mood || busy) return;
    setBusy(true); setErr('');
    const { error } = await sb.rpc('cf_send_feedback', { p_session: sid, p_mood: mood, p_body: text });
    setBusy(false);
    if (error) setErr(error.message); else setSent(true);
  };
  return (
    <section data-testid="feedback-box" aria-label={pick(lang, 'Кері байланыс', 'Обратная связь', 'Feedback')} className="mx-auto mt-4 max-w-3xl space-y-3 rounded-2xl border border-border bg-surface p-4 text-text">
      <h3 className="text-lg font-black">💬 {pick(lang, 'Сабақ қалай өтті?', 'Как прошёл урок?', 'How was the lesson?')}</h3>
      <div role="radiogroup" className="grid grid-cols-3 gap-2">
        {MOODS.map(m => (
          <button key={m.v} type="button" role="radio" aria-checked={mood === m.v} data-testid={`fb-mood-${m.v}`} onClick={() => { setMood(m.v); setSent(false); }}
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2 font-semibold ${mood === m.v ? 'border-accent bg-accent-soft' : 'border-border bg-bg hover:border-accent'}`}>
            <span className="text-3xl" aria-hidden="true">{m.e}</span><span className="text-sm">{pick(lang, m.l[0], m.l[1], m.l[2])}</span>
          </button>
        ))}
      </div>
      <textarea data-testid="fb-text" className={`${INP} h-24`} maxLength={1000} value={text} onChange={e => { setText(e.target.value); setSent(false); }}
        aria-label={pick(lang, 'Пікірің', 'Твой отзыв', 'Your feedback')}
        placeholder={pick(lang, 'Бүгін не үйрендің? Не түсініксіз қалды? Мұғалімге не айтқың келеді?', 'Что ты узнал сегодня? Что осталось непонятным? Что хочешь сказать учителю?', 'What did you learn today? What is still unclear? What would you tell the teacher?')} />
      {err && <p role="alert" className="text-sm font-bold text-danger">{err}</p>}
      <button type="button" data-testid="fb-send" className={`${BTN_P} w-full disabled:opacity-50`} disabled={!mood || busy || sent} onClick={send}>
        {sent ? `✓ ${pick(lang, 'Жіберілді', 'Отправлено', 'Sent')}` : pick(lang, 'Пікірді жіберу', 'Отправить отзыв', 'Send feedback')}
      </button>
    </section>
  );
}
