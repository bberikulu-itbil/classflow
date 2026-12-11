import React, { useState } from 'react';
import { BookCheck, RefreshCw } from 'lucide-react';
import { Button } from '../ui';
import { sendToJournal, stateOf } from './send';
import type { JournalStatus } from './send';

const dm = (iso: string) => new Date(iso).toLocaleDateString('kk-KZ', { day: '2-digit', month: '2-digit' });

/**
 * The one-click button for one past lesson. `status` comes from loadJournalStatus (one call for the whole list);
 * undefined = not loaded or nothing graded, null = the feature is not in the database yet.
 * After a send it calls onSent so the parent reloads the statuses.
 */
export function SendToJournal({ sessionId, lessonDate, status, onSent }: {
  sessionId: string; lessonDate: string | null | undefined; status: JournalStatus | undefined | null; onSent: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  if (status === null) return null;
  const st = stateOf(status);
  const send = async () => {
    setBusy(true); setErr(''); setMsg('');
    try {
      const r = await sendToJournal(sessionId, lessonDate);
      const parts = [r.added && `${r.added} жаңа баға`, r.changed && `${r.changed} баға жаңарды`].filter(Boolean).join(', ');
      setMsg(`«${r.title}» бағанына жіберілді${parts ? ': ' + parts : ', өзгеріс жоқ'}.`);
      onSent();
    } catch (e) { setErr((e as Error).message || 'Жіберу мүмкін болмады'); } finally { setBusy(false); }
  };
  const badge =
    st === 'ok' ? <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">Журналда · {status!.sent_at && dm(status!.sent_at)}</span>
    : st === 'stale' ? <span className="rounded-full bg-warning-soft px-2 py-0.5 text-xs font-semibold text-warning" title="Жіберілгеннен кейін сабақ бағасы немесе журналдағы ұяшық өзгерді">Журналмен сәйкес емес: {status!.differ}</span>
    : null;
  return (
    <span className="inline-flex flex-wrap items-center gap-2" data-testid={`send-${sessionId}`}>
      {badge}
      {st !== 'empty' && st !== 'ok' && (
        <Button variant={st === 'stale' ? 'secondary' : 'primary'} loading={busy} onClick={send} className="!min-h-[36px] !px-3">
          {st === 'stale' ? <RefreshCw size={14} aria-hidden="true" /> : <BookCheck size={14} aria-hidden="true" />}
          {st === 'stale' ? 'Журналды жаңарту' : 'Журналға жіберу'}
        </Button>
      )}
      {st === 'empty' && <span className="text-xs text-text-muted">Баға қойылмаған</span>}
      <span role="status" aria-live="polite" className={msg ? 'text-xs text-success' : err ? 'text-xs text-danger' : 'sr-only'}>{msg || err}</span>
    </span>
  );
}
