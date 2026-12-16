import { sb, DEMO } from '../config';

/** plain = 1 point a right answer; trio = 1 / 0.75 / 0.5 for the 1st / 2nd / 3rd guess; sniper = A–D tests + one number question; gohard = stake: +2/−2, else 1/0. */
export type Kind = 'plain' | 'trio' | 'sniper' | 'gohard';
/** `opts`/`ok` = an A–D test (sniper); `num` = the "closest number" question (last of sniper). Images are URLs (cf-media) or data URLs in ?demo. */
export interface Q { q: string; img: string; link: string; a: string; aImg: string; opts?: string[]; ok?: number; num?: number | null }
export interface Round { name: string; kind: Kind; sec: number; rules: string; qs: Q[] }
export interface Game { id: string; title: string; rounds: Round[] }

export const MAX_TEAMS = 10;
/** Points a cell of the score table can take, per round kind (sniper tests are 0/1 like plain). */
export const CELL: Record<Kind, { v: number; label: string }[]> = {
  plain: [{ v: 0, label: '0' }, { v: 1, label: '1' }],
  sniper: [{ v: 0, label: '0' }, { v: 1, label: '1' }],
  trio: [{ v: 0, label: '0' }, { v: 1, label: '1' }, { v: 0.75, label: '0,75' }, { v: 0.5, label: '0,5' }],
  gohard: [{ v: 0, label: 'Қате · 0' }, { v: 1, label: 'Дұрыс · 1' }, { v: 2, label: '✓ Дұрыс · +2' }, { v: -2, label: '✓ Қате · −2' }],
};
export const RANKS: [number, string][] = [[0, 'Оқушы'], [30, 'Студент'], [70, 'Магистр'], [120, 'Профи'], [180, 'Гуру'], [330, 'Вундеркинд'], [420, 'Данышпан'], [550, 'Жасанды интеллект'], [800, 'Жоғары ақыл']];
export const rankOf = (pts: number) => [...RANKS].reverse().find(([min]) => pts >= min)?.[1] ?? RANKS[0][1];
export const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

const q = (text = '', a = '', more: Partial<Q> = {}): Q => ({ q: text, img: '', link: '', a, aImg: '', ...more });
const test = (text: string, opts: string[], ok: number, img = ''): Q => q(text, '', { opts, ok, img });
const blank = (kind: Kind, n: number) => Array.from({ length: n }, (_, i) => (kind === 'sniper' ? (i < n - 1 ? test('', ['', '', '', ''], 0) : q('', '', { num: null })) : q()));

const ROUNDS: Omit<Round, 'qs'>[] = [
  { name: 'WARM-UP', kind: 'plain', sec: 60, rules: '60 секундтан 4 сұрақ. Қарапайым сұрақтар.' },
  { name: 'GDE LOGIKA?', kind: 'plain', sec: 30, rules: '30 секундтан 4 сұрақ. Қарапайым математикалық формулаларды қолданатын графикалық ребустар.' },
  { name: 'TRIO', kind: 'trio', sec: 60, rules: '60 секундтан 4 сұрақ. Әр сұраққа 3 ықтимал жауап беруге болады, дұрысы біреу ғана. Бірінші жауап дұрыс болса — 1 ұпай, екінші — 0,75, үшінші — 0,5.' },
  { name: 'SNIPER', kind: 'sniper', sec: 60, rules: '60 секундтан 5 сұрақ: 4 тест сұрағы және 5-ші сұрақ, онда жауапқа ең жақын санды көрсету керек. Ең жақын жауап берген топ 2 ұпай алады, келесі ең жақын үш топ 1 ұпайдан, қалғандары ұпайсыз.' },
  { name: 'SHUFFLE', kind: 'plain', sec: 60, rules: '60 секундтан 4 сұрақ. Иллюстрациялар, кітаптар, әндер, фильмдер, мультфильмдер, телехикаялар және кез келген тақырыптан сұрақтар.' },
  { name: 'GO HARD or GO HOME', kind: 'gohard', sec: 120, rules: '120 секундтан 4 сұрақ. Топ жауапқа «ставка» (✓) қоя алады: дұрыс болса +2, қате болса −2. Ставка болмаса әдеттегідей: дұрыс — 1, қате — 0.' },
];
export const newGame = (): Game => ({ id: crypto.randomUUID(), title: '', rounds: ROUNDS.map(r => ({ ...r, qs: blank(r.kind, r.kind === 'sniper' ? 5 : 4) })) });

