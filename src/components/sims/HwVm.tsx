// Informatics 11 chapter 3 (3.1–3.3): hypervisor layers and RAM sharing, the "new VM" wizard, resistive vs capacitive touch.
// w = { kind: 'vmstack', type?: 1 | 2 } | { kind: 'vmwizard', hostGb?: 8 } | { kind: 'touch' }. Logic: ./hw.ts.
import { useEffect, useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, usePlayer } from './kit';
import { diskOnHost, hostKeeps, ramLeft, ramZone, touches, vmPath, type Obj, type Screen } from './hw';

const on = (b: boolean) => `${BTN} ${b ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`;
const VMC = ['bg-blue-500', 'bg-violet-500', 'bg-amber-500', 'bg-pink-500'];
const num = 'w-16 rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 font-mono text-slate-100';

/* ───── 3.1 Type 1 / type 2: the path of one request and who takes the RAM ───── */
export function SimVmStack({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const [type, setType] = useState<1 | 2>(w.type || 2);
  const [total, setTotal] = useState(16);
  const [vms, setVms] = useState([4, 4]);
  const path = vmPath(type), p = usePlayer(path.length), lit = new Set(path.slice(0, p.n));
  const left = ramLeft(total, type, vms);
  const L = { app: t('Қолданба', 'Приложение', 'App'), guest: t('Қонақ ОЖ', 'Гостевая ОС', 'Guest OS'), hyper: t('Гипервизор', 'Гипервизор', 'Hypervisor'), host: t('Хост ОЖ', 'Хостовая ОС', 'Host OS'), hw: t('Аппараттық жабдық', 'Оборудование', 'Hardware') };
  const layer = (k: keyof typeof L, cls: string) => <div className={`rounded-xl border-2 px-3 py-2 text-center font-semibold ${lit.has(k) ? 'border-amber-300 bg-amber-400/20 text-white' : `border-slate-600 ${cls}`}`}>{L[k]}</div>;
  const say = p.n === 0 ? t('«Қадам» бас: 1-машинадағы бағдарлама файлды сақтағысы келеді. Сұраныс қай қабаттардан өтеді?', 'Нажми «Шаг»: программа в машине 1 хочет сохранить файл. Через какие слои пройдёт запрос?', 'Press “Step”: a program in VM 1 wants to save a file. Which layers does the request pass?')
    : p.n < path.length ? t(`${p.n}. ${L[path[p.n - 1] as keyof typeof L]} сұранысты төмен жібереді.`, `${p.n}. ${L[path[p.n - 1] as keyof typeof L]} передаёт запрос ниже.`, `${p.n}. The ${L[path[p.n - 1] as keyof typeof L]} passes the request down.`)
    : t(`Сұраныс дискіге ${path.length} қабат арқылы жетті. ${type === 2 ? 'Хост ОЖ — артық қабат, сондықтан 2-тип баяулау.' : 'Хост ОЖ жоқ: гипервизор жабдықпен тікелей жұмыс істейді.'}`, `Запрос дошёл до диска через ${path.length} слоя. ${type === 2 ? 'Хостовая ОС — лишний слой, поэтому тип 2 медленнее.' : 'Хостовой ОС нет: гипервизор работает с оборудованием напрямую.'}`, `The request reached the disk through ${path.length} layers. ${type === 2 ? 'The host OS is an extra layer, so type 2 is slower.' : 'There is no host OS: the hypervisor talks to the hardware directly.'}`);
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-2`}>
        {([1, 2] as const).map(k => <button key={k} type="button" aria-pressed={type === k} onClick={() => { setType(k); p.reset(); }} className={on(type === k)}>{t(`${k}-тип`, `Тип ${k}`, `Type ${k}`)} · {k === 1 ? 'bare metal' : 'hosted'}</button>)}
        <span className="ml-auto text-sm text-slate-300">{t('Компьютер RAM', 'RAM компьютера', 'Computer RAM')}</span>
        {[8, 16, 32].map(g => <button key={g} type="button" aria-pressed={total === g} onClick={() => setTotal(g)} className={on(total === g)}>{g} GB</button>)}
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-2" aria-label={t('Қабаттар', 'Слои', 'Layers')}>
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${vms.length}, minmax(0,1fr))` }}>
            {vms.map((_, i) => <div key={i} className="space-y-1">
              <div className={`rounded-xl px-2 py-1 text-center text-sm font-semibold text-white ${i === 0 && lit.has('app') ? 'bg-amber-500' : VMC[i]}`}>{L.app} · VM {i + 1}</div>
              <div className={`rounded-xl border-2 px-2 py-1 text-center text-sm font-semibold ${i === 0 && lit.has('guest') ? 'border-amber-300 bg-amber-400/20' : 'border-slate-600 bg-slate-800'}`}>{L.guest}</div>
            </div>)}
          </div>
          {layer('hyper', 'bg-indigo-900/60')}
          {type === 2 && layer('host', 'bg-slate-800')}
          {layer('hw', 'bg-slate-700')}
        </div>
        <div className={`${box} space-y-2`}>
          <b className="text-sm text-slate-300">RAM {total} GB</b>
          <div className="flex h-8 overflow-hidden rounded-lg border border-slate-600" aria-hidden="true">
            <div className="bg-slate-500" style={{ width: `${(100 * hostKeeps(type)) / total}%` }} />
            {vms.map((g, i) => <div key={i} className={VMC[i]} style={{ width: `${(100 * Math.min(g, total)) / total}%` }} />)}
            {left > 0 && <div className="bg-emerald-700" style={{ width: `${(100 * left) / total}%` }} />}
          </div>
          <p className="text-sm text-slate-300">{type === 2 ? t(`Хост ОЖ және гипервизор: ${hostKeeps(type)} GB`, `Хостовая ОС и гипервизор: ${hostKeeps(type)} GB`, `Host OS and hypervisor: ${hostKeeps(type)} GB`) : t(`Гипервизор: ${hostKeeps(type)} GB`, `Гипервизор: ${hostKeeps(type)} GB`, `Hypervisor: ${hostKeeps(type)} GB`)}</p>
          {vms.map((g, i) => <label key={i} className="flex items-center gap-2 text-sm"><span className={`h-3 w-3 rounded-full ${VMC[i]}`} />VM {i + 1}
            <input type="number" min={1} max={32} value={g} onChange={e => setVms(v => v.map((x, k) => (k === i ? Math.max(1, Math.min(32, Math.round(+e.target.value || 1))) : x)))} className={num} aria-label={`VM ${i + 1} RAM, GB`} /> GB</label>)}
          <div className="flex gap-2">
            <button type="button" disabled={vms.length >= 4} onClick={() => setVms(v => [...v, 2])} className={`${BTN} bg-slate-800 text-slate-100 disabled:opacity-40`}>+ VM</button>
            <button type="button" disabled={vms.length <= 1} onClick={() => setVms(v => v.slice(0, -1))} className={`${BTN} bg-slate-800 text-slate-100 disabled:opacity-40`}>− VM</button>
          </div>
          <p className={`font-semibold ${left < 0 ? 'text-red-300' : 'text-emerald-300'}`}>{left < 0 ? t(`${-left} GB жетпейді: соңғы VM іске қосылмайды`, `Не хватает ${-left} GB: последняя VM не запустится`, `${-left} GB short: the last VM will not start`) : t(`Бос: ${left} GB`, `Свободно: ${left} GB`, `Free: ${left} GB`)}</p>
        </div>
      </div>
      <Controls p={p} max={path.length} lang={lang} />
      <Say tone={p.n >= path.length ? 'ok' : 'info'}>{say}</Say>
    </div>
  );
}

