// Python string simulations of the Informatics 10 chapter 3 lectures, shown under a slide that carries `widget`:
//   { kind: 'pyindex', s? }              the string as numbered boxes (0, 1, … and -1, -2, …); s[i] and s[start:stop:step], picked one character per step
//   { kind: 'pymethods', s?, methods? }  call a method on the string, see the result as Python prints it and that s itself did not change
// Python's rules are in ./pystr.ts (checked against CPython).
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { ARGS, at, call, hits, repr, sliceIdx, type Method } from './pystr';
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