const IMG = (f: string) => `${import.meta.env.BASE_URL}interactives/brainrain/${f}`;
/** The game from the teacher's «Brain Rain 2» deck, as a starting point. Video and song of Shuffle were not in the file: attach them with «Медиа сілтемесі». */
export function sampleGame(): Game {
  const g = newGame();
  g.title = 'Brain Rain 2 (үлгі)';
  const set = (r: number, qs: Q[]) => { g.rounds[r].qs = qs; };
  set(0, [
    q('Оның атын атағанда ол жоғалып кетеді.', 'Тыныштық'),
    q('Бес бала бір алмадан жеді. А Б-дан ерте, бірақ С-дан кейін жеп болды. Д Е-ден ерте, бірақ Б-дан кейін жеп болды. Қандай реттілікпен жеп болғандарын жазып шығыңыз.', 'С, А, Б, Д, Е'),
    q('Жемістер салынған себеттің салмағы 11 кг. Жемістер себеттен 10 кг-ға ауыр. Себет пен жемістердің салмағы қандай?', 'Жемістер 10,5 кг, себет 0,5 кг'),
    q('Африкалық аңыз бойынша, адам аспанда жаратылған. Оған жерге түсуге кім көмектесті?', 'Керік (жираф)'),
  ]);
  set(1, ['Хоккей', 'Кассалық аппарат', 'Тіс пастасы', 'EXPO'].map((a, i) => q('Ребусты шешіңіз', a, { img: IMG(`logic-${i + 1}.jpg`) })));
  set(2, [
    q('Қытай дәрігерлерінің ойынша, бұл ЗАТТЫ қолданғанда 30 буын мен 50 бұлшық ет жұмыс істейді. Ал бұл моторика мен мидың жұмысын дамытады. Бала қаншалықты ерте ОНЫ қолдана бастаса, сабақ үлгерімі соншалықты жақсы болады.', 'Таяқшалар (тамақ жейтін)', { aImg: IMG('trio-1-answer.jpg') }),
    q('«Күн аз болған үйде ... көп болады» (итальяндық мақал)', 'Дәрігер'),
    q('Жамбыл + Абай = 26\nАбай − Жамбыл = ?', '10'),
    q('Итигацу, Нигацу, Сангацу, Сигацу, Гогацу, Рокугацу, Ситигацу, Хатигацу, Кугацу, Дзюгацу, Дзюитигацу, Дзюнигацу. «Ити» — бірінші, «ни» — екінші, «сан» — үшінші дегенді білдіретін болса, жапон тілінен аударғанда «гацу» сөзі нені білдіреді?', 'Ай'),
  ]);
  set(3, [
    test('2019 жылғы Президент сайлауында неше үміткер болды?', ['7', '4', '6', '5'], 0),
    test('Білім-Инновация лицейі ең соңғы ашылған қала қайсысы?', ['Қарағанды', 'Түркістан', 'Орал', 'Қызылорда'], 1),
    test('Дос-Мұқасан тобының студент кезіндегі ең алғашқы концерті қай өлкеде өткен?', ['Алматы', 'Баянауыл', 'Целиноград', 'Қарқаралы'], 1),
    test('Суреттегі ұзындық өлшемі қалай аталады?', ['Тұтам', 'Кез', 'Сүйем', 'Құлаш'], 2, IMG('sniper-4.jpg')),
    q('Криштиану Роналду мен Лионель Мессидің футбол карьерасында берген ассист санының қосындысы қанша?', '254 + 374 = 628', { num: 628 }),
  ]);
  set(4, [
    q('Видеоүзінді: бұл қай фильм?', 'Міржақып. Оян, қазақ!'),
    q('Әуен: орындаушы мен әннің атауы?', 'Батырхан Шукенов — «Дождь»'),
    q('1,60934', '«Зеленая миля» (1 миля = 1,60934 км)'),
    q('Суреттегі екі адамды табыңыз.', 'Абылай хан, Шоқан Уәлиханов', { img: IMG('shuffle-4.jpg') }),
  ]);
  set(5, [
    q('Лондон көшелерінде 3 метр биіктікте гүлдер орналасқан. Бұл гүлдер кімдерге арналған?', 'Екі қабатты автобустың жолаушыларына', { aImg: IMG('gohard-1-answer.jpg') }),
    q('Ең жеңіл газды атаңыз.', 'Сутегі'),
    q('Катардағы футболдан әлем чемпионатындағы құрамы жағынан ең қымбат команда 1,26 млрд еуроны құрайды. Бұл қай елдің құрамасы?', 'Англия'),
    q('Жарма ұнтағы (манка) неден жасалады?', 'Бидайдан'),
  ]);
  return g;
}

