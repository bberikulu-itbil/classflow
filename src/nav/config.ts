import type { LucideIcon } from 'lucide-react';
import { Award, BookOpen, ClipboardCheck, Gamepad2, DoorOpen, GraduationCap, House, Inbox, Layers, NotebookText, Presentation, Send, ShoppingCart, SlidersHorizontal, Trophy } from 'lucide-react';

export type Role = 'teacher' | 'student';

/** `to` = hash route of a screen that exists. No `to` = planned ("Жақында"), `items` says what it will hold. */
export interface Sub { key: string; label: string; icon?: LucideIcon; to?: string; items?: string[]; also?: string[] /* other route keys that belong to this tab */; parent?: string /* a screen inside another tab: no tab of its own, lights `parent` */ }
export interface Section {
  key: string; label: string; icon: LucideIcon;
  routes: string[];          // hash route keys that light this section up in the menu
  subs: Sub[];
  to?: string;               // overrides the default link of the section
  hidden?: boolean;          // not in the menu list; reached from the profile block at the bottom
}

export const ROLE_NAMES: Record<string, string> = {
  teacher: 'Мұғалім', class_teacher: 'Сынып жетекшісі', deputy: 'Директор орынбасары', admin: 'Әкімші', student: 'Оқушы',
};

export const TEACHER: Section[] = [
  { key: 'home', label: 'Басты бет', icon: House, routes: [''], subs: [] },
  { key: 'lessons', label: 'Сабақтар', icon: Presentation, routes: ['lessons', 'lesson', 'edit', 'plans', 'plan', 'kmj', 'exam'], subs: [
    { key: 'courses', label: 'Курстар', to: 'lessons/courses' },
    { key: 'modules', label: 'Модульдер', to: 'lessons/modules' },
    { key: 'timetable', label: 'Сабақ кестесі', to: 'lessons/timetable' },
    { key: 'schedule', label: 'КТП', to: 'lessons/schedule' },
  ] },
  { key: 'tasks', label: 'Тапсырмалар', icon: ClipboardCheck, routes: ['tasks', 'assign', 'review'], to: 'assign', subs: [
    { key: 'assigned', label: 'Күнделікті тапсырмалар', icon: Send, to: 'assign' },
    { key: 'interactives', label: 'Интерактивтер', icon: Gamepad2, to: 'tasks/interactives' },
    { key: 'jeopardy', label: 'Jeopardy', to: 'tasks/jeopardy', parent: 'interactives' },
    { key: 'brainrain', label: 'Brain Rain', to: 'tasks/brainrain', parent: 'interactives' },
    { key: 'queue', label: 'Тексеру кезегі', icon: Inbox, to: 'tasks/queue' },
    { key: 'summative', label: 'БЖБ / ТЖБ', icon: GraduationCap, to: 'tasks/summative' },
  ] },
  { key: 'contests', label: 'Сайыстар', icon: Trophy, routes: ['contests', 'contest'], subs: [
    { key: 'catalog', label: 'Сайыстар каталогы', icon: Trophy, to: 'contests/catalog', also: ['contest'] },
  ] },
  { key: 'rooms', label: 'Кабинет', icon: DoorOpen, routes: ['rooms'], subs: [
    { key: 'list', label: 'Кабинеттер мен жабдық', icon: DoorOpen, to: 'rooms/list' },
    { key: 'requests', label: 'Брондау', icon: Inbox, to: 'rooms/requests' },
    { key: 'wishlist', label: 'Сатып алу тізімі', icon: ShoppingCart, to: 'rooms/wishlist' },
  ] },
  { key: 'journal', label: 'Журнал', icon: NotebookText, routes: ['journal'], subs: [
    { key: 'lessons', label: 'Сабақ журналы', to: 'journal/lessons' },
    { key: 'grid', label: 'Сынып журналы', to: 'journal/grid' },
    { key: 'classes', label: 'Сыныптар', to: 'journal/classes' },
  ] },
  { key: 'vocab', label: 'Сөздігім', icon: BookOpen, routes: ['vocab'], subs: [
    { key: 'base', label: 'Терминдер базасы', to: 'vocab/base' },
    { key: 'link', label: 'Тақырыпқа байлау', to: 'vocab/link' },
    { key: 'test', label: 'Сөздік тесті', to: 'vocab/test' },
    { key: 'share', label: 'Тарату', to: 'vocab/share' },
  ] },
  { key: 'settings', label: 'Профиль және баптаулар', icon: SlidersHorizontal, routes: ['settings', 'profile'], hidden: true, subs: [
    { key: 'profile', label: 'Профиль және аккаунт', to: 'settings/profile' },
    { key: 'focus', label: 'Focus ережелері', to: 'settings/focus' },
  ] },
];

