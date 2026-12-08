// Informatics 11 chapter 3 (3.4–3.6): five phone sensors, the mobile hardware / software timeline, 4G vs 5G download time.
// w = { kind: 'sensors' } | { kind: 'mobtime', mode: 'hw' | 'sw' } | { kind: 'netspeed', gb?: 12 }. Logic and data: ./hw.ts.
import { useEffect, useState } from 'react';
import { pick, type Lang } from '../../lessons/lang';
import { BTN, Controls, Say, box, tr, usePlayer } from './kit';
import { HW_EVENTS, PERIODS, PERIOD_NAMES, SW_EVENTS, dlSeconds, fmtTime, periodOf, sense } from './hw';

type Sc = { tilt: number; turn: number; near: number; lux: number; head: number };
const START: Sc = { tilt: 0, turn: 0, near: 40, lux: 300, head: 0 };
/** Scenes of the step player: each changes one thing and wakes one sensor. */
const SCENES: [Partial<Sc>, string, [string, string, string]][] = [
  [{ tilt: 90 }, 'acc', ['Телефонды жанына бұрдық: акселерометр ауырлық күшінің бағытын сезіп, экранды бұрады.', 'Повернули телефон боком: акселерометр чувствует направление силы тяжести и поворачивает экран.', 'We turned the phone on its side: the accelerometer feels where gravity points and rotates the screen.']],
  [{ turn: 120 }, 'gyro', ['Ойында телефонды тез айналдырдық: гироскоп айналу жылдамдығын өлшейді (°/с).', 'В игре быстро вращаем телефон: гироскоп измеряет скорость поворота (°/с).', 'In a game we spin the phone fast: the gyroscope measures how fast it turns (°/s).']],
  [{ tilt: 0, turn: 0, near: 2 }, 'prox', ['Қоңырау кезінде телефонды құлаққа тақадық: жақындық сенсоры экранды өшіреді, бет экранды баспайды.', 'Во время звонка поднесли телефон к уху: датчик приближения гасит экран, чтобы щека не нажимала кнопки.', 'During a call we hold the phone to the ear: the proximity sensor turns the screen off so the cheek presses nothing.']],
  [{ near: 40, lux: 20000 }, 'light', ['Күн астына шықтық: жарық сенсоры экран жарықтығын арттырады.', 'Вышли на солнце: датчик освещённости делает экран ярче.', 'We walked into the sun: the ambient light sensor makes the screen brighter.']],
  [{ head: 90 }, 'comp', ['Картада шығысқа бұрылдық: цифрлық компас (магнитометр) бағытты көрсетеді.', 'На карте повернули на восток: цифровой компас (магнитометр) показывает направление.', 'On the map we turned east: the digital compass (magnetometer) shows the heading.']],
];