/** What is still missing before the game can be played ('' = ready). */
export function problem(g: Game) {
  if (!g.title.trim()) return 'Ойынға атау беріңіз.';
  for (const [ri, r] of g.rounds.entries()) {
    const where = (qi: number) => `${ri + 1}-раунд (${r.name}), ${qi + 1}-сұрақ: `;
    if (!r.name.trim()) return `${ri + 1}-раундқа атау беріңіз.`;
    for (const [qi, x] of r.qs.entries()) {
      if (!x.q.trim() && !x.img && !x.link) return where(qi) + 'сұрақ мәтінін, суретін немесе медиа сілтемесін қосыңыз.';
      if (x.opts) { if (x.opts.some(o => !o.trim())) return where(qi) + 'төрт нұсқаның бәрін жазыңыз.'; }
      else if (x.num !== undefined) { if (x.num === null || !Number.isFinite(x.num)) return where(qi) + 'дұрыс санды жазыңыз.'; }
      else if (!x.a.trim() && !x.aImg) return where(qi) + 'жауабын жазыңыз.';
    }
  }
  return '';
}

/** Sniper's number question: the closest team(s) get 2, the next three (ties at the edge included) get 1. */
export function closest(guesses: (number | null)[], answer: number): number[] {
  const d = guesses.map(x => (x === null || !Number.isFinite(x) ? Infinity : Math.abs(x - answer)));
  const order = d.map((v, i) => [v, i]).filter(([v]) => v !== Infinity).sort((a, b) => a[0] - b[0]);
  const out = guesses.map(() => 0);
  if (!order.length) return out;
  const best = order[0][0];
  const rest = order.filter(([v]) => v !== best);
  const edge = rest.length ? rest[Math.min(2, rest.length - 1)][0] : -1;
  for (const [v, i] of order) out[i] = v === best ? 2 : v <= edge ? 1 : 0;
  return out;
}

// --- the live game: survives a page reload, one per teacher in this browser ---
export type Step = { t: 'intro' | 'repeat' | 'score'; r: number } | { t: 'q' | 'answer'; r: number; i: number } | { t: 'table' | 'final' };
export interface Live { id: string; game: Game; teams: string[]; step: number; marks: number[][][] /* team, round, question */; guesses: (number | null)[][] /* team, round */ }

export function steps(g: Game): Step[] {
  const out: Step[] = [];
  g.rounds.forEach((r, ri) => {
    out.push({ t: 'intro', r: ri });
    r.qs.forEach((_, i) => out.push({ t: 'q', r: ri, i }));
    out.push({ t: 'repeat', r: ri });
    r.qs.forEach((_, i) => out.push({ t: 'answer', r: ri, i }));
    out.push({ t: 'score', r: ri });
    if ((ri === 1 || ri === 3) && ri < g.rounds.length - 1) out.push({ t: 'table' }); // break and standings after the 2nd and 4th round
  });
  out.push({ t: 'final' });
  return out;
}
export const newLive = (game: Game, teams: string[]): Live => ({
  id: crypto.randomUUID(), game, teams, step: 0,
  marks: teams.map(() => game.rounds.map(r => r.qs.map(() => 0))),
  guesses: teams.map(() => game.rounds.map(() => null)),
});
/** Points of every team in every round. */
export function table(l: Live): number[][] {
  return l.teams.map((_, ti) => l.game.rounds.map((r, ri) => {
    const sum = l.marks[ti][ri].reduce((s, v, qi) => s + (r.qs[qi].num !== undefined ? 0 : v), 0);
    const numQ = r.qs.find(x => x.num !== undefined);
    return sum + (numQ && numQ.num != null ? closest(l.guesses.map(g => g[ri]), numQ.num)[ti] : 0);
  }));
}