export const STUDENT: Section[] = [
  { key: 'home', label: 'Басты бет', icon: House, routes: [''], subs: [] },
  { key: 'tasks', label: 'Тапсырмалар', icon: ClipboardCheck, routes: ['tasks', 'hw'], to: 'hw', subs: [] },
  { key: 'courses', label: 'Курстарым', icon: Layers, routes: ['courses'], subs: [
    { key: 'list', label: 'Менің курстарым', to: 'courses/list' },
  ] },
  { key: 'contests', label: 'Сайыстар', icon: Trophy, routes: ['contests'], subs: [
    { key: 'catalog', label: 'Каталог', icon: Trophy, to: 'contests/catalog' },
  ] },
  { key: 'grades', label: 'Бағаларым', icon: Award, routes: ['grades'], subs: [
    { key: 'all', label: 'Бағаларым', to: 'grades/all' },
  ] },
  { key: 'vocab', label: 'Сөздігім', icon: BookOpen, routes: ['vocab'], subs: [
    { key: 'mine', label: 'Терминдерім', to: 'vocab/mine' },
    { key: 'cards', label: 'Карточкалар', to: 'vocab/cards' },
    { key: 'test', label: 'Өзін-өзі тексеру', to: 'vocab/test' },
  ] },
];

/** Duties a teacher gave this student (cf_duties): 'author' adds course authoring, 'room' adds the Rooms section. Set once after login. */
let duties: string[] = [];
export const setDuties = (d: string[]) => { duties = d; };
export const hasDuty = (d: string) => duties.includes(d);
const AUTHOR: Sub = { key: 'author', label: 'Курс жасау', to: 'courses/author', also: ['course', 'lesson', 'edit', 'preview', 'plan'] };
const forStudent = (): Section[] => [
  ...STUDENT.map(s => (s.key === 'courses' && hasDuty('author') ? { ...s, routes: [...s.routes, 'course', 'lesson', 'edit', 'preview', 'plan'], subs: [s.subs[0], AUTHOR, ...s.subs.slice(1)] } : s)),
  ...(hasDuty('room') ? TEACHER.filter(s => s.key === 'rooms') : []),
];
export const sectionsFor = (role: Role) => (role === 'teacher' ? TEACHER : forStudent());

/** First screen that really exists inside a section (undefined = the whole section is still planned). */
export const firstReady = (s: Section) => s.subs.find(x => x.to);

/** Where the menu link of a section goes. */
export const sectionTo = (s: Section) => s.to ?? firstReady(s)?.to ?? s.key;

export function activeSection(role: Role, routeKey: string) {
  return sectionsFor(role).find(s => s.routes.includes(routeKey));
}

/** The sub-tab a hash route belongs to ("assign" -> tasks/assigned, "lessons/journal" -> lessons/journal). */
export function activeSub(s: Section, routeKey: string, routeId: string) {
  const full = routeId ? `${routeKey}/${routeId}` : routeKey;
  return s.subs.find(x => x.to === full) ?? s.subs.find(x => x.to === routeKey) ?? s.subs.find(x => x.also?.includes(routeKey))
    ?? (routeKey === s.key ? s.subs.find(x => x.key === routeId) : undefined);
}
