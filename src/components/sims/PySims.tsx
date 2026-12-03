// Python string simulations of the Informatics 10 chapter 3 lectures, shown under a slide that carries `widget`:
//   { kind: 'pyindex', s? }              the string as numbered boxes (0, 1, … and -1, -2, …); s[i] and s[start:stop:step], picked one character per step
//   { kind: 'pymethods', s?, methods? }  call a method on the string, see the result as Python prints it and that s itself did not change
//   { kind: 'pyfunc', ex? }               a program with a function, one line per step: frames, local and global variables, return
//   { kind: 'pybuiltins', list?, x? }     len, sum, min, max, sorted, abs, round, pow on your numbers (Python's rules in ./pynum.ts)
//   { kind: 'pysort', algo?, list? }       bubble sort or merge sort step by step: compares, swaps, merges, counters (./pysort.ts)
//   { kind: 'pybigo', arr? }               how many steps O(n), O(n log n), O(n²), O(n³) take for n, and the maximum subarray sum in one pass
//   { kind: 'pygraph', edges?, directed? }  a graph you type as edges, drawn, with its adjacency matrix and adjacency list (./pygraph.ts)
//   { kind: 'pytraverse', algo?, edges?, start? }  DFS (call stack) or BFS (queue, distances) step by step on that graph
//   { kind: 'pydict', d?, k?, v? }         a dict as key → value rows; add, change, read, check and delete keys, with a Python console (./pydict.ts)
// Python's rules are in ./pystr.ts (checked against CPython).
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { ARGS, at, call, hits, repr, sliceIdx, type Method } from './pystr';
import * as N from './pynum';
import * as D from './pydict';
import * as S from './pysort';
import * as Gr from './pygraph';
import { BTN, Controls, Say, box, inp, usePlayer } from './kit';

type Tf = (kk: string, ru: string, en: string) => string;
const num = (x: string) => (x.trim() === '' ? null : /^-?\d{1,3}$/.test(x.trim()) ? Number(x) : NaN);

/** The string as boxes with both index rows; `on` = indices to light, `pos` = index of the current step. */
function Boxes({ s, on, cur, mark, t }: { s: string; on?: Set<number>; cur?: number; mark?: Set<number>; t: Tf }) {
  const n = s.length;
  return (
    <div role="img" aria-label={t(`«${s}» жолы, ${n} символ`, `Строка «${s}», ${n} символов`, `The string “${s}”, ${n} characters`)} className="overflow-x-auto pb-1">
      <div className="inline-grid gap-y-1" style={{ gridTemplateColumns: `repeat(${Math.max(n, 1)}, 2.6rem)` }}>
        {[...s].map((_, i) => <span key={'p' + i} className="text-center font-mono text-xs text-blue-300">{i}</span>)}
        {[...s].map((c, i) => (
          <span key={'c' + i} className={`grid h-11 place-items-center rounded-lg border-2 font-mono text-lg font-bold transition ${cur === i ? 'border-amber-400 bg-amber-400/30' : on?.has(i) ? 'border-emerald-400 bg-emerald-500/25' : mark?.has(i) ? 'border-violet-400 bg-violet-500/25' : 'border-slate-600 bg-slate-900'}`}>
            {c === ' ' ? <span className="text-slate-500">␣</span> : c}</span>))}
        {[...s].map((_, i) => <span key={'m' + i} className="text-center font-mono text-xs text-rose-300">{i - n}</span>)}
      </div>
    </div>
  );
}