const json = (k: string): any => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
const put = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const NO_SAVE = 'Браузер сақтауға рұқсат бермеді (құпия режимде болуы мүмкін)';
interface Me { id: string; school_id: string }

const liveKey = (me: Me) => 'cf_brainrain_live_' + me.id;
export const readLive = (me: Me): Live | null => { const v = json(liveKey(me)); return v && v.game && Array.isArray(v.teams) && Array.isArray(v.marks) ? v : null; };
export const writeLive = (me: Me, l: Live | null) => (l ? put(liveKey(me), l) : localStorage.removeItem(liveKey(me)));

// Finished games, for the history and the league (points add up by team name across games, which gives the rank).
// shortcut: results live in this browser only; move them to a table if teachers run the league from several devices.
export interface Result { id: string; title: string; at: string; teams: { name: string; rounds: number[]; total: number }[] }
const resKey = (me: Me) => 'cf_brainrain_results_' + me.id;
export const readResults = (me: Me): Result[] => (json(resKey(me)) || []).filter((r: any) => r && typeof r.id === 'string' && Array.isArray(r.teams));
export function addResult(me: Me, r: Result) { if (!put(resKey(me), [r, ...readResults(me).filter(x => x.id !== r.id)].slice(0, 100))) throw new Error(NO_SAVE); }
export function removeResult(me: Me, id: string) { put(resKey(me), readResults(me).filter(x => x.id !== id)); }
export function league(results: Result[]) {
  const m = new Map<string, { name: string; total: number; games: number }>();
  for (const r of results) for (const t of r.teams) {
    const k = t.name.trim().toLowerCase();
    const e = m.get(k) ?? { name: t.name.trim(), total: 0, games: 0 };
    e.total += t.total; e.games += 1; m.set(k, e);
  }
  return [...m.values()].sort((a, b) => b.total - a.total);
}

// Games are rows of cf_brainrain (supabase/104_brainrain.sql). Until that table exists (and in ?demo) they stay in this browser.
let noTable = !!DEMO;
const missing = (e: { code?: string }) => e.code === 'PGRST205' || e.code === '42P01';
const localKey = (me: Me) => 'cf_brainrain_' + me.id;
const readLocal = (me: Me): Game[] => (json(localKey(me)) || []).filter((g: any) => g && typeof g.id === 'string' && Array.isArray(g.rounds));

export async function listGames(me: Me): Promise<{ games: Game[]; local: boolean }> {
  if (!noTable) {
    const { data, error } = await sb.from('cf_brainrain').select('id,title,data').order('updated_at', { ascending: false });
    if (!error) return { games: (data || []).map((r: any) => ({ id: r.id, title: r.title, rounds: r.data })), local: false };
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  return { games: readLocal(me), local: true };
}
export async function saveGame(me: Me, g: Game) {
  if (!noTable) {
    const { error } = await sb.from('cf_brainrain').upsert({ id: g.id, school_id: me.school_id, owner_id: me.id, title: g.title, data: g.rounds });
    if (!error) return;
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  const all = readLocal(me);
  if (!put(localKey(me), all.some(x => x.id === g.id) ? all.map(x => (x.id === g.id ? g : x)) : [g, ...all])) throw new Error(NO_SAVE);
}
export async function removeGame(me: Me, id: string) {
  if (!noTable) {
    const { error } = await sb.from('cf_brainrain').delete().eq('id', id);
    if (!error) return;
    if (!missing(error)) throw new Error(error.message);
    noTable = true;
  }
  if (!put(localKey(me), readLocal(me).filter(x => x.id !== id))) throw new Error(NO_SAVE);
}
