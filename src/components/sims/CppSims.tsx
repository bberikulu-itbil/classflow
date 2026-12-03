// C++ pieces of the «Олимпиада 7» lectures, shown under a slide that carries `widget`:
//   { kind: 'cpp', code, stdin?, py? }        a small editor: C++ compiled and run on the server (edge function cf-cpp); with py: true, Python in the browser (Pyodide)
//   { kind: 'judge' }                         how a testing system checks a solution: compile, then test by test, with the verdict
//   { kind: 'cppbuild' }                      from main.cpp to a running program: preprocessor, compiler, linker, run (and where an error stops it)
//   { kind: 'intdiv', a?, b? }                integer division / and remainder %, with dots in groups; the int overflow next to long long
// Only 'cpp' uses the network (it is the compiler); the three simulations are computed in the browser.
import { useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { runCpp } from '../../utils/cpp';
import { runPy } from '../../utils/pyodide';
import { BTN, Controls, Say, box, inp, usePlayer } from './kit';

type Tf = (kk: string, ru: string, en: string) => string;
const mono = 'font-mono whitespace-pre-wrap break-words';

/* ───────────── a runnable example ───────────── */
export function CppPlay({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [code, setCode] = useState<string>(w.code || '');
  const [stdin, setStdin] = useState<string>(w.stdin || '');
  const [out, setOut] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true); setOut(null);
    const r = w.py ? await runPy(code, stdin) : (await runCpp(code, [stdin]))[0];
    setOut({ ok: r.ok, text: r.out || t('(шығыс жоқ)', '(вывода нет)', '(no output)') }); setBusy(false);
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={run} disabled={busy} className={`${BTN} bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50`}>▶ {busy ? t('Орындалуда…', 'Выполняется…', 'Running…') : t('Іске қосу', 'Запустить', 'Run')}</button>
        <button type="button" onClick={() => { setCode(w.code || ''); setStdin(w.stdin || ''); setOut(null); }} className={`${BTN} bg-slate-800 text-slate-300 hover:bg-slate-700`}>↺ {t('Бастапқы код', 'Исходный код', 'Original code')}</button>
        <span className="ml-auto text-xs text-slate-400">{w.py ? <>main.py · Python 3 · {t('браузерде орындалады', 'выполняется в браузере', 'runs in the browser')}</> : <>main.cpp · GCC 13, C++17 · {t('серверде компиляцияланады', 'компилируется на сервере', 'compiled on the server')}</>}</span>
      </div>
      <textarea aria-label={w.py ? t('Python коды', 'Код Python', 'Python code') : t('C++ коды', 'Код C++', 'C++ code')} value={code} onChange={e => setCode(e.target.value)} spellCheck={false} wrap="off"
        rows={Math.min(18, Math.max(6, code.split('\n').length + 1))} className="w-full rounded-xl border border-slate-600 bg-[#0F172A] p-3 font-mono text-sm leading-6 text-[#E2E8F5] outline-none focus:border-blue-400" />
      <label className="block text-xs text-slate-400">{w.py ? t('Кіріс (input() оқитын жолдар)', 'Ввод (строки для input())', 'Input (lines for input())') : t('Кіріс (cin оқитын мәліметтер)', 'Ввод (данные для cin)', 'Input (what cin reads)')}
        <textarea aria-label={t('Кіріс', 'Ввод', 'Input')} value={stdin} onChange={e => setStdin(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-slate-600 bg-slate-950 p-2 font-mono text-sm text-slate-100" />
      </label>
      <pre aria-live="polite" className={`min-h-[3rem] rounded-xl p-3 text-sm ${mono} ${out ? (out.ok ? 'bg-black text-emerald-300' : 'bg-black text-red-300') : 'bg-black text-slate-500'}`}>{out ? out.text : t('▶ Нәтиже осында шығады', '▶ Здесь появится результат', '▶ The output appears here')}</pre>
    </div>
  );
}

/* ───────────── the testing system ───────────── */
const TESTS = [{ in: '2 3', exp: '5' }, { in: '-4 10', exp: '6' }, { in: '2000000000 2000000000', exp: '4000000000' }];
const SOLS: { id: string; name: [string, string, string]; code: string; ce?: string; outs?: string[]; tle?: number }[] = [
  { id: 'ok', name: ['Дұрыс шешім', 'Верное решение', 'Correct'], code: 'long long a, b;\ncin >> a >> b;\ncout << a + b;', outs: ['5', '6', '4000000000'] },
  { id: 'int', name: ['int-пен', 'С int', 'With int'], code: 'int a, b;\ncin >> a >> b;\ncout << a + b;', outs: ['5', '6', '-294967296'] },
  { id: 'minus', name: ['Қате амал', 'Не та операция', 'Wrong operation'], code: 'long long a, b;\ncin >> a >> b;\ncout << a - b;', outs: ['-1', '-14', '0'] },
  { id: 'ce', name: ['; ұмытылды', 'Забыта ;', 'Missing ;'], code: 'long long a, b\ncin >> a >> b;\ncout << a + b;', ce: "error: expected initializer before 'cin'" },
  { id: 'tle', name: ['Шексіз цикл', 'Бесконечный цикл', 'Endless loop'], code: 'long long a, b;\ncin >> a >> b;\nwhile (a > 0) b++;\ncout << a + b;', outs: ['', '6'], tle: 0 },
];
const VERD = { OK: ['OK — қабылданды', 'OK — принято', 'OK — accepted'], WA: ['WA — қате жауап', 'WA — неверный ответ', 'WA — wrong answer'], TLE: ['TLE — уақыт асып кетті', 'TLE — превышено время', 'TLE — time limit'], CE: ['CE — компиляция қатесі', 'CE — ошибка компиляции', 'CE — compilation error'] } as const;

export function SimJudge({ lang }: { lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [sid, setSid] = useState('ok');
  const s = SOLS.find(x => x.id === sid)!;
  const verdict = (i: number): keyof typeof VERD => s.ce ? 'CE' : s.tle === i ? 'TLE' : s.outs![i] === TESTS[i].exp ? 'OK' : 'WA';
  const stop = s.ce ? 0 : TESTS.findIndex((_, i) => verdict(i) !== 'OK'); // the system stops at the first failed test
  const last = s.ce ? 1 : stop < 0 ? TESTS.length + 1 : stop + 2; // step 1 = compile, then one step per test, then the result
  const p = usePlayer(last);
  const shownTests = s.ce ? 0 : Math.min(p.n - 1, stop < 0 ? TESTS.length : stop + 1);
  const final = s.ce ? 'CE' : stop < 0 ? 'OK' : verdict(stop);
  const tone = (v: string) => (v === 'OK' ? 'text-emerald-300' : 'text-red-300');
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-2`}>
        <div className="text-sm text-slate-300">{t('Есеп: екі бүтін сан a және b берілген (|a|, |b| ≤ 2·10⁹). a + b қосындысын шығар.', 'Задача: даны два целых числа a и b (|a|, |b| ≤ 2·10⁹). Выведи a + b.', 'Task: two integers a and b (|a|, |b| ≤ 2·10⁹). Print a + b.')}</div>
        <div className="flex flex-wrap gap-2">{SOLS.map(x => <button key={x.id} type="button" aria-pressed={sid === x.id} onClick={() => { setSid(x.id); p.reset(); }}
          className={`${BTN} ${sid === x.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{pick(lang, x.name[0], x.name[1], x.name[2])}</button>)}</div>
        <pre className={`rounded-xl bg-[#0F172A] p-3 text-sm text-[#E2E8F5] ${mono}`}>{s.code}</pre>
      </div>
      <ol className="space-y-2">
        <li className={`rounded-xl border px-4 py-2 ${p.n >= 1 ? (s.ce ? 'border-red-400 bg-danger-soft' : 'border-emerald-500 bg-slate-900') : 'border-dashed border-slate-700 opacity-40'}`}>
          <b>1. {t('Компиляция', 'Компиляция', 'Compilation')}</b> {p.n >= 1 && (s.ce ? <span className={`block text-sm text-red-300 ${mono}`}>main.cpp:2: {s.ce}</span> : <span className="text-emerald-300">✓</span>)}
        </li>
        {TESTS.map((x, i) => {
          const on = i < shownTests, v = on ? verdict(i) : null;
          return <li key={i} className={`grid gap-1 rounded-xl border px-4 py-2 sm:grid-cols-4 ${on ? (v === 'OK' ? 'border-emerald-500 bg-slate-900' : 'border-red-400 bg-danger-soft') : 'border-dashed border-slate-700 opacity-40'}`}>
            <b>{t(`Тест ${i + 1}`, `Тест ${i + 1}`, `Test ${i + 1}`)}</b>
            <span className="font-mono text-sm">{t('кіріс', 'ввод', 'in')}: {x.in}</span>
            <span className="font-mono text-sm">{t('күтілген', 'ожидается', 'expected')}: {x.exp}</span>
            <span className={`font-mono text-sm ${v ? tone(v) : ''}`}>{on ? (v === 'TLE' ? '⏱ …' : `${t('шықты', 'получено', 'got')}: ${s.outs![i]}`) + `  ${v === 'OK' ? '✓' : '✗ ' + v}` : '…'}</span>
          </li>;
        })}
      </ol>
      <Controls p={p} max={last} lang={lang} />
      {p.n === 0 ? <Say>{t('Шешімді таңда да, «Қадам» бас: жүйе алдымен компиляциялайды, сосын тесттерді ретімен береді.', 'Выбери решение и нажми «Шаг»: система сначала компилирует, затем по очереди даёт тесты.', 'Pick a solution and press “Step”: the system compiles first, then runs the tests in order.')}</Say>
        : p.n < last ? <Say>{p.n === 1 ? t('Компиляция сәтті: енді бағдарлама әр тестпен жеке іске қосылады.', 'Компиляция прошла: теперь программа запускается на каждом тесте отдельно.', 'Compiled: now the program runs on every test separately.')
          : t('Шығыс күтілген жауаппен таңбама-таңба салыстырылады.', 'Вывод сравнивается с ожидаемым ответом символ в символ.', 'The output is compared with the expected answer character by character.')}</Say>
        : <Say tone={final === 'OK' ? 'ok' : 'bad'}>{pick(lang, VERD[final][0], VERD[final][1], VERD[final][2])}. {final === 'OK' ? t('Барлық тест өтті.', 'Все тесты пройдены.', 'All tests passed.')
          : final === 'CE' ? t('Бағдарлама іске қосылмады да: тесттердің бірде-бірі тексерілмеді.', 'Программа даже не запустилась: ни один тест не проверен.', 'The program never ran: no test was checked.')
          : t(`${stop + 1}-тестте тоқтады. Келесі тесттер берілмейді.`, `Остановилось на тесте ${stop + 1}. Дальше тесты не идут.`, `Stopped at test ${stop + 1}. Later tests are not run.`)}
          {sid === 'int' && ' ' + t('int 2 147 483 647-ден үлкен санды сыйдырмайды — long long керек.', 'int не вмещает больше 2 147 483 647 — нужен long long.', 'int cannot hold more than 2,147,483,647: use long long.')}</Say>}
    </div>
  );
}

/* ───────────── from source to a running program ───────────── */
const ERR = { none: null, semi: { at: 3, msg: "main.cpp:5:30: error: expected ';' before 'return'" }, name: { at: 3, msg: "main.cpp:5:5: error: 'Cout' was not declared in this scope" }, inc: { at: 2, msg: 'main.cpp:1:10: fatal error: iostrem: No such file or directory' } } as const;
export function SimBuild({ lang }: { lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [err, setErr] = useState<keyof typeof ERR>('none');
  const e = ERR[err];
  const max = e ? e.at : 5;
  const p = usePlayer(max);
  const src = `#include <${err === 'inc' ? 'iostrem' : 'iostream'}>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    ${err === 'name' ? 'Cout' : 'cout'} << "Salem, " << n << "!"${err === 'semi' ? '' : ';'}\n    return 0;\n}`;
  const steps: [string, string, string][] = [
    [t('Бастапқы код', 'Исходный код', 'Source code'), 'main.cpp', t('Адам оқи алатын мәтін', 'Текст, понятный человеку', 'Text a person can read')],
    [t('Препроцессор', 'Препроцессор', 'Preprocessor'), '#include → iostream', t('Кітапхананың мәтіні кодқа қосылады', 'В код вставляется текст библиотеки', 'The library text is pasted in')],
    [t('Компилятор', 'Компилятор', 'Compiler'), 'main.o  01001101…', t('Код машиналық командаларға аударылады', 'Код переводится в машинные команды', 'The code becomes machine instructions')],
    [t('Байланыстырушы (linker)', 'Компоновщик (linker)', 'Linker'), 'main.exe', t('Кітапханамен біріктіріліп, бір файл болады', 'Собирается с библиотекой в один файл', 'Joined with the library into one file')],
    [t('Іске қосу', 'Запуск', 'Run'), '7 → Salem, 7!', t('Процессор командаларды орындайды', 'Процессор выполняет команды', 'The processor runs the instructions')],
  ];
  return (
    <div className="space-y-3">
      <div className={`${box} grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]`}>
        <pre className={`rounded-xl bg-[#0F172A] p-3 text-sm text-[#E2E8F5] ${mono}`}>{src}</pre>
        <fieldset className="space-y-1 text-sm"><legend className="mb-1 text-xs font-bold uppercase text-slate-400">{t('Кодқа қате енгіз', 'Внеси ошибку', 'Add a mistake')}</legend>
          {([['none', t('Қатесіз', 'Без ошибок', 'No mistake')], ['semi', t('; ұмытылды', 'Забыта ;', 'Missing ;')], ['name', 'Cout (C ' + t('бас әріппен', 'заглавная', 'capital') + ')'], ['inc', 'iostrem']] as const).map(([k, l]) =>
            <label key={k} className="flex cursor-pointer items-center gap-2"><input type="radio" name="cppbuild-err" checked={err === k} onChange={() => { setErr(k); p.reset(); }} className="h-4 w-4" />{l}</label>)}
        </fieldset>
      </div>
      <ol className="grid gap-2 md:grid-cols-5">
        {steps.map(([h, what, d], i) => {
          const on = p.n > i, bad = !!e && i === e.at - 1 && p.n >= e.at;
          return <li key={i} className={`rounded-xl border p-3 text-sm transition ${bad ? 'border-red-400 bg-danger-soft' : on ? 'border-emerald-500 bg-slate-900' : 'border-dashed border-slate-700 opacity-40'}`}>
            <div className="text-xs font-bold uppercase text-slate-400">{i + 1}. {h}</div>
            <div className="font-mono font-bold">{on ? (bad ? '✗' : what) : '…'}</div>
            <div className="text-xs text-slate-300">{d}</div>
          </li>;
        })}
      </ol>
      <Controls p={p} max={max} lang={lang} />
      {p.n === 0 ? <Say>{t('«Қадам» бас: бағдарлама іске қосылғанша қандай жолдан өтетінін көр.', 'Нажми «Шаг»: посмотри, какой путь проходит программа до запуска.', 'Press “Step” to follow the program to the moment it runs.')}</Say>
        : e && p.n >= e.at ? <Say tone="bad"><span className={mono}>{e.msg}</span><br />{t('Компиляция тоқтады: .exe файлы жасалмады, бағдарлама іске қосылмайды. Қатенің жол нөміріне қарап түзет.', 'Компиляция остановилась: .exe не создан, программа не запустится. Смотри номер строки и исправь.', 'Compilation stopped: no .exe was made, the program will not run. Look at the line number and fix it.')}</Say>
        : p.n >= 5 ? <Say tone="ok">{t('Бағдарлама 7 санын оқып, «Salem, 7!» деп шығарды. Кодты өзгерткен сайын бұл жол басынан қайталанады.', 'Программа прочитала 7 и вывела «Salem, 7!». После каждого изменения кода путь повторяется заново.', 'The program read 7 and printed “Salem, 7!”. Every change to the code repeats the whole path.')}</Say>
        : <Say>{steps[p.n - 1][2]}.</Say>}
    </div>
  );
}

/* ───────────── integer division and overflow ───────────── */
const cdiv = (a: number, b: number) => Math.trunc(a / b); // C++ rounds toward zero
export function SimIntDiv({ w, lang }: { w: any; lang: Lang }) {
  const t: Tf = (kk, ru, en) => pick(lang, kk, ru, en);
  const [mode, setMode] = useState<'div' | 'over'>(w.mode || 'div');
  const [a, setA] = useState(String(w.a ?? 17));
  const [b, setB] = useState(String(w.b ?? 5));
  const p = usePlayer(mode === 'div' ? 3 : 2);
  const A = Number(a), B = Number(b);
  const okNum = (x: string) => /^-?\d{1,10}$/.test(x.trim());
  const ok = okNum(a) && okNum(b) && (mode === 'over' || B !== 0);
  const set = (f: (v: string) => void) => (ev: React.ChangeEvent<HTMLInputElement>) => { f(ev.target.value.replace(/[^0-9-]/g, '').slice(0, 11)); p.reset(); };
  const tab = (m: 'div' | 'over', l: string) => <button type="button" aria-pressed={mode === m} onClick={() => { setMode(m); p.reset(); if (m === 'over') { setA('50000'); setB('50000'); } else { setA('17'); setB('5'); } }}
    className={`${BTN} ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>{l}</button>;
  const q = ok && mode === 'div' ? cdiv(A, B) : 0, r = ok && mode === 'div' ? A - B * q : 0;
  const dots = ok && mode === 'div' && Math.abs(A) <= 60 && Math.abs(B) <= 60;
  const big = ok ? BigInt(a) * BigInt(b) : 0n;
  const wrapped = ok ? Number(BigInt.asIntN(32, big)) : 0;
  return (
    <div className="space-y-3">
      <div className={`${box} space-y-3`}>
        <div className="flex flex-wrap gap-2">{tab('div', t('Бөлу / және қалдық %', 'Деление / и остаток %', 'Division / and remainder %'))}{tab('over', t('int толып кетуі', 'Переполнение int', 'int overflow'))}</div>
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col text-xs text-slate-400">a<input aria-label="a" value={a} onChange={set(setA)} className={`${inp} w-40`} inputMode="numeric" /></label>
          <label className="flex flex-col text-xs text-slate-400">b<input aria-label="b" value={b} onChange={set(setB)} className={`${inp} w-40`} inputMode="numeric" /></label>
          <code className="pb-2 text-sm text-slate-400">{mode === 'div' ? 'cout << a / b << " " << a % b;' : 'cout << a * b;'}</code>
        </div>
      </div>
      {mode === 'div' && dots && (
        <div role="img" aria-label={t(`${Math.abs(A)} нүкте ${Math.abs(B)}-тен топталды`, `${Math.abs(A)} точек по группам из ${Math.abs(B)}`, `${Math.abs(A)} dots in groups of ${Math.abs(B)}`)} className="flex flex-wrap gap-2 rounded-xl border border-slate-600 bg-slate-950 p-3">
          {Array.from({ length: Math.abs(A) }, (_, i) => { const g = Math.floor(i / Math.abs(B)), full = g < Math.abs(q);
            return <span key={i} className={`h-5 w-5 rounded-full transition ${p.n === 0 ? 'bg-slate-500' : full ? (g % 2 ? 'bg-blue-400' : 'bg-blue-600') : 'bg-amber-400'} ${(i + 1) % Math.abs(B) === 0 && full ? 'mr-3' : ''}`} />; })}
        </div>
      )}
      {mode === 'div' ? (
        <ol className="grid gap-2 sm:grid-cols-3">
          {[['a / b', String(q), 'text-blue-300'], ['a % b', String(r), 'text-amber-300'], [t('тексеру', 'проверка', 'check'), `${B}·(${q}) + (${r}) = ${A}`, 'text-emerald-300']].map(([h, v, c], i) =>
            <li key={i} className={`rounded-xl border px-4 py-3 ${p.n > i ? 'border-slate-500 bg-slate-900' : 'border-dashed border-slate-700 opacity-40'}`}>
              <div className="text-xs font-bold uppercase text-slate-400">{h}</div><div className={`font-mono text-2xl font-black ${c}`}>{p.n > i && ok ? v : '…'}</div></li>)}
        </ol>
      ) : (
        <ol className="grid gap-2 sm:grid-cols-2">
          {[['int', String(wrapped), wrapped === Number(big) ? 'text-emerald-300' : 'text-red-300'], ['long long', big.toString(), 'text-emerald-300']].map(([h, v, c], i) =>
            <li key={i} className={`rounded-xl border px-4 py-3 ${p.n > i ? 'border-slate-500 bg-slate-900' : 'border-dashed border-slate-700 opacity-40'}`}>
              <div className="text-xs font-bold uppercase text-slate-400">{h} a, b; → a * b</div><div className={`font-mono text-2xl font-black ${c}`}>{p.n > i && ok ? v : '…'}</div></li>)}
        </ol>
      )}
      <Controls p={p} max={mode === 'div' ? 3 : 2} lang={lang} />
      {!ok ? <Say tone="bad">{t('Бүтін сан енгіз (b ≠ 0).', 'Введи целые числа (b ≠ 0).', 'Enter integers (b ≠ 0).')}</Say>
        : p.n === 0 ? <Say>{mode === 'div' ? t('«Қадам» бас: a нүктені b-дан топқа бөлеміз.', 'Нажми «Шаг»: делим a точек на группы по b.', 'Press “Step”: split a dots into groups of b.') : t('«Қадам» бас: бір көбейтінді екі түрлі типте.', 'Нажми «Шаг»: одно произведение в двух типах.', 'Press “Step”: one product in two types.')}</Say>
        : mode === 'div' ? <Say tone={p.n === 3 ? 'ok' : 'info'}>{p.n === 1 ? t(`Толық топ саны — бөлінді: ${A} / ${B} = ${q}. Бөлшек бөлігі тасталады.`, `Число полных групп — частное: ${A} / ${B} = ${q}. Дробная часть отбрасывается.`, `Full groups are the quotient: ${A} / ${B} = ${q}. The fraction is dropped.`)
            : p.n === 2 ? t(`Топқа кірмей қалғаны — қалдық: ${A} % ${B} = ${r}.`, `Не вошло в группы — остаток: ${A} % ${B} = ${r}.`, `What is left over is the remainder: ${A} % ${B} = ${r}.`)
            : t(`Әрқашан a = b·(a/b) + a%b. ${A < 0 ? 'Теріс санда C++ нөлге қарай дөңгелектейді, қалдықтың таңбасы a-ныкіндей.' : ''}`, `Всегда a = b·(a/b) + a%b. ${A < 0 ? 'Для отрицательных C++ округляет к нулю, знак остатка как у a.' : ''}`, `Always a = b·(a/b) + a%b. ${A < 0 ? 'For negatives C++ rounds toward zero; the remainder takes the sign of a.' : ''}`)}</Say>
        : <Say tone={p.n === 2 && wrapped !== Number(big) ? 'bad' : 'info'}>{p.n === 1 ? (wrapped === Number(big) ? t('int-ке сыйды: нәтиже дұрыс.', 'Поместилось в int: результат верный.', 'It fits in int: the result is right.') : t('int ең көбі 2 147 483 647 сақтайды. Одан асқанда сан «айналып» кетеді — қате жауап, ескертусіз!', 'int хранит максимум 2 147 483 647. Больше — число «переворачивается»: неверный ответ без предупреждения!', 'int holds at most 2,147,483,647. Beyond that the number wraps around: a wrong answer with no warning!'))
            : t('long long ±9·10¹⁸ дейін сақтайды. Олимпиадада көбейтінді үлкен болса — long long ал.', 'long long хранит до ±9·10¹⁸. На олимпиаде, если произведение большое, бери long long.', 'long long holds up to ±9·10¹⁸. In olympiads, take long long when products are large.')}</Say>}
    </div>
  );
}
