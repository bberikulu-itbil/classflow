// Профиль және баптаулар → Focus ережелері: the rules a new lesson starts with, in three groups, plus the interface language.
// Same store as before (prefs.rules, saved to the account by cf_save_my_prefs); the remote can still change a rule during a lesson.
import React, { useState } from 'react';
import { Globe, Route, ShieldCheck, Users } from 'lucide-react';
import { DEMO, sb } from '../config';
import { Button, Card } from '../ui';
import { DEFAULT_PREFS, getPrefs, setPrefs } from '../prefs';
import type { Prefs, Rules } from '../prefs';
import { RULE_DEFS } from './rules';
import { LangSwitch } from '../i18n/LangSwitch';

type K = keyof Rules;
export const RULE_GROUPS: { key: string; title: string; hint: string; icon: typeof Route; tone: string; rules: K[] }[] = [
  { key: 'flow', title: 'Сабақтың жүрісі', hint: 'Слайдтар қалай ауысады', icon: Route, tone: 'bg-accent-soft text-on-accent-soft', rules: ['self', 'ahead', 'nav', 'auto'] },
  { key: 'part', title: 'Оқушының қатысуы', hint: 'Оқушы не істей алады', icon: Users, tone: 'bg-success-soft text-success', rules: ['ask', 'hand', 'pair', 'lang'] },
  { key: 'order', title: 'Тәртіп және бақылау', hint: 'Сабақтан шығуды бақылау', icon: ShieldCheck, tone: 'bg-danger-soft text-danger', rules: ['focus'] },
];
const DEF = Object.fromEntries(RULE_DEFS.map(r => [r.key, r]));

function Switch({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick}
      className={`flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 cursor-pointer ${on ? 'justify-end bg-accent' : 'justify-start bg-text-muted/60'}`}>
      <span aria-hidden="true" className="h-5 w-5 rounded-full bg-white shadow" />
    </button>
  );
}

export function FocusRules() {
  const [p, setP] = useState<Prefs>(() => getPrefs());
  const [msg, setMsg] = useState<{ t: string; bad?: boolean } | null>(null);
  const flip = (k: K) => { setMsg(null); setP(o => ({ ...o, rules: { ...o.rules, [k]: !o.rules[k] } })); };
  const save = () => {
    try { setPrefs(p); } catch (x) { return setMsg({ t: (x as Error).message, bad: true }); }
    if (DEMO) return setMsg({ t: 'Осы құрылғыда сақталды' });
    sb.rpc('cf_save_my_prefs', { p_prefs: getPrefs() }).then(({ error }) =>
      setMsg(error ? { t: 'Осы құрылғыда сақталды, аккаунтқа сақталмады: ' + error.message, bad: true } : { t: 'Ережелер сақталды' }));
  };
  const reset = () => { setMsg({ t: 'Әдепкі ережелер қойылды. Сақтау үшін «Сақтау» басыңыз' }); setP(o => ({ ...o, rules: { ...DEFAULT_PREFS.rules } })); };

  return (
    <div className="space-y-4">
      <p className="text-text-secondary">Әр жаңа сабақ осы ережелермен басталады. Сабақ кезінде пульттен ауыстыруға болады.</p>
      <div className="grid gap-4 lg:grid-cols-3 items-start">
        {RULE_GROUPS.map(g => {
          const n = g.rules.filter(k => p.rules[k]).length;
          return (
            <Card key={g.key} className="!p-5">
              <div className="flex items-center gap-3 pb-2">
                <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${g.tone}`}><g.icon size={20} /></span>
                <span className="flex-1 min-w-0"><span className="block font-bold">{g.title}</span><span className="block text-sm text-text-muted">{g.hint}</span></span>
                <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-text-secondary">{n} / {g.rules.length}</span>
              </div>
              <ul>
                {g.rules.map(k => { const d = DEF[k]; return (
                  <li key={k} className="flex items-start gap-3 border-t border-border py-3.5">
                    <d.icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-text-muted" />
                    <span className="flex-1 min-w-0"><span className="block text-sm font-semibold">{d.name}</span><span className="mt-0.5 block text-sm text-text-muted">{d.hint}</span></span>
                    <Switch on={p.rules[k]} label={d.name} onClick={() => flip(k)} />
                  </li>); })}
              </ul>
            </Card>
          );
        })}
      </div>
      {msg && <p role={msg.bad ? 'alert' : 'status'} className={'text-sm ' + (msg.bad ? 'text-danger' : 'text-success')}>{msg.t}</p>}
      <div className="flex flex-wrap gap-2"><Button onClick={save}>Сақтау</Button><Button variant="secondary" onClick={reset}>Әдепкіге қайтару</Button></div>
      <Card className="!p-5 flex flex-wrap items-center gap-4">
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-warning-soft text-warning"><Globe size={20} /></span>
        <div className="flex-1 min-w-[16rem]"><h2 className="font-bold">Интерфейс тілі</h2><p className="text-sm text-text-muted">Мәзір мен батырмалар тілі. Сабақ тілі де бірге ауысады.</p></div>
        <LangSwitch />
      </Card>
    </div>
  );
}
