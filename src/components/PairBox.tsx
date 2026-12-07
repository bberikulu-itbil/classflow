// Pair work on the student's screen (migration 099): the name chips at the top («06 | Ә.Бағдәулет», and the partner's when in a pair)
// and the «Жұп» section of the edge panel, where a student adds a classmate sitting next to them or leaves the pair.
import { useEffect, useState } from 'react';
import { sb } from '../config';
import { pick, type Lang } from '../lessons/lang';
import type { Pair } from './LevelsPanel';

export type Mate = { student_id: string; no: number; full_name: string };

/** «Әбдіхалық Бағдәулет» → «Ә.Бағдәулет» (surname first, as in the school register). */
export const shortName = (n: string) => { const p = (n || '').trim().split(/\s+/); return p.length > 1 ? `${p[0][0]}.${p[1]}` : p[0] || ''; };

/** The class list with register numbers; loaded once per lesson. */
export function useRoster(sid: string) {
  const [list, setList] = useState<Mate[]>([]);
  useEffect(() => { sb.rpc('cf_pair_roster', { p_session: sid }).then(r => { if (r.data) setList(r.data as Mate[]); }, () => {}); }, [sid]);
  return list;
}

const pad = (n?: number) => (n ? String(n).padStart(2, '0') : '—');

/** One chip per person working at this screen: me, then my partner. */
export function NameChips({ me, pair, roster, lang }: { me: { id: string; full_name?: string }; pair: Pair | null; roster: Mate[]; lang: Lang }) {
  const no = (id: string) => roster.find(r => r.student_id === id)?.no;
  const other = pair ? (pair.host_id === me.id ? { id: pair.partner_id, name: pair.partner_name } : { id: pair.host_id, name: pair.host_name }) : null;
  const people = [{ id: me.id, name: me.full_name || roster.find(r => r.student_id === me.id)?.full_name || '' }, ...(other ? [other] : [])];
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-1.5" aria-label={other ? pick(lang, 'Жұппен жұмыс', 'Работа в паре', 'Pair work') : undefined}>
      {people.map((p, i) => (
        <span key={p.id} data-testid="name-chip" className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold ${i ? 'bg-fuchsia-700 text-white' : 'bg-text text-bg'}`}>
          <span className="tabular-nums opacity-80">{pad(no(p.id))}</span><span aria-hidden="true" className="opacity-50">|</span>{shortName(p.name || '')}
        </span>
      ))}
    </span>
  );
}

/** The «Жұп» section of the edge panel. */
export function PairBox({ sid, me, pair, roster, lang }: { sid: string; me: { id: string }; pair: Pair | null; roster: Mate[]; lang: Lang }) {
  const [pick1, setPick1] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const call = async (partner: string | null) => {
    setBusy(true); setErr('');
    const { error } = await sb.rpc('cf_pair_me', { p_session: sid, p_partner: partner });
    setBusy(false);
    if (error) setErr(error.message); else setPick1('');
  };
  const other = pair && (pair.host_id === me.id ? pair.partner_name : pair.host_name);
  return (
    <section data-testid="pair-box" className="space-y-2 rounded-2xl border border-fuchsia-400/50 bg-fuchsia-500/10 p-3">
      <b className="text-sm">👥 {pick(lang, 'Жұппен жұмыс', 'Работа в паре', 'Pair work')}</b>
      {pair ? <>
        <p className="text-sm">{pick(lang, `Жұбың: ${other}. Жауаптар екеуіңе де жазылады.`, `Твоя пара: ${other}. Ответы засчитываются обоим.`, `Your partner: ${other}. Answers count for both of you.`)}
          {pair.partner_id === me.id && ' ' + pick(lang, 'Жауапты жұбыңның экранынан жіберіңдер.', 'Отправляйте ответ с экрана напарника.', 'Send answers from your partner’s screen.')}</p>
        <button type="button" disabled={busy} onClick={() => call(null)} className="h-10 w-full rounded-xl border border-border bg-surface text-sm font-semibold disabled:opacity-50">{pick(lang, 'Жұптан шығу', 'Выйти из пары', 'Leave the pair')}</button>
      </> : <>
        <label htmlFor="pair-pick" className="block text-sm">{pick(lang, 'Қасыңда отырған сыныптасыңды таңда: жауаптарың екеуіңе де жазылады.', 'Выбери одноклассника рядом: ответы засчитаются обоим.', 'Pick the classmate next to you: answers count for both.')}</label>
        <select id="pair-pick" value={pick1} onChange={e => setPick1(e.target.value)} className="h-11 w-full rounded-xl border border-border bg-surface px-2 text-sm text-text">
          <option value="">{pick(lang, 'Сыныптасты таңда', 'Выбери одноклассника', 'Choose a classmate')}</option>
          {roster.filter(r => r.student_id !== me.id).map(r => <option key={r.student_id} value={r.student_id}>{pad(r.no)} · {r.full_name}</option>)}
        </select>
        <button type="button" data-testid="pair-add" disabled={!pick1 || busy} onClick={() => call(pick1)} className="h-10 w-full rounded-xl bg-fuchsia-700 text-sm font-bold text-white disabled:opacity-50">{pick(lang, 'Жұпқа қосу', 'Добавить в пару', 'Add to my pair')}</button>
      </>}
      {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
    </section>
  );
}