export function SimSensors({ lang }: { lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const [sc, setSc] = useState<Sc>(START);
  const p = usePlayer(SCENES.length);
  useEffect(() => { setSc(SCENES.slice(0, p.n).reduce((a, [d]) => ({ ...a, ...d }), START)); }, [p.n]); // replay the scenes up to this step
  const s = sense(sc), hot = p.n ? SCENES[p.n - 1][1] : '';
  const set = (k: keyof Sc) => (e: React.ChangeEvent<HTMLInputElement>) => setSc(x => ({ ...x, [k]: +e.target.value }));
  const rows: [string, string, string, string, React.ReactNode][] = [
    ['acc', t('Акселерометр', 'Акселерометр', 'Accelerometer'), `x ${s.acc.x}, z ${s.acc.z} m/s²`, s.land ? t('Экран жатық', 'Экран горизонтально', 'Landscape') : t('Экран тік', 'Экран вертикально', 'Portrait'), <input type="range" min={-90} max={90} value={sc.tilt} onChange={set('tilt')} aria-label={t('Еңкею', 'Наклон', 'Tilt')} />],
    ['gyro', t('Гироскоп', 'Гироскоп', 'Gyroscope'), `${s.gyro} °/s`, s.gyro ? t('Айналып жатыр', 'Вращается', 'Turning') : t('Тыныш', 'Покой', 'Still'), <input type="range" min={0} max={360} value={sc.turn} onChange={set('turn')} aria-label={t('Айналу', 'Вращение', 'Turning')} />],
    ['prox', t('Жақындық сенсоры', 'Датчик приближения', 'Proximity sensor'), `${sc.near} cm`, s.off ? t('Экран өшті', 'Экран погас', 'Screen off') : t('Экран жанып тұр', 'Экран горит', 'Screen on'), <input type="range" min={0} max={40} value={sc.near} onChange={set('near')} aria-label={t('Қашықтық', 'Расстояние', 'Distance')} />],
    ['light', t('Жарық сенсоры', 'Датчик освещённости', 'Ambient light sensor'), `${sc.lux} lux`, `${t('Жарықтық', 'Яркость', 'Brightness')} ${s.bright}%`, <input type="range" min={1} max={30000} step={100} value={sc.lux} onChange={set('lux')} aria-label={t('Жарық', 'Освещённость', 'Light')} />],
    ['comp', t('Цифрлық компас', 'Цифровой компас', 'Digital compass'), `${sc.head}°`, s.dir, <input type="range" min={0} max={359} value={sc.head} onChange={set('head')} aria-label={t('Бағыт', 'Направление', 'Heading')} />],
  ];
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className={`${box} flex items-center justify-center`}>
          <div className="relative h-40 w-24 rounded-2xl border-4 border-slate-400 transition-transform" style={{ transform: `rotate(${sc.tilt}deg)`, background: s.off ? '#000' : `rgba(96,165,250,${0.15 + s.bright / 130})` }} aria-hidden="true">
            {!s.off && <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-white" style={{ transform: `rotate(${s.land ? -Math.sign(sc.tilt) * 90 : 0}deg)` }}>{s.dir}</span>}
          </div>
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <tbody>{rows.map(([k, n, v, act, ctl]) => <tr key={k} className={hot === k ? 'bg-amber-400/15 outline outline-2 -outline-offset-2 outline-amber-300' : ''}>
            <th className="border border-slate-700 px-2 py-1 font-semibold">{n}</th><td className="border border-slate-700 px-2 py-1 font-mono">{v}</td>
            <td className="border border-slate-700 px-2 py-1 text-emerald-300">{act}</td><td className="border border-slate-700 px-2 py-1">{ctl}</td></tr>)}</tbody>
        </table>
      </div>
      <Controls p={p} max={SCENES.length} lang={lang} />
      <Say tone={p.n ? 'ok' : 'info'}>{p.n ? tr(lang, SCENES[p.n - 1][2]) : t('«Қадам» бас: телефонмен күнделікті 5 жағдай. Әрқайсысында бір сенсор жұмыс істейді. Жүгірткілерді өзің де қозғалт.', 'Нажми «Шаг»: 5 обычных ситуаций с телефоном. В каждой работает один датчик. Двигай ползунки и сам.', 'Press “Step”: 5 everyday moments with a phone, each wakes one sensor. Move the sliders yourself too.')}</Say>
    </div>
  );
}

/* ───── 3.5 / 3.6 the timeline: what had appeared by a given year ───── */
export function SimMobTime({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const evs = w.mode === 'sw' ? SW_EVENTS : HW_EVENTS;
  const [year, setYear] = useState(1999);
  const p = usePlayer(PERIODS.length);
  useEffect(() => { if (p.n) setYear(PERIODS[p.n - 1][1]); }, [p.n]);
  const pi = periodOf(year), got = evs.filter(e => e.y <= year), fresh = got.filter(e => periodOf(e.y) === pi);
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-3`}>
        <label className="flex flex-1 items-center gap-3 text-sm text-slate-300">{t('Жыл', 'Год', 'Year')}<input type="range" min={1999} max={2022} value={year} onChange={e => setYear(+e.target.value)} className="flex-1" aria-label={t('Жыл', 'Год', 'Year')} /></label>
        <b className="font-mono text-2xl text-white">{year}</b>
      </div>
      <ol className="grid grid-cols-3 gap-1 lg:grid-cols-6" aria-label={t('Кезеңдер', 'Периоды', 'Periods')}>
        {PERIODS.map(([a, b], i) => <li key={i} className={`rounded-xl border-2 p-2 text-xs ${i === pi ? 'border-amber-300 bg-amber-400/15 text-white' : i < pi ? 'border-slate-600 text-slate-300' : 'border-slate-800 text-slate-500'}`}><b className="block font-mono">{a}–{b}</b>{tr(lang, PERIOD_NAMES[i])}</li>)}
      </ol>
      <div className="grid gap-3 md:grid-cols-[150px_minmax(0,1fr)]">
        <div className={`${box} flex flex-wrap content-start justify-center gap-1 text-2xl`} aria-label={t('Телефонда бар', 'Есть в телефоне', 'In the phone')}>{got.map((e, i) => <span key={i} title={tr(lang, e.what)}>{e.icon}</span>)}</div>
        <ul className="max-h-72 space-y-1 overflow-y-auto pr-1 text-sm">
          {got.slice().reverse().map((e, i) => <li key={i} className={`rounded-lg border px-2 py-1 ${fresh.includes(e) ? 'border-amber-300 bg-amber-400/10' : 'border-slate-700'}`}>
            <b className="font-mono text-amber-300">{e.y}</b> · <b>{e.dev}</b> — {tr(lang, e.what)}{e.maybe && <sup className="text-slate-400"> *</sup>}</li>)}
        </ul>
      </div>
      <Controls p={p} max={PERIODS.length} lang={lang} />
      <Say tone={p.n ? 'ok' : 'info'}>{p.n ? t(`${PERIODS[pi][0]}–${PERIODS[pi][1]}: «${tr('kk', PERIOD_NAMES[pi])}» — ${fresh.length} жаңалық. Барлығы ${got.length}.`, `${PERIODS[pi][0]}–${PERIODS[pi][1]}: «${tr('ru', PERIOD_NAMES[pi])}» — новинок: ${fresh.length}. Всего ${got.length}.`, `${PERIODS[pi][0]}–${PERIODS[pi][1]}: “${tr('en', PERIOD_NAMES[pi])}”, ${fresh.length} new. ${got.length} in all.`)
        : t('«Қадам» бас: әр қадам бір кезеңді ашады. * — «алғашқы» деген дереккөзге қарай әртүрлі.', 'Нажми «Шаг»: каждый шаг открывает период. * — «первенство» в разных источниках разное.', 'Press “Step”: each step opens a period. * means sources disagree on “the first”.')}</Say>
    </div>
  );
}

/* ───── 3.6 how long a download takes on 4G and 5G ───── */
export function SimNetSpeed({ w, lang }: { w: any; lang: Lang }) {
  const t = (kk: string, ru: string, en: string) => pick(lang, kk, ru, en);
  const [gb, setGb] = useState<number>(w.gb ?? 12);
  const [nets, setNets] = useState([100, 10000]);
  const p = usePlayer(4), mb = gb * 1000, mbit = mb * 8;
  const line = (k: number, s: string) => <p className={`rounded-lg px-2 py-1 font-mono ${p.n >= k ? 'text-slate-100' : 'text-slate-600'} ${p.n === k ? 'bg-amber-400/15' : ''}`}>{p.n >= k ? s : '…'}</p>;
  return (
    <div className="space-y-3">
      <div className={`${box} flex flex-wrap items-center gap-3 text-sm`}>
        <label className="flex items-center gap-2">{t('Файл', 'Файл', 'File')}<input type="number" min={0.1} step={0.1} value={gb} onChange={e => setGb(Math.max(0.1, +e.target.value || 0.1))} className="w-20 rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 font-mono" aria-label="GB" /> GB</label>
        {['4G', '5G'].map((n, i) => <label key={n} className="flex items-center gap-2">{n}<input type="number" min={1} value={nets[i]} onChange={e => setNets(v => v.map((x, k) => (k === i ? Math.max(1, +e.target.value || 1) : x)))} className="w-24 rounded-lg border border-slate-600 bg-slate-900 px-2 py-1 font-mono" aria-label={`${n}, Mbit/s`} /> Mbit/s</label>)}
      </div>
      <div className="grid gap-3 md:grid-cols-2">{['4G', '5G'].map((n, i) => <div key={n} className={`${box} space-y-1`}>
        <b className="text-lg text-white">{n}</b>
        {line(1, `${gb} GB × 1000 = ${mb} MB`)}{line(2, `${mb} MB × 8 = ${mbit} Mbit`)}
        {line(3, `${mbit} ÷ ${nets[i]} = ${+(mbit / nets[i]).toFixed(1)} s`)}{line(4, `≈ ${fmtTime(dlSeconds(gb, nets[i]))}`)}
      </div>)}</div>
      <Controls p={p} max={4} lang={lang} />
      <Say tone={p.n >= 4 ? 'ok' : 'info'}>{[t('«Қадам» бас: уақыт = көлем ÷ жылдамдық. Бірақ алдымен бірліктерді бірдей ет.', 'Нажми «Шаг»: время = объём ÷ скорость. Но сначала приведи единицы к одному виду.', 'Press “Step”: time = size ÷ speed. First make the units the same.'),
        t('1 GB = 1000 MB (желі жылдамдығы ондық бірлікпен өлшенеді).', '1 GB = 1000 MB (скорость сети меряют в десятичных единицах).', '1 GB = 1000 MB (network speeds use decimal units).'),
        t('Файл байтпен (B), жылдамдық битпен (bit/s) өлшенеді: 1 байт = 8 бит.', 'Файл в байтах (B), скорость в битах (bit/s): 1 байт = 8 бит.', 'Files are in bytes (B), speeds in bits (bit/s): 1 byte = 8 bits.'),
        t('Мегабиттерді жылдамдыққа бөлеміз: секунд шығады.', 'Делим мегабиты на скорость: получаем секунды.', 'Divide the megabits by the speed: you get seconds.'),
        t(`5G бұл файлды 4G-дан ${+(nets[1] / nets[0]).toFixed(1)} есе жылдам жүктейді. Шын өмірде жылдамдық ең жоғары мәннен төмен болады.`, `5G скачает этот файл в ${+(nets[1] / nets[0]).toFixed(1)} раз быстрее 4G. В жизни скорость ниже максимальной.`, `5G downloads it ${+(nets[1] / nets[0]).toFixed(1)} times faster than 4G. Real speeds are lower than the maximum.`)][p.n]}</Say>
    </div>
  );
}
