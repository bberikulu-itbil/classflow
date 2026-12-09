// The lesson rules, shared by the remote, the start dialog and the profile defaults.
import { Eye, FastForward, Hand, History, Languages, MessageCircleQuestion, Route, Users, Zap } from 'lucide-react';
import type { Rules } from '../prefs';

export const RULE_DEFS: { key: keyof Rules; icon: typeof Hand; name: string; hint: string }[] = [
  { key: 'ask', icon: MessageCircleQuestion, name: 'Сұрақ қою', hint: '«Түсінбедім»: оқушы слайдқа сұрақ жазады' },
  { key: 'hand', icon: Hand, name: 'Қол көтеру', hint: 'Өшірсеңіз, оқушыда батырма жасырылады' },
  { key: 'self', icon: Route, name: 'Өз бетімен өту', hint: 'Оқушы мұғалімсіз кез келген слайдқа өтіп, барлық тапсырманы өзі орындайды' },
  { key: 'ahead', icon: FastForward, name: 'Алға өту', hint: 'Тапсырманы бітірген оқушы келесі слайдқа өтуді сұрайды; рұқсат берсеңіз, сол слайдтың тапсырмасын бұрын орындайды' },
  { key: 'nav', icon: History, name: 'Өткенді қарау', hint: 'Оқушы өткен слайдтарды өз экранында ашады' },
  { key: 'auto', icon: Zap, name: 'Авто-тапсырма', hint: 'Тапсырма слайдына өткенде өзі ашылады; келесі слайдқа өткенде жібермегендерге 5 секунд беріледі' },
  { key: 'pair', icon: Users, name: 'Жұппен жұмыс', hint: 'Оқушы шеттегі панельден қасындағы сыныптасын қосады: жауаптар екеуіне де жазылады, журналда 👥 белгісімен көрінеді' },
  { key: 'focus', icon: Eye, name: 'Шығуды бақылау', hint: 'Оқушы сабақ бетінен басқа терезеге не қосымшаға шықса, сізге «беттен шықты» деп көрінеді, саны мен уақыты журналға жазылады. Өшірсеңіз, ештеңе жазылмайды' },
  { key: 'lang', icon: Languages, name: 'Тілді ауыстыру', hint: 'Оқушы сабақ тілін өзі ауыстырады (қаз / орыс / ағыл). Өшірсеңіз, батырма жасырылады' },
];