/* ───── 3.2 A VirtualBox-like wizard: RAM zone, fixed vs dynamic disk, what the host loses ───── */
export function SimVmWizard({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const hostMb = (w.hostGb || 8) * 1024, hostDisk = w.diskGb || 120;
  const [os, setOs] = useState('Ubuntu (64-bit)');
  const [ram, setRam] = useState(2048);
  const [size, setSize] = useState(25);
  const [mode, setMode] = useState<'dynamic' | 'fixed'>('dynamic');
  const [used, setUsed] = useState(9);
  const p = usePlayer(5), z = ramZone(ram, hostMb);
  const onHost = p.n < 4 ? 0 : diskOnHost(mode, size, p.n >= 5 ? used : 0);
  const zc = { ok: 'text-emerald-300', warn: 'text-amber-300', bad: 'text-red-300' }[z];
  const page = [
    <Say>{t('«Қадам» бас: VirtualBox-та Machine → New терезесінің беттерінен өтеміз. Оң жақта хост компьютерден не алынатыны көрінеді.', 'Нажми «Шаг»: пройдём страницы окна Machine → New в VirtualBox. Справа видно, что забирается у компьютера-хоста.', 'Press “Step”: we go through the pages of Machine → New in VirtualBox. On the right you see what the host computer gives away.')}</Say>,
    <label className="block space-y-1"><span className="text-sm text-slate-300">Name and operating system</span>
      <select value={os} onChange={e => setOs(e.target.value)} className="w-full rounded-lg border border-slate-600 bg-slate-900 px-2 py-2 text-slate-100">{['Ubuntu (64-bit)', 'Windows 11 (64-bit)', 'Debian (64-bit)'].map(x => <option key={x}>{x}</option>)}</select></label>,
    <label className="block space-y-1"><span className="text-sm text-slate-300">Memory size: <b className={`font-mono ${zc}`}>{ram} MB</b></span>
      <input type="range" min={512} max={hostMb} step={256} value={ram} onChange={e => setRam(+e.target.value)} className="w-full" aria-label="RAM, MB" />
      <span className={`text-sm ${zc}`}>{z === 'ok' ? t('Жасыл аймақ: хостқа да жеткілікті қалады.', 'Зелёная зона: хосту тоже хватит.', 'Green zone: the host keeps enough too.') : z === 'warn' ? t('Сарғыш: хост баяулай бастайды.', 'Оранжевая: хост начнёт тормозить.', 'Orange: the host starts to slow down.') : t('Қызыл: хостқа жад жетпейді, бәрі қатып қалуы мүмкін.', 'Красная: хосту не хватит памяти, всё может зависнуть.', 'Red: the host runs out of memory, everything may freeze.')}</span></label>,
    <div className="space-y-2"><label className="block text-sm text-slate-300">Hard disk (VDI): <b className="font-mono">{size} GB</b>
      <input type="range" min={10} max={100} step={5} value={size} onChange={e => setSize(+e.target.value)} className="w-full" aria-label="Disk, GB" /></label>
      <div className="flex gap-2">{(['dynamic', 'fixed'] as const).map(m => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={on(mode === m)}>{m === 'dynamic' ? 'Dynamically allocated' : 'Fixed size'}</button>)}</div></div>,
    <Say tone="ok">{mode === 'fixed' ? t(`Create: тұрақты диск файлы бірден ${size} GB орын алды, іші бос болса да.`, `Create: файл фиксированного диска сразу занял ${size} GB, хотя внутри пусто.`, `Create: the fixed disk file took all ${size} GB at once, though it is empty.`) : t('Create: динамикалық диск файлы әзірге бос, хосттың дискісі өзгерген жоқ.', 'Create: файл динамического диска пока пуст, диск хоста не изменился.', 'Create: the dynamic disk file is empty so far; the host disk did not change.')}</Say>,
    <label className="block space-y-1"><span className="text-sm text-slate-300">{t('Ubuntu орнатылды, ішіне файлдар жазылды:', 'Ubuntu установлена, внутри записаны файлы:', 'Ubuntu installed, files written inside:')} <b className="font-mono">{used} GB</b></span>
      <input type="range" min={0} max={size} value={Math.min(used, size)} onChange={e => setUsed(+e.target.value)} className="w-full" aria-label="Used, GB" /></label>,
  ][p.n];
  return (
    <div className="space-y-3">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className={`${box} space-y-3`}>
          <b className="block text-white">New Virtual Machine · {p.n}/5 {p.n >= 1 && <span className="text-slate-400">· {os}</span>}</b>
          {page}
        </div>
        <div className={`${box} space-y-2 text-sm`}>
          <b className="text-slate-300">{t('Хост компьютер', 'Компьютер-хост', 'Host computer')}</b>
          <p>RAM: {hostMb} MB → VM {p.n >= 2 ? <b className={zc}>{ram} MB</b> : '—'}</p>
          <div className="h-3 overflow-hidden rounded-full bg-slate-700"><div className="h-full bg-blue-500" style={{ width: `${p.n >= 2 ? (100 * ram) / hostMb : 0}%` }} /></div>
          <p>{t('Диск', 'Диск', 'Disk')}: {hostDisk} GB → {t('VM файлы', 'файл VM', 'VM file')} <b className="font-mono">{onHost} GB</b>, {t('бос', 'свободно', 'free')} {hostDisk - onHost} GB</p>
          <div className="h-3 overflow-hidden rounded-full bg-slate-700"><div className="h-full bg-amber-500" style={{ width: `${(100 * onHost) / hostDisk}%` }} /></div>
        </div>
      </div>
      <Controls p={p} max={5} lang={lang} />
      {p.n === 5 && <Say tone="ok">{mode === 'dynamic' ? t(`Динамикалық диск ішіндегі деректер көлемімен өседі: ${used} GB (ең көбі ${size} GB).`, `Динамический диск растёт вместе с данными: ${used} GB (не больше ${size} GB).`, `A dynamic disk grows with the data: ${used} GB (at most ${size} GB).`) : t(`Тұрақты диск әрқашан ${size} GB: жылдамырақ, бірақ орынды бірден алады.`, `Фиксированный диск всегда ${size} GB: быстрее, но место занято сразу.`, `A fixed disk is always ${size} GB: faster, but the space is taken at once.`)}</Say>}
    </div>
  );
}

/* ───── 3.3 Resistive vs capacitive: what registers a touch ───── */
const CASES: [Screen, Obj, number][] = [['resistive', 'finger', 0.2], ['resistive', 'finger', 0.8], ['resistive', 'glove', 0.8], ['resistive', 'stylus', 0.8], ['capacitive', 'finger', 0.2], ['capacitive', 'glove', 0.8], ['capacitive', 'stylus', 0.8], ['capacitive', 'cstylus', 0.2]];
export function SimTouch({ lang }: { lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const [scr, setScr] = useState<Screen>('resistive');
  const [obj, setObj] = useState<Obj>('finger');
  const [press, setPress] = useState(0.8);
  const p = usePlayer(CASES.length);
  useEffect(() => { if (p.n > 0) { const [s, o, f] = CASES[p.n - 1]; setScr(s); setObj(o); setPress(f); } }, [p.n]); // each step loads one case
  const ok = touches(scr, obj, press), bend = scr === 'resistive' && press >= 0.4;
  const O: Record<Obj, string> = { finger: t('Саусақ', 'Палец', 'Finger'), glove: t('Қолғап', 'Перчатка', 'Glove'), stylus: t('Пластик стилус', 'Пластиковый стилус', 'Plastic stylus'), cstylus: t('Сыйымдылықты стилус', 'Ёмкостный стилус', 'Capacitive stylus') };
  const why = scr === 'resistive' ? (ok ? t('Үстіңгі қабықша иіліп, төменгі қабатқа тиді: тізбек тұйықталды, экран нүктені тапты.', 'Верхняя плёнка прогнулась и коснулась нижнего слоя: цепь замкнулась, экран нашёл точку.', 'The top film bent and touched the bottom layer: the circuit closed and the screen found the point.') : t('Басу әлсіз: қабықша иілмеді, қабаттар тимеді.', 'Нажатие слабое: плёнка не прогнулась, слои не соприкоснулись.', 'Too light: the film did not bend, the layers did not touch.'))
    : ok ? t('Ток өткізетін зат электр өрісін өзгертті: электродтар торы сол нүктені сезді. Қатты басудың керегі жоқ.', 'Проводящий предмет изменил электрическое поле: сетка электродов почувствовала точку. Давить не нужно.', 'A conductive object changed the electric field: the electrode grid sensed the point. No pressing needed.')
      : t('Бұл зат ток өткізбейді: өріс өзгермеді, қанша қатты бассаң да экран сезбейді.', 'Предмет не проводит ток: поле не изменилось, как ни дави — экран не почувствует.', 'This object does not conduct: the field did not change, however hard you press.');
  const finger = obj === 'stylus' || obj === 'cstylus' ? '✏️' : obj === 'glove' ? '🧤' : '👆';
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-2`}>
        {(['resistive', 'capacitive'] as Screen[]).map(s => <button key={s} type="button" aria-pressed={scr === s} onClick={() => setScr(s)} className={on(scr === s)}>{s === 'resistive' ? t('Резистивті', 'Резистивный', 'Resistive') : t('Сыйымдылықты', 'Ёмкостный', 'Capacitive')}</button>)}
        <span className="mx-1 h-6 w-px bg-slate-600" />
        {(Object.keys(O) as Obj[]).map(o => <button key={o} type="button" aria-pressed={obj === o} onClick={() => setObj(o)} className={on(obj === o)}>{O[o]}</button>)}
        <label className="ml-auto flex items-center gap-2 text-sm text-slate-300">{t('Басу күші', 'Сила нажатия', 'Press')}<input type="range" min={0} max={1} step={0.1} value={press} onChange={e => setPress(+e.target.value)} aria-label={t('Басу күші', 'Сила нажатия', 'Press force')} /></label>
      </div>
      <svg viewBox="0 0 600 190" className="w-full rounded-2xl border border-slate-700 bg-slate-950" role="img" aria-label={why}>
        <text x="300" y={scr === 'resistive' && bend ? 52 : 40 - press * 8} fontSize="38" textAnchor="middle">{finger}</text>
        {scr === 'resistive' ? <>
          <path d={bend ? 'M40 70 L250 70 Q300 108 350 70 L560 70' : 'M40 70 L560 70'} stroke="#60A5FA" strokeWidth="6" fill="none" />
          {[90, 170, 430, 510].map(x => <circle key={x} cx={x} cy="88" r="5" fill="#94A3B8" />)}
          <rect x="40" y="104" width="520" height="8" fill={ok ? '#34D399' : '#F59E0B'} />
          <rect x="40" y="118" width="520" height="40" fill="#1E293B" />
          <text x="560" y="62" fill="#94A3B8" fontSize="13" textAnchor="end">film</text><text x="560" y="140" fill="#94A3B8" fontSize="13" textAnchor="end">glass</text>
        </> : <>
          <rect x="40" y="70" width="520" height="12" fill="#334155" />
          {Array.from({ length: 13 }, (_, i) => <rect key={i} x={50 + i * 40} y="90" width="20" height="8" fill={ok && Math.abs(50 + i * 40 + 10 - 300) < 50 ? '#34D399' : '#A78BFA'} />)}
          {ok && [-30, 0, 30].map(d => <path key={d} d={`M${300 + d} 64 Q${300 + d * 1.6} 80 ${300 + d * 2} 94`} stroke="#FBBF24" strokeWidth="2.5" fill="none" strokeDasharray="4 4" />)}
          <rect x="40" y="118" width="520" height="40" fill="#1E293B" />
          <text x="560" y="62" fill="#94A3B8" fontSize="13" textAnchor="end">glass</text><text x="560" y="112" fill="#94A3B8" fontSize="13" textAnchor="end">electrodes</text>
        </>}
        <text x="300" y="182" textAnchor="middle" fontSize="16" fontWeight="700" fill={ok ? '#34D399' : '#F87171'}>{ok ? t('✓ Түрту тіркелді', '✓ Касание засчитано', '✓ Touch registered') : t('✗ Экран сезбеді', '✗ Экран не почувствовал', '✗ Not registered')}</text>
      </svg>
      <Controls p={p} max={CASES.length} lang={lang} />
      <Say tone={ok ? 'ok' : 'warn'}>{O[obj]}: {why}</Say>
    </div>
  );
}