/* ───────────── s[i] and s[start:stop:step] ───────────── */
export function SimIndex({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [s, setS] = useState<string>(w.s ?? 'PROGRAMMING');
  const [mode, setMode] = useState<'one' | 'slice'>('slice');
  const [i, setI] = useState('-1'), [a, setA] = useState('0'), [b, setB] = useState('7'), [c, setC] = useState('');
  const step = num(c) ?? 1, A = num(a), B = num(b), I = num(i);
  const bad = mode === 'one' ? I === null || Number.isNaN(I) : [A, B, num(c)].some(v => Number.isNaN(v as number)) || step === 0;
  const idx = !bad && mode === 'slice' ? sliceIdx(s.length, A, B, step) : [];
  const one = !bad && mode === 'one' ? at(s.length, I as number) : null;
  const p = usePlayer(mode === 'slice' ? idx.length : 1);
  const shown = mode === 'slice' ? idx.slice(0, p.n) : [];
  const expr = mode === 'one' ? `s[${i.trim()}]` : `s[${a.trim()}:${b.trim()}${c.trim() ? ':' + c.trim() : ''}]`;
  const reset = (f: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => { f(e.target.value.slice(0, 4)); p.reset(); };
  const tab = (m: 'one' | 'slice', l: string) => <button type="button" aria-pressed={mode === m} onClick={() => { setMode(m); p.reset(); }}
    className={`${BTN} ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{l}</button>;
  const field = (l: string, v: string, f: (v: string) => void, ph = '') => <label className="flex flex-col text-xs text-slate-400">{l}
    <input aria-label={l} value={v} placeholder={ph} onChange={reset(f)} className={`${inp} w-20 text-center font-mono`} inputMode="numeric" /></label>;
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <label className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><code>s =</code>
          <input aria-label={t('Жол', 'Строка', 'String')} value={s} maxLength={16} onChange={e => { setS(e.target.value); p.reset(); }} className={`${inp} w-64 font-mono`} /></label>
        <div className="flex flex-wrap gap-2">{tab('one', t('Бір символ s[i]', 'Один символ s[i]', 'One character s[i]'))}{tab('slice', t('Кесу s[start:stop:step]', 'Срез s[start:stop:step]', 'Slice s[start:stop:step]'))}</div>
        <div className="flex flex-wrap items-end gap-3">
          {mode === 'one' ? field('i', i, setI) : <>{field('start', a, setA, t('бос', 'пусто', 'empty'))}{field('stop', b, setB, t('бос', 'пусто', 'empty'))}{field('step', c, setC, '1')}</>}
          <code className="pb-2 text-lg text-amber-300">{expr}</code>
        </div>
      </div>
      <Boxes s={s} t={t} on={mode === 'one' ? new Set(one === null ? [] : [one]) : new Set(shown)} cur={mode === 'slice' && p.n > 0 && p.n <= idx.length ? idx[p.n - 1] : undefined} />
      <div className="rounded-xl bg-black p-3 font-mono text-lg" aria-live="polite">
        <span className="text-slate-500">&gt;&gt;&gt; {expr}</span><br />
        {bad ? <span className="text-red-300">{step === 0 ? 'ValueError: slice step cannot be zero' : t('Бүтін сан жаз', 'Напиши целое число', 'Type a whole number')}</span>
          : mode === 'one' ? (one === null ? <span className="text-red-300">IndexError: string index out of range</span> : <span className="text-emerald-300">{repr(s[one])}</span>)
          : <span className="text-emerald-300">{repr(shown.map(k => s[k]).join(''))}{p.n < idx.length && <span className="text-slate-500"> …</span>}</span>}
      </div>
      {mode === 'slice' && !bad && <Controls p={p} max={idx.length} lang={lang} />}
      {bad ? null : mode === 'one' ? (one === null
        ? <Say tone="bad">{t(`Индекс ${-s.length}…${s.length - 1} аралығында болуы керек. Бұл жолдың ұзындығы ${s.length}.`, `Индекс должен быть от ${-s.length} до ${s.length - 1}. Длина строки ${s.length}.`, `The index must be from ${-s.length} to ${s.length - 1}. The string has ${s.length} characters.`)}</Say>
        : <Say tone="ok">{t(`s[${I}] — ${one}-орындағы символ.${(I as number) < 0 ? ` Теріс индекс соңынан санайды: ${I} + ${s.length} = ${one}.` : ''}`, `s[${I}] — символ на месте ${one}.${(I as number) < 0 ? ` Отрицательный индекс считается с конца: ${I} + ${s.length} = ${one}.` : ''}`, `s[${I}] is the character at ${one}.${(I as number) < 0 ? ` A negative index counts from the end: ${I} + ${s.length} = ${one}.` : ''}`)}</Say>)
        : p.n === 0 ? <Say>{t('«Қадам» бас: кесу символдарды бір-бірден алады. stop орны кірмейді.', 'Нажимай «Шаг»: срез берёт символы по одному. Место stop не входит.', 'Press “Step”: the slice takes characters one by one. The stop position is not included.')}</Say>
        : p.n < idx.length ? <Say>{t(`${idx[p.n - 1]}-орын алынды. Келесі: ${idx[p.n - 1]} ${step < 0 ? '−' : '+'} ${Math.abs(step)} = ${idx[p.n]}.`, `Взято место ${idx[p.n - 1]}. Следующее: ${idx[p.n - 1]} ${step < 0 ? '−' : '+'} ${Math.abs(step)} = ${idx[p.n]}.`, `Took position ${idx[p.n - 1]}. Next: ${idx[p.n - 1]} ${step < 0 ? '−' : '+'} ${Math.abs(step)} = ${idx[p.n]}.`)}</Say>
        : <Say tone="ok">{idx.length ? t(`Дайын: ${idx.length} символ алынды. ${B === null ? 'stop бос — жолдың соңына дейін.' : `${B}-орын кірмеді.`}`, `Готово: взято ${idx.length} символов. ${B === null ? 'stop пустой — до конца строки.' : `Место ${B} не вошло.`}`, `Done: ${idx.length} characters taken. ${B === null ? 'Empty stop means up to the end.' : `Position ${B} is not included.`}`)
          : t('Бос жол шықты: start-тан бастап stop-қа қарай бірде-бір қадам жасалмады.', 'Получилась пустая строка: от start к stop нет ни одного шага.', 'An empty string: there is no step from start towards stop.')}</Say>}
    </div>
  );
}

/* ───────────── string methods ───────────── */
const SAY: Record<Method, [string, string, string]> = {
  upper: ['Барлық әріп бас әріп болды.', 'Все буквы стали заглавными.', 'Every letter became a capital.'],
  lower: ['Барлық әріп кіші әріп болды.', 'Все буквы стали строчными.', 'Every letter became small.'],
  capitalize: ['Бірінші символ бас әріп, қалғаны кіші әріп болды.', 'Первый символ заглавный, остальные строчные.', 'The first character is a capital, the rest are small.'],
  find: ['Бірінші кездескен орны. Табылмаса −1.', 'Первое место, где найдено. Не найдено — −1.', 'Where it is found first. Not found: −1.'],
  rfind: ['Соңғы кездескен орны (оңнан іздейді). Табылмаса −1.', 'Последнее место (ищет справа). Не найдено — −1.', 'Where it is found last (searches from the right). Not found: −1.'],
  startswith: ['Жол осы мәтінмен басталса True, әйтпесе False.', 'True, если строка начинается с этого текста, иначе False.', 'True if the string starts with this text, otherwise False.'],
  endswith: ['Жол осы мәтінмен аяқталса True, әйтпесе False.', 'True, если строка заканчивается этим текстом, иначе False.', 'True if the string ends with this text, otherwise False.'],
  count: ['Неше рет кездесетіні (бір-бірін баспайтын үзінділер).', 'Сколько раз встречается (без наложений).', 'How many times it occurs (without overlaps).'],
  replace: ['Әр кездесу жаңа мәтінге ауыстырылған жаңа жол.', 'Новая строка, где каждое вхождение заменено.', 'A new string with every match replaced.'],
  strip: ['Екі шетіндегі символдар алынды (бос болса — бос орындар). Ортасы өзгермейді.', 'С обоих краёв убраны символы (пусто — пробелы). Середина не меняется.', 'Characters removed from both ends (empty: spaces). The middle stays.'],
  lstrip: ['Тек сол жақтан алынды.', 'Убрано только слева.', 'Removed from the left only.'],
  rstrip: ['Тек оң жақтан алынды.', 'Убрано только справа.', 'Removed from the right only.'],
};
export function SimMethods({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const list: Method[] = w.methods || ['upper', 'lower', 'capitalize', 'find', 'startswith'];
  const [s, setS] = useState<string>(w.s ?? 'let it be, let it be');
  const [m, setM] = useState<Method>(list[0]);
  const [a, setA] = useState<string>(w.a ?? 'it'), [b, setB] = useState<string>(w.b ?? 'IT');
  const k = ARGS[m], strip = m.endsWith('strip');
  const res = call(s, m, a, b);
  const args = k === 0 ? '' : strip && !a ? '' : k === 1 ? repr(a) : `${repr(a)}, ${repr(b)}`;
  const marks = new Set<number>(m === 'find' || m === 'rfind' ? (typeof res === 'number' && res >= 0 && a ? Array.from({ length: a.length }, (_, j) => res + j) : [])
    : m === 'count' || m === 'replace' ? (a ? hits(s, a).flatMap(h => Array.from({ length: a.length }, (_, j) => h + j)) : [])
    : m === 'startswith' && res ? Array.from({ length: a.length }, (_, j) => j) : m === 'endswith' && res ? Array.from({ length: a.length }, (_, j) => s.length - a.length + j) : []);
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <label className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><code>s =</code>
          <input aria-label={t('Жол', 'Строка', 'String')} value={s} maxLength={24} onChange={e => setS(e.target.value)} className={`${inp} w-72 font-mono`} /></label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('Әдіс', 'Метод', 'Method')}>
          {list.map(x => <button key={x} type="button" aria-pressed={m === x} onClick={() => setM(x)} className={`${BTN} font-mono ${m === x ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>.{x}()</button>)}
        </div>
        {k > 0 && <div className="flex flex-wrap gap-3">
          <label className="flex flex-col text-xs text-slate-400">{m === 'replace' ? 'old' : strip ? 'chars' : m.endsWith('with') ? (m === 'startswith' ? 'prefix' : 'suffix') : 'sub'}
            <input aria-label="arg 1" value={a} maxLength={12} onChange={e => setA(e.target.value)} className={`${inp} w-36 font-mono`} placeholder={strip ? t('бос = бос орын', 'пусто = пробелы', 'empty = spaces') : ''} /></label>
          {k > 1 && <label className="flex flex-col text-xs text-slate-400">new<input aria-label="arg 2" value={b} maxLength={12} onChange={e => setB(e.target.value)} className={`${inp} w-36 font-mono`} /></label>}
        </div>}
      </div>
      <Boxes s={s} t={t} mark={marks} />
      <div className="rounded-xl bg-black p-3 font-mono text-lg" aria-live="polite">
        <span className="text-slate-500">&gt;&gt;&gt; s.{m}({args})</span><br /><span className="text-emerald-300">{repr(res)}</span><br />
        <span className="text-slate-500">&gt;&gt;&gt; s</span><br /><span className="text-slate-300">{repr(s)}</span>
      </div>
      <Say tone="info">{pick(lang, SAY[m][0], SAY[m][1], SAY[m][2])} {typeof res === 'string' ? t('s өзгерген жоқ: әдіс жаңа жол қайтарады, оны айнымалыға сақта.', 's не изменилась: метод возвращает новую строку, сохрани её в переменную.', 's did not change: the method returns a new string, keep it in a variable.') : ''}</Say>
    </div>
  );
}

/* ───────────── 3.4: what happens when a function is called ───────────── */
// { kind: 'pyfunc', ex? }: three programs ('call' with two calls and return, 'scope' local vs global, 'print' print vs return),
// run one line per step: the current line, each function's own variables (its frame), what is returned and what is printed.
type Frame = { name: string; vars: [string, string][] };
type Step = { line: number; frames: Frame[]; out: string[]; ret?: string; say: [string, string, string] };
const fn = '<function>';
function traceCall(w: number, h: number): { code: string[]; steps: Step[] } {
  const a = w * h, b = a * 2;
  const g = (v: [string, string][]): Frame => ({ name: 'global', vars: [['area', fn], ...v] });
  return {
    code: ['def area(w, h):', '    s = w * h', '    return s', '', `a = area(${w}, ${h})`, 'b = area(a, 2)', 'print(a, b)'],
    steps: [
      { line: 1, frames: [g([])], out: [], say: ['def функцияны жасайды, бірақ орындамайды: global ішінде тек area атауы пайда болды.', 'def создаёт функцию, но не выполняет её: в global появилось только имя area.', 'def makes the function but does not run it: only the name area appears in global.'] },
      { line: 5, frames: [g([]), { name: 'area', vars: [['w', String(w)], ['h', String(h)]] }], out: [], say: [`Шақыру: аргументтер ${w} және ${h} параметрлерге (w, h) жазылды. Функцияның өз жиегі ашылды.`, `Вызов: аргументы ${w} и ${h} записаны в параметры (w, h). Открылся свой кадр функции.`, `A call: the arguments ${w} and ${h} go into the parameters (w, h). The function gets its own frame.`] },
      { line: 2, frames: [g([]), { name: 'area', vars: [['w', String(w)], ['h', String(h)], ['s', String(a)]] }], out: [], say: [`s = ${w} * ${h} = ${a}. s — жергілікті айнымалы, ол тек area ішінде бар.`, `s = ${w} * ${h} = ${a}. s — локальная переменная, она есть только внутри area.`, `s = ${w} * ${h} = ${a}. s is local: it exists only inside area.`] },
      { line: 3, frames: [g([]), { name: 'area', vars: [['w', String(w)], ['h', String(h)], ['s', String(a)]] }], out: [], ret: String(a), say: [`return ${a}: мән шақырылған жерге қайтады, функцияның жиегі жабылады.`, `return ${a}: значение возвращается туда, откуда вызвали; кадр функции закрывается.`, `return ${a}: the value goes back to where the call was; the function's frame closes.`] },
      { line: 5, frames: [g([['a', String(a)]])], out: [], say: [`a = ${a}. w, h, s жойылды — олар енді жоқ.`, `a = ${a}. w, h, s исчезли — их больше нет.`, `a = ${a}. w, h and s are gone.`] },
      { line: 6, frames: [g([['a', String(a)]]), { name: 'area', vars: [['w', String(a)], ['h', '2']] }], out: [], say: ['Сол функция қайта шақырылды, бұл жолы басқа аргументтермен. Жаңа жиек, жаңа w мен h.', 'Та же функция вызвана снова, теперь с другими аргументами. Новый кадр, новые w и h.', 'The same function is called again with other arguments: a new frame, new w and h.'] },
      { line: 2, frames: [g([['a', String(a)]]), { name: 'area', vars: [['w', String(a)], ['h', '2'], ['s', String(b)]] }], out: [], say: [`s = ${a} * 2 = ${b}.`, `s = ${a} * 2 = ${b}.`, `s = ${a} * 2 = ${b}.`] },
      { line: 3, frames: [g([['a', String(a)]]), { name: 'area', vars: [['w', String(a)], ['h', '2'], ['s', String(b)]] }], out: [], ret: String(b), say: [`return ${b}.`, `return ${b}.`, `return ${b}.`] },
      { line: 6, frames: [g([['a', String(a)], ['b', String(b)]])], out: [], say: [`b = ${b}. Бір рет жазылған функция екі рет жұмыс істеді.`, `b = ${b}. Функция, написанная один раз, сработала дважды.`, `b = ${b}. A function written once worked twice.`] },
      { line: 7, frames: [g([['a', String(a)], ['b', String(b)]])], out: [`${a} ${b}`], say: ['print шығарады. Бағдарлама бітті.', 'print выводит. Программа закончилась.', 'print prints. The program has ended.'] },
    ],
  };
}
const SCOPE = { code: ['total = 0', 'def add(x, y):', '    total = x + y', '    return total', '', 'add(10, 20)', 'print(total)'], steps: [
  { line: 1, frames: [{ name: 'global', vars: [['total', '0']] }], out: [], say: ['Глобал айнымалы total = 0.', 'Глобальная переменная total = 0.', 'A global variable total = 0.'] },
  { line: 2, frames: [{ name: 'global', vars: [['total', '0'], ['add', fn]] }], out: [], say: ['add функциясы жасалды.', 'Создана функция add.', 'The function add is made.'] },
  { line: 6, frames: [{ name: 'global', vars: [['total', '0'], ['add', fn]] }, { name: 'add', vars: [['x', '10'], ['y', '20']] }], out: [], say: ['add(10, 20): x = 10, y = 20.', 'add(10, 20): x = 10, y = 20.', 'add(10, 20): x = 10, y = 20.'] },
  { line: 3, frames: [{ name: 'global', vars: [['total', '0'], ['add', fn]] }, { name: 'add', vars: [['x', '10'], ['y', '20'], ['total', '30']] }], out: [], say: ['Функция ішінде total = 30 — бұл ЖАҢА, жергілікті total. Глобал total әлі 0.', 'Внутри функции total = 30 — это НОВАЯ, локальная total. Глобальная total всё ещё 0.', 'Inside the function total = 30 is a NEW, local total. The global total is still 0.'] },
  { line: 4, frames: [{ name: 'global', vars: [['total', '0'], ['add', fn]] }, { name: 'add', vars: [['x', '10'], ['y', '20'], ['total', '30']] }], out: [], ret: '30', say: ['30 қайтарылды, бірақ оны ешкім айнымалыға жазбады — мән жоғалды.', '30 возвращено, но никто не записал его в переменную — значение потеряно.', '30 is returned, but nobody stores it — the value is lost.'] },
  { line: 7, frames: [{ name: 'global', vars: [['total', '0'], ['add', fn]] }], out: ['0'], say: ['print(total) → 0. Дұрысы: total = add(10, 20).', 'print(total) → 0. Правильно: total = add(10, 20).', 'print(total) → 0. The fix: total = add(10, 20).'] },
] as Step[] };
const PRINT = { code: ['def double(n):', '    print(n * 2)', '', 'x = double(5)', 'print(x)'], steps: [
  { line: 1, frames: [{ name: 'global', vars: [['double', fn]] }], out: [], say: ['double функциясы жасалды.', 'Создана функция double.', 'The function double is made.'] },
  { line: 4, frames: [{ name: 'global', vars: [['double', fn]] }, { name: 'double', vars: [['n', '5']] }], out: [], say: ['double(5): n = 5.', 'double(5): n = 5.', 'double(5): n = 5.'] },
  { line: 2, frames: [{ name: 'global', vars: [['double', fn]] }, { name: 'double', vars: [['n', '5']] }], out: ['10'], say: ['print экранға 10 шығарады, бірақ мәнді қайтармайды.', 'print выводит 10 на экран, но ничего не возвращает.', 'print shows 10 on the screen but returns nothing.'] },
  { line: 2, frames: [{ name: 'global', vars: [['double', fn]] }, { name: 'double', vars: [['n', '5']] }], out: ['10'], ret: 'None', say: ['return жоқ, функция бітті — ол None қайтарады.', 'return нет, функция закончилась — она возвращает None.', 'No return and the function ends — it returns None.'] },
  { line: 4, frames: [{ name: 'global', vars: [['double', fn], ['x', 'None']] }], out: ['10'], say: ['x = None. Нәтиже керек болса, print емес, return жаз.', 'x = None. Если нужен результат, пиши return, а не print.', 'x = None. If you need the result, write return, not print.'] },
  { line: 5, frames: [{ name: 'global', vars: [['double', fn], ['x', 'None']] }], out: ['10', 'None'], say: ['print(x) → None.', 'print(x) → None.', 'print(x) → None.'] },
] as Step[] };

export function SimTrace({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [ex, setEx] = useState<'call' | 'scope' | 'print'>(w.ex || 'call');
  const [aw, setAw] = useState('3'), [ah, setAh] = useState('4');
  const W = Math.max(0, Math.min(99, parseInt(aw) || 0)), H = Math.max(0, Math.min(99, parseInt(ah) || 0));
  const prog = ex === 'call' ? traceCall(W, H) : ex === 'scope' ? SCOPE : PRINT;
  const p = usePlayer(prog.steps.length);
  const st = p.n ? prog.steps[p.n - 1] : null;
  const tab = (k: typeof ex, l: string) => <button type="button" aria-pressed={ex === k} onClick={() => { setEx(k); p.reset(); }} className={`${BTN} ${ex === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{l}</button>;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {tab('call', t('Шақыру және return', 'Вызов и return', 'Call and return'))}{tab('scope', t('Жергілікті / глобал', 'Локальная / глобальная', 'Local / global'))}{tab('print', t('print пе, return ба?', 'print или return?', 'print or return?'))}
        {ex === 'call' && <span className="ml-2 flex items-center gap-2 text-sm text-slate-300">area(<input aria-label="w" value={aw} onChange={e => { setAw(e.target.value.replace(/\D/g, '').slice(0, 2)); p.reset(); }} className={`${inp} w-14 text-center font-mono`} />,
          <input aria-label="h" value={ah} onChange={e => { setAh(e.target.value.replace(/\D/g, '').slice(0, 2)); p.reset(); }} className={`${inp} w-14 text-center font-mono`} />)</span>}
      </div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ol className="rounded-xl bg-[#0F172A] p-3 font-mono text-[15px] leading-7 text-[#E2E8F5]" aria-label={t('Код', 'Код', 'Code')}>
          {prog.code.map((l, i) => <li key={i} aria-current={st?.line === i + 1 ? 'step' : undefined} className={`flex gap-3 rounded px-1 ${st?.line === i + 1 ? 'bg-amber-400/25 ring-1 ring-amber-400' : ''}`}>
            <span className="w-5 select-none text-right text-slate-500">{i + 1}</span><span className="whitespace-pre">{l || ' '}</span></li>)}
        </ol>
        <div className="space-y-2">
          {(st?.frames || []).map((f, i) => (
            <div key={f.name + i} className={`rounded-xl border-2 p-2 ${f.name === 'global' ? 'border-slate-500 bg-slate-900' : 'border-violet-400 bg-violet-500/10'}`}>
              <div className="text-xs font-bold uppercase text-slate-400">{f.name === 'global' ? t('Глобал айнымалылар', 'Глобальные переменные', 'Global variables') : `${f.name}() — ${t('жергілікті', 'локальные', 'local')}`}</div>
              <div className="mt-1 flex flex-wrap gap-2">{f.vars.map(([k, v]) => <span key={k} className="rounded-lg bg-black/40 px-2 py-1 font-mono text-sm"><b className="text-blue-300">{k}</b> = <span className="text-emerald-300">{v}</span></span>)}</div>
            </div>))}
          {st?.ret && <div className="rounded-xl border-2 border-amber-400 bg-amber-400/15 p-2 font-mono text-sm">return → <b>{st.ret}</b></div>}
          <pre className="min-h-[3rem] rounded-xl bg-black p-2 text-sm text-emerald-300" aria-live="polite">{(st?.out || []).join('\n') || ' '}</pre>
        </div>
      </div>
      <Controls p={p} max={prog.steps.length} lang={lang} />
      <Say tone={p.n === prog.steps.length ? 'ok' : 'info'}>{st ? pick(lang, st.say[0], st.say[1], st.say[2]) : t('«Қадам» бас: бағдарлама жол-жолымен орындалады.', 'Нажимай «Шаг»: программа выполняется строка за строкой.', 'Press “Step”: the program runs line by line.')}</Say>
    </div>
  );
}

/* ───────────── 3.5: built-in functions ───────────── */
// { kind: 'pybuiltins', list?, x? }: a list of numbers and one number; each function shows Python's result (rules in ./pynum.ts).
export function SimBuiltins({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [txt, setTxt] = useState<string>(w.list ?? '4, 3, 5, 2.5, 7, 6');
  const [xs, setX] = useState<string>(w.x ?? '2.5');
  const [f, setF] = useState('sorted');
  const items = txt.split(',').map(s => s.trim()).filter(Boolean).map(N.parse);
  const x = N.parse(xs);
  const okList = items.length > 0 && items.length <= 12 && items.every(Boolean), list = items as N.Num[];
  const FN: Record<string, { call: string; run: () => string; say: [string, string, string]; one?: boolean }> = {
    len: { call: 'len(nums)', run: () => String(list.length), say: ['Элементтер саны.', 'Число элементов.', 'The number of items.'] },
    sum: { call: 'sum(nums)', run: () => N.repr(N.sum(list)), say: ['Барлығының қосындысы. Бір float болса, нәтиже float болады.', 'Сумма всех. Если есть хоть один float, результат float.', 'The total. One float makes the result a float.'] },
    min: { call: 'min(nums)', run: () => N.repr(N.min(list)), say: ['Ең кішісі, өз типімен.', 'Наименьший, со своим типом.', 'The smallest, with its own type.'] },
    max: { call: 'max(nums)', run: () => N.repr(N.max(list)), say: ['Ең үлкені.', 'Наибольший.', 'The largest.'] },
    sorted: { call: 'sorted(nums)', run: () => N.listRepr(N.sorted(list)), say: ['Өсу ретімен ЖАҢА тізім. nums өзгермейді.', 'НОВЫЙ список по возрастанию. nums не меняется.', 'A NEW list in ascending order. nums does not change.'] },
    rsorted: { call: 'sorted(nums, reverse=True)', run: () => N.listRepr(N.sorted(list, true)), say: ['Кему ретімен.', 'По убыванию.', 'In descending order.'] },
    abs: { one: true, call: `abs(${xs.trim()})`, run: () => N.repr(N.abs(x!)), say: ['Модулі: таңбасыз.', 'Модуль: без знака.', 'The absolute value: no sign.'] },
    round: { one: true, call: `round(${xs.trim()})`, run: () => N.repr(N.round(x!)), say: ['Бүтінге дейін. Дәл жартысы ЖҰП санға қарай: round(2.5) = 2, round(3.5) = 4.', 'До целого. Ровно половина — к ЧЁТНОМУ: round(2.5) = 2, round(3.5) = 4.', 'To a whole number. An exact half goes to the EVEN one: round(2.5) = 2, round(3.5) = 4.'] },
    round1: { one: true, call: `round(${xs.trim()}, 1)`, run: () => N.repr(N.round(x!, 1)), say: ['Үтірден кейін 1 таңба. Нәтиже float.', '1 знак после запятой. Результат float.', 'One digit after the point. The result is a float.'] },
    pow: { one: true, call: `pow(${xs.trim()}, 2)`, run: () => N.repr(N.pow(x!, N.int(2))), say: ['Дәреже: pow(x, 2) = x ** 2.', 'Степень: pow(x, 2) = x ** 2.', 'A power: pow(x, 2) = x ** 2.'] },
  };
  const cur = FN[f], ready = cur.one ? !!x : okList;
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <label className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><code>nums = [</code>
          <input aria-label={t('Тізім', 'Список', 'List')} value={txt} onChange={e => setTxt(e.target.value.slice(0, 60))} className={`${inp} w-72 font-mono`} /><code>]</code></label>
        <label className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><code>x =</code>
          <input aria-label="x" value={xs} onChange={e => setX(e.target.value.slice(0, 12))} className={`${inp} w-32 font-mono`} /></label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('Функция', 'Функция', 'Function')}>
          {Object.entries(FN).map(([k, v]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)} className={`${BTN} font-mono ${f === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{v.call.replace(/\(.*$/, '')}{k === 'rsorted' ? '↓' : k === 'round1' ? '(…, 1)' : ''}</button>)}
        </div>
      </div>
      <div className="rounded-xl bg-black p-3 font-mono text-lg" aria-live="polite">
        <span className="text-slate-500">&gt;&gt;&gt; {cur.call}</span><br />
        {ready ? <span className="text-emerald-300">{cur.run()}</span> : <span className="text-red-300">{cur.one ? t('x — сан болуы керек', 'x должно быть числом', 'x must be a number') : t('Тізімге үтірмен бөлінген 1–12 сан жаз', 'Впиши 1–12 чисел через запятую', 'Type 1–12 numbers separated by commas')}</span>}
        {!cur.one && okList && <><br /><span className="text-slate-500">&gt;&gt;&gt; nums</span><br /><span className="text-slate-300">{N.listRepr(list)}</span></>}
      </div>
      <Say tone="info">{pick(lang, cur.say[0], cur.say[1], cur.say[2])}</Say>
    </div>
  );
}

/* ───────────── 3.6: dict ───────────── */
// { kind: 'pydict', d?: [key, value][], k?, v? }: every button runs one line on d; the console keeps the last lines, the table lights the key it touched.
const DSAY: Record<D.Op, [string, string, string]> = {
  item: ['d[кілт] — мәнді кілт бойынша алу. Кілт жоқ болса — KeyError.', 'd[ключ] — значение по ключу. Нет ключа — KeyError.', 'd[key] gets the value by its key. No such key: KeyError.'],
  set: ['Кілт бар болса — мәні ауысады, жоқ болса — соңына жаңа жұп қосылады.', 'Ключ есть — значение меняется, нет — в конец добавляется новая пара.', 'If the key exists its value changes; if not, a new pair is added at the end.'],
  in: ['in тек КІЛТТЕРДЕН іздейді, мәндерден емес.', 'in ищет только среди КЛЮЧЕЙ, не среди значений.', 'in looks only at the KEYS, not at the values.'],
  get: ['get кілт жоқ болса қате бермейді, None қайтарады.', 'get не падает, если ключа нет: возвращает None.', 'get does not fail when the key is missing: it returns None.'],
  getd: ['get(кілт, әдепкі) — кілт жоқ болса екінші аргумент қайтады.', 'get(ключ, по умолчанию) — если ключа нет, вернётся второй аргумент.', 'get(key, default) returns the second argument when the key is missing.'],
  del: ['del жұпты өшіреді. Кілт жоқ болса — KeyError.', 'del удаляет пару. Нет ключа — KeyError.', 'del removes the pair. No such key: KeyError.'],
  pop: ['pop жұпты өшіріп, оның мәнін қайтарады.', 'pop удаляет пару и возвращает её значение.', 'pop removes the pair and returns its value.'],
  keys: ['Барлық кілт, қосылған ретімен.', 'Все ключи в порядке добавления.', 'All the keys, in the order they were added.'],
  values: ['Барлық мән.', 'Все значения.', 'All the values.'],
  items: ['(кілт, мән) жұптары: for k, v in d.items() циклында қолданылады.', 'Пары (ключ, значение): для цикла for k, v in d.items().', '(key, value) pairs, for a loop: for k, v in d.items().'],
  len: ['Жұптар саны.', 'Число пар.', 'The number of pairs.'],
};
export function SimDict({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const start: D.Dict = w.d ?? [['Kazakhstan', 'Astana'], ['USA', 'Washington']];
  const [d, setD] = useState<D.Dict>(start);
  const [ks, setK] = useState<string>(w.k ?? 'Japan'), [vs, setV] = useState<string>(w.v ?? 'Tokyo');
  const [log, setLog] = useState<{ line: string; out: string | null; err?: boolean }[]>([]);
  const [last, setLast] = useState<{ op: D.Op; hit?: number } | null>(null);
  const go = (op: D.Op) => {
    const k = D.val(ks), v = D.val(vs), r = D.run(d, op, k, v);
    setD(r.d); setLast({ op, hit: r.hit }); setLog(l => [...l, { line: D.code(op, k, v), out: r.out, err: r.err }].slice(-6));
  };
  const reset = () => { setD(start); setLog([]); setLast(null); };
  const needK = (op: D.Op) => !['keys', 'values', 'items', 'len'].includes(op);
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <div className="flex flex-wrap gap-3">
          <label className="flex flex-col text-xs text-slate-400">{t('кілт', 'ключ', 'key')}<input aria-label={t('Кілт', 'Ключ', 'Key')} value={ks} maxLength={14} onChange={e => setK(e.target.value)} className={`${inp} w-40 font-mono`} /></label>
          <label className="flex flex-col text-xs text-slate-400">{t('мән', 'значение', 'value')}<input aria-label={t('Мән', 'Значение', 'Value')} value={vs} maxLength={14} onChange={e => setV(e.target.value)} className={`${inp} w-40 font-mono`} /></label>
          <button type="button" onClick={reset} className={`${BTN} self-end bg-slate-800 text-slate-300 hover:bg-slate-700`}>↺ {t('Басынан', 'Сначала', 'Reset')}</button>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('Әрекет', 'Действие', 'Action')}>
          {D.OPS.map(op => <button key={op} type="button" onClick={() => go(op)} disabled={needK(op) && !ks.trim()} className={`${BTN} font-mono ${last?.op === op ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} disabled:opacity-40`}>{D.code(op, D.val(ks || 'k'), D.val(vs || 'v'))}</button>)}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <table className="w-full overflow-hidden rounded-xl text-left font-mono text-lg" aria-label="d">
          <thead><tr className="bg-slate-800 text-xs uppercase text-slate-400"><th className="px-3 py-2">{t('кілт', 'ключ', 'key')}</th><th className="px-3 py-2">{t('мән', 'значение', 'value')}</th></tr></thead>
          <tbody>{d.length ? d.map(([k, v], i) => <tr key={i} className={last?.hit === i ? 'bg-emerald-500/20' : 'bg-slate-900'}>
            <td className="border-t border-slate-700 px-3 py-2 text-sky-300">{repr(k)}</td><td className="border-t border-slate-700 px-3 py-2 text-slate-100">{repr(v)}</td></tr>)
            : <tr className="bg-slate-900"><td colSpan={2} className="px-3 py-2 text-slate-500">{'{}'} — {t('бос сөздік', 'пустой словарь', 'an empty dict')}</td></tr>}</tbody>
        </table>
        <div className="rounded-xl bg-black p-3 font-mono text-base" aria-live="polite">
          <span className="text-slate-500">d = {D.dictRepr(start)}</span>
          {log.map((x, i) => <div key={i}><span className="text-slate-400">&gt;&gt;&gt; {x.line}</span>{x.out !== null && <><br /><span className={x.err ? 'text-red-300' : 'text-emerald-300'}>{x.out}</span></>}</div>)}
        </div>
      </div>
      <Say tone={log.at(-1)?.err ? 'warn' : 'info'}>{last ? pick(lang, ...DSAY[last.op]) : t('Кілт пен мән жаз да, батырманы бас. Мысалы, d[...] = ... жаңа жұп қосады.', 'Впиши ключ и значение и нажми кнопку. Например, d[...] = ... добавит новую пару.', 'Type a key and a value and press a button. For example, d[...] = ... adds a new pair.')}</Say>
    </div>
  );
}

/* ───────────── 3.9: bubble sort and merge sort ───────────── */
const nums = (txt: string) => { const xs = txt.split(/[\s,]+/).filter(Boolean).map(Number); return xs.length >= 2 && xs.length <= 10 && xs.every(x => Number.isInteger(x) && Math.abs(x) < 1000) ? xs : null; };
export function SimSort({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [algo, setAlgo] = useState<'bubble' | 'merge'>(w.algo || 'bubble');
  const [txt, setTxt] = useState<string>(w.list ?? '19, 2, 31, 45, 6, 11, 121, 27');
  const xs = nums(txt) ?? [5, 1, 4, 2, 8];
  const bs = S.bubble(xs), ms = S.merge(xs), max = algo === 'bubble' ? bs.length : ms.length;
  const p = usePlayer(max, 0, 900);
  const b = algo === 'bubble' && p.n ? bs[p.n - 1] : null, m = algo === 'merge' && p.n ? ms[p.n - 1] : null;
  const a = b?.a ?? m?.a ?? xs;
  const tab = (k: typeof algo, l: string) => <button type="button" aria-pressed={algo === k} onClick={() => { setAlgo(k); p.reset(); }} className={`${BTN} ${algo === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{l}</button>;
  const cell = (i: number) => b ? (i === b.j || i === b.j + 1 ? (b.swap ? 'border-amber-400 bg-amber-400/25' : 'border-sky-400 bg-sky-400/20') : i >= b.done ? 'border-emerald-500 bg-emerald-500/20' : 'border-slate-600 bg-slate-900')
    : m ? (i >= m.lo && i < m.hi ? 'border-violet-400 bg-violet-500/20' : 'border-slate-600 bg-slate-900') : 'border-slate-600 bg-slate-900';
  const hiMax = Math.max(...xs.map(Math.abs), 1);
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-2`}>
        {tab('bubble', 'Bubble sort')}{tab('merge', 'Merge sort')}
        <label className="ml-2 flex items-center gap-2 text-sm text-slate-300"><code>list =</code>
          <input aria-label={t('Тізім', 'Список', 'List')} value={txt} onChange={e => { setTxt(e.target.value.slice(0, 50)); p.reset(); }} className={`${inp} w-72 font-mono ${nums(txt) ? '' : 'border-red-400'}`} /></label>
      </div>
      <div className="flex items-end justify-center gap-2" aria-label={L(a)}>
        {a.map((x, i) => <div key={i} className="flex w-14 flex-col items-center gap-1">
          <div className="w-full rounded-t-md bg-blue-500/60" style={{ height: `${8 + 80 * Math.abs(x) / hiMax}px` }} />
          <div className={`w-full rounded-lg border-2 py-2 text-center font-mono text-lg font-bold ${cell(i)}`}>{x}</div>
          <div className="font-mono text-xs text-slate-500">{i}</div></div>)}
      </div>
      <Controls p={p} max={max} lang={lang} />
      <div className="grid gap-2 md:grid-cols-2">
        <div className="rounded-xl bg-black p-3 font-mono text-sm text-slate-300" aria-live="polite">
          {b && <>{t('өту', 'проход', 'pass')} i = {b.i}, j = {b.j}: list[{b.j}] &gt; list[{b.j + 1}]: {b.a[b.swap ? b.j + 1 : b.j]} &gt; {b.a[b.swap ? b.j : b.j + 1]} → <b className={b.swap ? 'text-amber-300' : 'text-sky-300'}>{b.swap ? 'True: swap' : 'False'}</b></>}
          {m && <>{L(m.left)} {L(m.right)} → <b className="text-violet-300">{L(m.res)}</b></>}
          {!b && !m && <span className="text-slate-500">list = {L(xs)}</span>}
        </div>
        <div className="flex gap-2 font-mono text-sm">
          <span className="rounded-xl bg-slate-800 px-3 py-2">{t('салыстыру', 'сравнений', 'comparisons')}: <b className="text-sky-300">{b?.comps ?? m?.comps ?? 0}</b></span>
          {algo === 'bubble' && <span className="rounded-xl bg-slate-800 px-3 py-2">{t('алмастыру', 'обменов', 'swaps')}: <b className="text-amber-300">{b?.swaps ?? 0}</b></span>}
        </div>
      </div>
      <Say tone={p.n === max ? 'ok' : 'info'}>{p.n === max ? t(`Сұрыпталды. Салыстыру саны: ${algo === 'bubble' ? bs.at(-1)!.comps : ms.at(-1)?.comps ?? 0}.`, `Отсортировано. Сравнений: ${algo === 'bubble' ? bs.at(-1)!.comps : ms.at(-1)?.comps ?? 0}.`, `Sorted. Comparisons: ${algo === 'bubble' ? bs.at(-1)!.comps : ms.at(-1)?.comps ?? 0}.`)
        : algo === 'bubble' ? t('Көрші екі сан салыстырылады: сол жақтағысы үлкен болса, орын ауыстырады. Әр өтуден кейін ең үлкені соңына «қалқып» шығады (жасыл).', 'Сравниваются два соседа: если левый больше, они меняются местами. После каждого прохода наибольший «всплывает» в конец (зелёный).', 'Two neighbours are compared and swapped if the left one is bigger. After each pass the largest “bubbles up” to the end (green).')
        : t('Тізім екіге бөлінеді, әр жартысы сұрыпталады, сосын екі сұрыпталған тізім бір-бірімен біріктіріледі (күлгін аймақ).', 'Список делится пополам, каждая половина сортируется, потом два отсортированных списка сливаются (фиолетовая область).', 'The list is split in half, each half is sorted, then the two sorted lists are merged (the violet area).')}</Say>
    </div>
  );
}
const L = S.L;

/* ───────────── 3.10: how fast is fast ───────────── */
const fmt = (x: number) => x >= 1e15 ? x.toExponential(1).replace('e+', '·10^') : Math.round(x).toLocaleString('en-US').replace(/,/g, ' ');
const secs = (x: number, t: Tf) => { const s = x / 1e7; return s < 0.01 ? '< 0.01 s' : s < 60 ? `${s.toFixed(2)} s` : s < 3600 ? `${(s / 60).toFixed(0)} min` : s < 86400 * 2 ? `${(s / 3600).toFixed(0)} h` : s < 3.15e7 * 2 ? `${(s / 86400).toFixed(0)} ${t('күн', 'дн.', 'days')}` : `${fmt(s / 3.15e7)} ${t('жыл', 'лет', 'years')}`; };
export function SimBigO({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [e, setE] = useState(3);
  const n = 10 ** e, o = S.ops(n);
  const rows: [string, number, string][] = [['O(n)', o.n1, 'bg-emerald-500'], ['O(n log n)', o.nlog, 'bg-sky-500'], ['O(n²)', o.n2, 'bg-amber-500'], ['O(n³)', o.n3, 'bg-red-500']];
  const top = Math.log10(Math.max(o.n3, 10));
  const [txt, setTxt] = useState<string>(w.arr ?? '-1, 2, 4, -3, 5, 2, -5, 2');
  const arr = txt.split(/[\s,]+/).filter(Boolean).map(Number).filter(x => Number.isInteger(x)).slice(0, 12);
  const ks = S.kadane(arr);
  const p = usePlayer(ks.length, 0, 900);
  const k = p.n ? ks[p.n - 1] : null;
  return (
    <div className="space-y-4">
      <div className={`${box} space-y-3`}>
        <label className="flex flex-wrap items-center gap-3 text-sm text-slate-300">n = <b className="font-mono text-xl text-slate-100">10<sup>{e}</sup></b>
          <input type="range" min={1} max={7} value={e} onChange={x => setE(+x.target.value)} aria-label="n" className="w-64" /></label>
        <table className="w-full font-mono text-sm"><tbody>
          {rows.map(([name, v, c]) => <tr key={name}><td className="w-28 py-1 font-bold">{name}</td>
            <td className="py-1"><div className={`h-5 rounded ${c}`} style={{ width: `${Math.max(1, 100 * Math.log10(Math.max(v, 1)) / top)}%` }} /></td>
            <td className="w-44 py-1 text-right">{fmt(v)}</td><td className={`w-28 py-1 text-right ${v / 1e7 > 5 ? 'text-red-300' : 'text-emerald-300'}`}>{secs(v, t)}</td></tr>)}
        </tbody></table>
        <p className="text-xs text-slate-400">{t('Жолақ ұзындығы — қадам санының логарифмі. Уақыт: Python секундына шамамен 10 млн қарапайым қадам жасайды деп алынды; 5 секундтан асса — қызыл (тесттер 6 секунд күтеді).', 'Длина полосы — логарифм числа шагов. Время: считаем, что Python делает около 10 млн простых шагов в секунду; больше 5 секунд — красным (тесты ждут 6 секунд).', 'Bar length is the logarithm of the step count. Time assumes Python does about 10 million simple steps a second; over 5 seconds is red (the tests wait 6 seconds).')}</p>
      </div>
      <div className={`${box} space-y-3`}>
        <label className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><code>arr =</code>
          <input aria-label="arr" value={txt} onChange={x => { setTxt(x.target.value.slice(0, 60)); p.reset(); }} className={`${inp} w-80 font-mono`} /></label>
        <div className="flex flex-wrap gap-1">{arr.map((x, i) => <div key={i} className={`w-12 rounded-lg border-2 py-2 text-center font-mono font-bold ${k && i === k.k ? 'border-amber-400 bg-amber-400/25' : k && k.bestTo >= 0 && i >= k.bestFrom && i <= k.bestTo ? 'border-emerald-500 bg-emerald-500/20' : 'border-slate-600 bg-slate-900'}`}>{x}</div>)}</div>
        <Controls p={p} max={ks.length} lang={lang} />
        <div className="rounded-xl bg-black p-3 font-mono text-sm" aria-live="polite">{k ? <>k = {k.k}: s = max({arr[k.k]}, s + {arr[k.k]}) = <b className="text-amber-300">{k.s}</b>, best = <b className="text-emerald-300">{k.best}</b></> : <span className="text-slate-500">s = 0, best = 0</span>}</div>
        <Say tone={p.n === ks.length && ks.length ? 'ok' : 'info'}>{t('s — k-да аяқталатын ең жақсы қосынды: алдыңғыны жалғастырамыз ба, әлде осы саннан қайта бастаймыз ба. Бір өту — O(n).', 's — лучшая сумма, заканчивающаяся на k: продолжить прошлую или начать заново с этого числа. Один проход — O(n).', 's is the best sum ending at k: continue the previous one or start again from this number. One pass: O(n).')}</Say>
      </div>
    </div>
  );
}

/* ───────────── 3.11–3.13: graphs ───────────── */
const POS: [number, number][] = [[60, 45], [60, 215], [180, 130], [300, 45], [300, 215], [420, 130], [540, 45], [540, 215]];
function GraphPic({ g, fill, label, t }: { g: Gr.G; fill?: (v: number) => string; label?: (v: number) => string | null; t: Tf }) {
  return (
    <svg viewBox="0 0 600 260" className="w-full max-w-xl" role="img" aria-label={t('Граф', 'Граф', 'Graph')}>
      <defs><marker id="gar" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#94A3B8" /></marker></defs>
      {g.edges.map(([u, v], i) => { const [x1, y1] = POS[u], [x2, y2] = POS[v], d = Math.hypot(x2 - x1, y2 - y1) || 1, k = 26 / d;
        return <line key={i} x1={x1 + (x2 - x1) * k} y1={y1 + (y2 - y1) * k} x2={x2 - (x2 - x1) * k} y2={y2 - (y2 - y1) * k} stroke="#94A3B8" strokeWidth={3} markerEnd={g.directed ? 'url(#gar)' : undefined} />; })}
      {Array.from({ length: g.n }, (_, v) => <g key={v}>
        <circle cx={POS[v][0]} cy={POS[v][1]} r={22} fill={fill ? fill(v) : '#2563EB'} stroke="#0F172A" strokeWidth={2} />
        <text x={POS[v][0]} y={POS[v][1] + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill="#fff">{v}</text>
        {label?.(v) != null && <text x={POS[v][0] + 26} y={POS[v][1] - 18} fontSize={15} fontWeight={800} fill="#FCD34D">{label(v)}</text>}</g>)}
    </svg>
  );
}
const DEF_EDGES = '0-1, 0-2, 0-3, 1-2, 2-4';
export function SimGraph({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [txt, setTxt] = useState<string>(w.edges ?? DEF_EDGES);
  const [dir, setDir] = useState<boolean>(!!w.directed);
  const [sel, setSel] = useState<number | null>(null);
  const g = Gr.parse(txt, dir) ?? Gr.parse(DEF_EDGES, dir)!, ok = !!Gr.parse(txt, dir), mx = Gr.matrix(g);
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-3`}>
        <label className="flex items-center gap-2 text-sm text-slate-300">{t('Қабырғалар', 'Рёбра', 'Edges')}
          <input aria-label={t('Қабырғалар', 'Рёбра', 'Edges')} value={txt} onChange={e => { setTxt(e.target.value.slice(0, 80)); setSel(null); }} className={`${inp} w-80 font-mono ${ok ? '' : 'border-red-400'}`} /></label>
        <label className="flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={dir} onChange={e => setDir(e.target.checked)} className="h-5 w-5" />{t('Бағытталған', 'Ориентированный', 'Directed')}</label>
        {!ok && <span className="text-sm text-red-300">{t('Үлгі: 0-1, 1-2 (төбелер 0–7)', 'Образец: 0-1, 1-2 (вершины 0–7)', 'Pattern: 0-1, 1-2 (vertices 0–7)')}</span>}
      </div>
      <div className="grid items-start gap-3 lg:grid-cols-2">
        <div className="rounded-xl bg-slate-900 p-2"><GraphPic g={g} t={t} fill={v => (sel === v ? '#F59E0B' : sel !== null && g.adj[sel].includes(v) ? '#059669' : '#2563EB')} /></div>
        <div className="space-y-2">
          <table className="font-mono text-base" aria-label={t('Сыбайлас матрица', 'Матрица смежности', 'Adjacency matrix')}>
            <thead><tr><th className="px-2 text-slate-500" />{mx.map((_, j) => <th key={j} className="px-2 text-sky-300">{j}</th>)}</tr></thead>
            <tbody>{mx.map((row, i) => <tr key={i}><th className="px-2 text-sky-300"><button type="button" onClick={() => setSel(sel === i ? null : i)} className={`rounded px-1 ${sel === i ? 'bg-amber-500 text-black' : ''}`} aria-pressed={sel === i}>{i}</button></th>
              {row.map((x, j) => <td key={j} className={`border border-slate-700 px-2 text-center ${x ? 'bg-blue-600/40 font-bold text-white' : 'text-slate-500'} ${sel === i ? 'outline outline-1 outline-amber-400' : ''}`}>{x}</td>)}</tr>)}</tbody>
          </table>
          <pre className="whitespace-pre-wrap rounded-xl bg-black p-3 text-sm text-emerald-300">graph = {Gr.listRepr(g)}</pre>
        </div>
      </div>
      <Say tone="info">{sel !== null ? t(`${sel} төбесінің көршілері: ${g.adj[sel].join(', ') || 'жоқ'} — матрицаның ${sel}-жолындағы 1-лер, тізімдегі graph[${sel}].`, `Соседи вершины ${sel}: ${g.adj[sel].join(', ') || 'нет'} — единицы в строке ${sel} матрицы, в списке graph[${sel}].`, `Neighbours of ${sel}: ${g.adj[sel].join(', ') || 'none'} — the 1s in row ${sel} of the matrix, graph[${sel}] in the list.`)
        : dir ? t('Бағытталған графта u→v бар болса да, v→u болмауы мүмкін: матрица енді симметриялы емес.', 'В ориентированном графе u→v не значит v→u: матрица больше не симметрична.', 'In a directed graph u→v does not mean v→u: the matrix is no longer symmetric.')
        : t('Матрицадағы төбе нөмірін бас — оның көршілері жасылға боялады.', 'Нажми номер вершины в матрице — её соседи станут зелёными.', 'Press a vertex number in the matrix: its neighbours turn green.')}</Say>
    </div>
  );
}
export function SimTraverse({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [algo, setAlgo] = useState<'dfs' | 'bfs'>(w.algo || 'dfs');
  const [txt, setTxt] = useState<string>(w.edges ?? DEF_EDGES);
  const [s0, setS0] = useState<number>(w.start ?? 0);
  const g = Gr.parse(txt) ?? Gr.parse(DEF_EDGES)!, ok = !!Gr.parse(txt), start = Math.min(s0, g.n - 1);
  const steps = algo === 'dfs' ? Gr.dfs(g, start) : Gr.bfs(g, start);
  const p = usePlayer(steps.length - 1, 0, 1100);
  const st = steps[p.n];
  const inBox = new Set(st.box), done = new Set(st.visited);
  const fill = (v: number) => (v === st.cur ? '#F59E0B' : algo === 'dfs' ? (inBox.has(v) ? '#7C3AED' : done.has(v) ? '#020617' : '#2563EB') : (done.has(v) ? '#020617' : inBox.has(v) ? '#7C3AED' : '#2563EB'));
  const tab = (k: typeof algo, l: string) => <button type="button" aria-pressed={algo === k} onClick={() => { setAlgo(k); p.reset(); }} className={`${BTN} ${algo === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{l}</button>;
  const strip = (xs: number[], name: string) => <div className="flex items-center gap-2"><span className="w-28 text-right text-xs font-bold uppercase text-slate-400">{name}</span>
    <div className="flex min-h-[2.5rem] gap-1">{xs.length ? xs.map((x, i) => <span key={i} className="w-10 rounded-lg border border-slate-500 bg-slate-900 py-1 text-center font-mono text-lg font-bold">{x}</span>) : <span className="py-1 text-slate-500">—</span>}</div></div>;
  const say = { start: t(`${start}-төбеден бастаймыз.`, `Начинаем с вершины ${start}.`, `We start from vertex ${start}.`),
    visit: t(`${st.cur} — әлі көрілмеген көрші: соған тереңдеп кіреміз (стектің үстіне).`, `${st.cur} — ещё не посещённый сосед: уходим в глубину (на вершину стека).`, `${st.cur} is an unvisited neighbour: we go deeper (onto the top of the stack).`),
    back: t(`Жаңа көрші қалмады — артқа, ${st.cur}-ге қайтамыз.`, `Новых соседей нет — возвращаемся к ${st.cur}.`, `No new neighbours: we go back to ${st.cur}.`),
    push: t(`${st.cur} кезектің басынан алынды; оның жаңа көршілері кезектің соңына қосылды.`, `${st.cur} взят из начала очереди; его новые соседи встали в конец.`, `${st.cur} left the front of the queue; its new neighbours joined the back.`),
    done: t(`Бітті. Аралау реті: ${st.visited.join(', ')}.`, `Готово. Порядок обхода: ${st.visited.join(', ')}.`, `Done. The order: ${st.visited.join(', ')}.`) }[st.say];
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-3`}>
        {tab('dfs', 'DFS')}{tab('bfs', 'BFS')}
        <input aria-label={t('Қабырғалар', 'Рёбра', 'Edges')} value={txt} onChange={e => { setTxt(e.target.value.slice(0, 80)); p.reset(); }} className={`${inp} w-72 font-mono ${ok ? '' : 'border-red-400'}`} />
        <label className="flex items-center gap-2 text-sm text-slate-300">start
          <select value={start} onChange={e => { setS0(+e.target.value); p.reset(); }} className={`${inp} w-20`}>{Array.from({ length: g.n }, (_, v) => <option key={v} value={v}>{v}</option>)}</select></label>
      </div>
      <div className="grid items-center gap-3 lg:grid-cols-2">
        <div className="rounded-xl bg-slate-900 p-2"><GraphPic g={g} t={t} fill={fill} label={algo === 'bfs' ? v => (st.dist?.[v] != null ? `d=${st.dist[v]}` : null) : undefined} /></div>
        <div className="space-y-2">{strip(st.visited, t('Көрілді', 'Посещены', 'Visited'))}{strip(algo === 'dfs' ? [...st.box].reverse() : st.box, algo === 'dfs' ? t('Стек (үсті ←)', 'Стек (верх ←)', 'Stack (top ←)') : t('Кезек (басы ←)', 'Очередь (начало ←)', 'Queue (front ←)'))}</div>
      </div>
      <Controls p={p} max={steps.length - 1} lang={lang} />
      <Say tone={st.say === 'done' ? 'ok' : 'info'}>{say}</Say>
    </div>
  );
}
