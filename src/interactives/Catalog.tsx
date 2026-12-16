import { ArrowLeft, CloudRain, Grid3x3 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Item { to: string; title: string; icon: LucideIcon; text: string; facts: string[] }

// Add a game here and give it a hidden sub-tab (parent: 'interactives') in nav/config.ts.
const ITEMS: Item[] = [
  { to: 'tasks/jeopardy', title: 'Jeopardy', icon: Grid3x3, text: 'Тақырыптар мен ұпайлар тақтасы: команда сұрақты өзі таңдайды. Ережелерді алдын ала таңдайсыз: нұсқалар, DOUBLE, RISK, таймер. Сұрақта ән, видео немесе сурет болады.', facts: ['6 тақырыпқа дейін', 'DOUBLE · RISK', 'Ән, видео, сурет', 'Сілтемемен бөлісу'] },
  { to: 'tasks/brainrain', title: 'Brain Rain', icon: CloudRain, text: 'Интеллектуалды командалық ойын: 6 раунд, таймер, жауап бланктері, әр раунд өз ережесімен есептеледі, соңында рейтинг пен ранг.', facts: ['6 раунд · 25 сұрақ', '10 командаға дейін', 'Үлгі ойын дайын'] },
];

export function InteractivesCatalog() {
  return (
    <div className="space-y-4">
      <p className="text-text-secondary">Сыныпта проектор арқылы өткізетін ойындар. Ойынды таңдап, сұрақтарын жазыңыз да, «Ойнау» басыңыз.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map(it => (
          <li key={it.to}>
            <a href={'#' + it.to} className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-4 hover:border-accent focus-visible:border-accent">
              <span className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent-soft text-on-accent-soft"><it.icon size={26} aria-hidden="true" /></span>
                <span className="text-lg font-bold">{it.title}</span>
              </span>
              <span className="text-sm text-text-secondary">{it.text}</span>
              <span className="mt-auto flex flex-wrap gap-1.5">{it.facts.map(f => <span key={f} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-text-secondary">{f}</span>)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BackToCatalog() {
  return <a href="#tasks/interactives" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:underline"><ArrowLeft size={16} aria-hidden="true" />Интерактивтер</a>;
}
