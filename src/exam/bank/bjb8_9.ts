// БЖБ papers of 20 Dec 2026 in the exam builder's form (Bagdaulet's standard: 4 task types × 5 points, levels 6/8/6):
// grade 8 «Электрондық кестелер» (ch.3) and grade 9 «Деректер қоры» (ch.2), one variant each.
// scripts/gen-bjb-8-9-sql.mjs turns them into slides (keys computed from the solutions) and writes migration 107.
import { blankVar, type BPart, type Exam, type Var } from '../model';

const V = (o: Partial<Var>): Var => ({ ...blankVar('parts'), ...o });
const ch = (text: string, options: string[], answer: number): BPart => ({ kind: 'choice', text, points: 1, options, answer });
const tx = (text: string, accept: string): BPart => ({ kind: 'text', text, points: 1, accept });
const PICK = 'Әр сұраққа бір дұрыс жауапты таңдаңыз.';

/* ---------- 8-сынып: Электрондық кестелер ---------- */

const SCORES = ['   | A       | B', '---+---------+-----', ' 1 | Оқушы   | Ұпай', ' 2 | Айгерім | 8', ' 3 | Нұрлан  | 5', ' 4 | Дана    | 9', ' 5 | Ерлан   | 6'].join('\n');
const SHOP = ['D2   fx  =B2*C2', '', '   | A      | B    | C     | D    | E', '---+--------+------+-------+------+---',
  ' 1 | Тауар  | Баға | Саны  | Құны |', ' 2 | Дәптер | 150  | 4     | 600  |', ' 3 | Қалам  | 250  | 3     |      |', ' 4 | Сызғыш | 300  | 2     |      |'].join('\n');
const RES8 = ['7', '28', '2', '9', '5'];

export const BJB8: Exam = {
  title: '8-сынып БЖБ: Электрондық кестелер (20 балл)', minutes: 40, tasks: [
    { kind: 'parts', title: '1-тапсырма. Тест', points: 5, vars: [V({
      q: `Еске сал. Формула = белгісінен басталады. Аралық қос нүктемен жазылады: B2:B4 — бұл B2, B3, B4 (3 ұяшық). $ белгісі сілтемені бекітеді: $B$2 көшіргенде өзгермейді.\n\n${PICK}`,
      ws: 'none', why: 'Жауаптар: 1–A, 2–B, 3–B, 4–C, 5–D',
      parts: [
        ch('Формула қай белгіден басталады? (оңай)', ['=', '+', '#', ':'], 0),
        ch('B2:B6 аралығында неше ұяшық бар? (оңай)', ['4', '5', '6', '2'], 1),
        ch('Абсолютті сілтеме қайсы? (орташа)', ['B2', '$B$2', 'B$2', '$B2'], 1),
        ch('=MAX(3;9;4) нәтижесі қандай? (орташа)', ['3', '4', '9', '16'], 2),
        ch('A1 = 10. =IF(A1>5;A1*2;0) нәтижесі қандай? (қиын)', ['0', '5', '10', '20'], 3),
      ] })] },
    { kind: 'parts', title: '2-тапсырма. Сәйкестендіру', points: 5, vars: [V({
      q: 'Еске сал. SUM — қосындысы, AVERAGE — орташасы, MAX — ең үлкені, MIN — ең кішісі, COUNTIF — шартқа сай ұяшықтар саны.\nМысал, 2, 4, 6 сандары үшін: SUM = 12, AVERAGE = 4, MAX = 6, MIN = 2, COUNTIF(…;">3") = 2.\n\nКесте берілген (төменде). Әр формулаға оның нәтижесін таңдаңыз. Бір нәтиже бір рет қана қолданылады.',
      code: SCORES, ws: 'none', why: 'Жауаптар: 1–B (28), 2–D (9), 3–E (5), 4–A (7), 5–C (2)',
      parts: [
        ch('=SUM(B2:B5) (оңай)', RES8, 1),
        ch('=MAX(B2:B5) (орташа)', RES8, 3),
        ch('=MIN(B2:B5) (орташа)', RES8, 4),
        ch('=AVERAGE(B2:B5) (қиын)', RES8, 0),
        ch('=COUNTIF(B2:B5;">6") (қиын)', RES8, 2),
      ] })] },
    { kind: 'parts', title: '3-тапсырма. Жауап жазу', points: 5, vars: [V({
      q: 'Еске сал. Формуланы төмен көшірсе, жол нөмірі өседі: =A1+B1 → =A2+B2. Оңға көшірсе, баған әрпі ауысады: =A1+B1 → =B1+C1.\n\nD2 ұяшығында =B2*C2 формуласы тұр (кесте төменде). Қысқа жауап жазыңыз.',
      code: SHOP, ws: 'none', why: 'a) 600 · b) $ · c) =B3*C3 · d) 750 · e) =C2*D2',
      parts: [
        tx('D2 ұяшығы қандай сан көрсетеді? (оңай)', '600'),
        tx('Абсолютті сілтемеде қандай белгі қолданылады? (оңай)', '$'),
        tx('D2 формуласын D3-ке көшірді. D3-те қандай формула пайда болады? (орташа)', '=B3*C3; B3*C3'),
        tx('D3 ұяшығы қандай сан көрсетеді? (орташа)', '750'),
        tx('D2 формуласын E2-ге (оңға) көшірді. E2-де қандай формула пайда болады? (қиын)', '=C2*D2; C2*D2'),
      ] })] },
    { kind: 'parts', title: '4-тапсырма. Практикалық тапсырма', points: 5, vars: [V({
      q: 'Еске сал. =IF(шарт; иә болса; жоқ болса). =COUNTIF(аралық; шарт) шартқа сай ұяшықтарды санайды. =SUMIF(аралық; шарт; қосылатын аралық) шартқа сай жолдардағы сандарды қосады.\nМысал: =IF(5>3;"жақсы";"аз") → жақсы.\n\nКестеде әр ұяшыққа формула жазыңыз (= белгісінен бастап). Формуланың нәтижесі дұрыс болса, балл қойылады.',
      ws: 'sheet', grid: 'Сынып|Кітап\n8A|3\n8B|5\n8A|2\n8C|4\n8A|6',
      why: 'a) =SUM(B2:B6) → 20 · b) =MAX(B2:B6) → 6 · c) C2:C6: =IF(B2>=4;"жақсы";"аз"), C6-ға дейін көшірілді → аз, жақсы, аз, жақсы, жақсы · d) =COUNTIF(A2:A6;"8A") → 3 · e) =SUMIF(A2:A6;"8A";B2:B6) → 11',
      parts: [
        { kind: 'check', text: 'B7: B бағанындағы кітаптардың қосындысы (оңай)', points: 1, cell: 'B7', fn: 'SUM', ref: '=SUM(B2:B6)' },
        { kind: 'check', text: 'B8: ең көп кітап саны (орташа)', points: 1, cell: 'B8', fn: 'MAX', ref: '=MAX(B2:B6)' },
        { kind: 'check', text: 'C2:C6: кітабы 4-тен кем болмаса (B ≥ 4) «жақсы», әйтпесе «аз». C2-ге жазып, C6-ға дейін көшіріңіз. (орташа)', points: 1, cell: 'C2:C6', fn: 'IF', ref: '=IF(B2>=4;"жақсы";"аз")' },
        { kind: 'check', text: 'B9: «8A» сыныбы неше рет кездеседі (қиын)', points: 1, cell: 'B9', fn: 'COUNTIF', ref: '=COUNTIF(A2:A6;"8A")' },
        { kind: 'check', text: 'B10: «8A» сыныптарының кітаптарының қосындысы (қиын)', points: 1, cell: 'B10', fn: 'SUMIF', ref: '=SUMIF(A2:A6;"8A";B2:B6)' },
      ] })] },
  ],
};

/* ---------- 9-сынып: Деректер қоры ---------- */

const BOOKS = ['id | title           | genre     | year | qty', '---+-----------------+-----------+------+----',
  '1  | Абай жолы       | Classical | 1942 | 10', '2  | Қан мен тер     | Classical | 1970 | 4', '3  | Көшпенділер     | History   | 1976 | 6',
  '4  | Менің атым Қожа | Adventure | 1957 | 8', '5  | Шерлок Холмс    | Detective | 1892 | 5', '6  | Алхимик         | Adventure | 1988 | 9'].join('\n');
const SETUP = "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, genre TEXT, year INTEGER, qty INTEGER);\nINSERT INTO books VALUES\n(1,'Абай жолы','Classical',1942,10),(2,'Қан мен тер','Classical',1970,4),\n(3,'Көшпенділер','History',1976,6),(4,'Менің атым Қожа','Adventure',1957,8),\n(5,'Шерлок Холмс','Detective',1892,5),(6,'Алхимик','Adventure',1988,9);";
const DO9 = ['qty бойынша үлкеннен кішіге сұрыптайды', 'title өрісін көрсетеді', 'топтағы сандарды қосады', 'топтағы жазбалар санын санайды',
  'кестеге жаңа жазба қосады', 'qty бойынша кішіден үлкенге сұрыптайды', '1960 жылдан кейінгі жазбаларды ғана қалдырады'];

export const BJB9: Exam = {
  title: '9-сынып БЖБ: Деректер қоры (20 балл)', minutes: 40, tasks: [
    { kind: 'parts', title: '1-тапсырма. Тест', points: 5, vars: [V({
      q: `Еске сал. Кестенің бір жолы — жазба, бір бағаны — өріс. Әр өрістің деректер түрі бар: TEXT — мәтін, INTEGER — бүтін сан, REAL — бөлшек сан, DATE — күн.\nДиаграммалар: бағанды — салыстыру, сызықтық — уақыт бойынша өзгеріс, дөңгелек — бөліктің бүтінге үлесі.\n\nБарлық тапсырма кітапхананың books кестесі бойынша (төменде). ${PICK}`,
      code: BOOKS, ws: 'none', why: 'Жауаптар: 1–B, 2–C, 3–D, 4–A, 5–C',
      parts: [
        ch('Кестенің бір жолы қалай аталады? (оңай)', ['өріс', 'жазба', 'кесте', 'сұраныс'], 1),
        ch('Бөліктің бүтінге үлесін қай диаграмма жақсы көрсетеді? (оңай)', ['бағанды', 'сызықтық', 'дөңгелек'], 2),
        ch('qty (кітап данасы, мысалы 10) өрісіне қай деректер түрі лайық? (орташа)', ['TEXT', 'REAL', 'DATE', 'INTEGER'], 3),
        ch('SELECT title FROM books WHERE year > 1960; неше жазба шығарады? (орташа)', ['3', '2', '4', '6'], 0),
        ch('Қай сұраныс 1950 жылдан кейінгі кітаптарды ең жаңасынан бастап көрсетеді? (SELECT * FROM books + …) (қиын)',
          ['WHERE year > 1950 ORDER BY year', 'ORDER BY year DESC', 'WHERE year > 1950 ORDER BY year DESC', 'WHERE year < 1950 ORDER BY year DESC'], 2),
      ] })] },
    { kind: 'parts', title: '2-тапсырма. Сәйкестендіру', points: 5, vars: [V({
      q: "Еске сал. WHERE — сүзу: шартқа сай жазбалар ғана қалады. ORDER BY — сұрыптау кішіден үлкенге, DESC болса үлкеннен кішіге.\nМысал: SELECT title, qty FROM books WHERE qty < 5; → тек «Қан мен тер» (4) қалады.\n\nӘр SQL бөлігіне оның қызметін таңдаңыз. Екі жауап артық.",
      ws: 'none', why: 'Жауаптар: 1–B, 2–G, 3–E, 4–A, 5–D',
      parts: [
        ch('SELECT title (оңай)', DO9, 1),
        ch('WHERE year > 1960 (орташа)', DO9, 6),
        ch('INSERT INTO (орташа)', DO9, 4),
        ch('ORDER BY qty DESC (қиын)', DO9, 0),
        ch('COUNT(*) (қиын)', DO9, 3),
      ] })] },
    { kind: 'parts', title: '3-тапсырма. Жауап жазу', points: 5, vars: [V({
      q: 'Еске сал. COUNT(*) жазбаларды санайды. WHERE мен ORDER BY бірге келсе, алдымен сүземіз, сосын сұрыптаймыз.\nМысал: SELECT COUNT(*) FROM books WHERE qty < 5; → 1 (тек «Қан мен тер»).\n\nbooks кестесі (төменде) бойынша қысқа жауап жазыңыз.',
      code: BOOKS, ws: 'none', why: 'a) 6 · b) 5 · c) Абай жолы · d) 2 · e) Алхимик',
      parts: [
        tx('books кестесінде неше жазба бар? (оңай)', '6'),
        tx('books кестесінде неше өріс бар? (оңай)', '5'),
        tx('SELECT title FROM books ORDER BY qty DESC; нәтиженің бірінші жолында қай кітап тұрады? (орташа)', 'Абай жолы'),
        tx("SELECT COUNT(*) FROM books WHERE genre = 'Classical'; нәтижесі қандай сан болады? (орташа)", '2'),
        tx('SELECT title FROM books WHERE qty > 5 ORDER BY year; нәтиженің соңғы жолында қай кітап тұрады? (қиын)', 'Алхимик'),
      ] })] },
    { kind: 'parts', title: '4-тапсырма. Практикалық тапсырма', points: 5, vars: [V({
      q: "Еске сал. Сұраныстың үлгісі: SELECT өрістер FROM кесте WHERE шарт ORDER BY өріс; Мәтін тырнақшада жазылады: 'Classical', сан тырнақшасыз. GROUP BY жазбаларды топтайды, SUM(qty) әр топтың сандарын қосады.\nМысал: SELECT genre, SUM(qty) FROM shelf GROUP BY genre; → Drama 4, History 8.\n\nСұранысты жазып, «Орындау» батырмасымен тексеріңіз. Нәтиже кестесі дұрыс болса, балл қойылады.",
      code: BOOKS, ws: 'sql', setup: SETUP,
      why: "a) 'Алиса' (\"Алиса\" де қабылданады) · b) SELECT title FROM books WHERE genre = 'Classical'; · c) SELECT * FROM books ORDER BY year; · d) SELECT genre, SUM(qty) FROM books GROUP BY genre; · e) Adventure 17, Classical 14, Detective 5, History 6",
      parts: [
        tx("Бос орынға «Алиса» кітабының атауын дұрыс жаз: INSERT INTO books VALUES (7, ____, 'Adventure', 1865, 7); (оңай)", `'Алиса'; "Алиса"`),
        { kind: 'check', text: 'Classical жанрындағы кітаптардың атауларын (title) шығаратын сұраныс жаз. (орташа)', points: 1, start: 'SELECT  FROM books', ref: "SELECT title FROM books WHERE genre = 'Classical';" },
        { kind: 'check', text: 'Барлық кітапты (барлық өрістерімен) ескісінен жаңасына қарай, жылы бойынша сұрыптайтын сұраныс жаз. (орташа)', points: 1, start: 'SELECT  FROM books', ordered: true, ref: 'SELECT * FROM books ORDER BY year;' },
        { kind: 'check', text: 'Әр жанрда барлығы неше дана (qty) кітап бар екенін шығаратын сұраныс жаз: genre және SUM(qty). (қиын)', points: 1, start: 'SELECT  FROM books', ref: 'SELECT genre, SUM(qty) FROM books GROUP BY genre;' },
        tx('d) сұранысының нәтижесі: Adventure, Classical, Detective, History жанрларының SUM(qty) мәндерін осы ретпен үтір арқылы жаз (мысалы: 1,2,3,4). (қиын)', '17,14,5,6'),
      ] })] },
  ],
};

/* ---------- Russian and English: the same tasks, keys and data; the slide carries them as `ru:` / `en:` blocks ---------- */

/** One task in another language, in the order of the Kazakh one. `also` adds accepted answers (a sheet cell that holds words). */
export interface TrTask { title: string; q: string; code?: string; grid?: string; why?: string; parts: { text: string; options?: string[]; also?: string[] }[] }
export type Tr = Record<'ru' | 'en', TrTask[]>;
const t = (text: string, options?: string[]) => ({ text, ...(options ? { options } : {}) });

/** A plain-text table like SCORES / SHOP: first row is the header, columns padded to the widest cell. */
const table = (rows: string[][]) => { const w = rows[0].map((_, c) => Math.max(...rows.map(r => (r[c] ?? '').length)));
  const line = (r: string[]) => r.map((x, c) => (x ?? '').padEnd(w[c])).join(' | ').trimEnd();
  return [line(rows[0]), w.map(n => '-'.repeat(n)).join('-+-'), ...rows.slice(1).map(line)].join('\n'); };
const SCORES_RU = table([['', 'A', 'B'], ['1', 'Ученик', 'Балл'], ['2', 'Айгерім', '8'], ['3', 'Нұрлан', '5'], ['4', 'Дана', '9'], ['5', 'Ерлан', '6']]);
const SCORES_EN = table([['', 'A', 'B'], ['1', 'Student', 'Score'], ['2', 'Айгерім', '8'], ['3', 'Нұрлан', '5'], ['4', 'Дана', '9'], ['5', 'Ерлан', '6']]);
const SHOP_RU = 'D2   fx  =B2*C2\n\n' + table([['', 'A', 'B', 'C', 'D', 'E'], ['1', 'Товар', 'Цена', 'Кол-во', 'Сумма', ''], ['2', 'Тетрадь', '150', '4', '600', ''], ['3', 'Ручка', '250', '3', '', ''], ['4', 'Линейка', '300', '2', '', '']]);
const SHOP_EN = 'D2   fx  =B2*C2\n\n' + table([['', 'A', 'B', 'C', 'D', 'E'], ['1', 'Item', 'Price', 'Qty', 'Cost', ''], ['2', 'Notebook', '150', '4', '600', ''], ['3', 'Pen', '250', '3', '', ''], ['4', 'Ruler', '300', '2', '', '']]);

export const BJB8_TR: Tr = {
  ru: [
    { title: 'Задание 1. Тест', q: 'Вспомни. Формула начинается со знака =. Диапазон пишется через двоеточие: B2:B4 — это B2, B3, B4 (3 ячейки). Знак $ закрепляет ссылку: $B$2 при копировании не меняется.\n\nВыберите один правильный ответ в каждом вопросе.',
      parts: [t('С какого знака начинается формула? (лёгкий)'), t('Сколько ячеек в диапазоне B2:B6? (лёгкий)'), t('Какая ссылка абсолютная? (средний)'), t('Каков результат =MAX(3;9;4)? (средний)'), t('A1 = 10. Каков результат =IF(A1>5;A1*2;0)? (сложный)')] },
    { title: 'Задание 2. Установление соответствия', q: 'Вспомни. SUM — сумма, AVERAGE — среднее, MAX — наибольшее, MIN — наименьшее, COUNTIF — число ячеек, подходящих под условие.\nПример для чисел 2, 4, 6: SUM = 12, AVERAGE = 4, MAX = 6, MIN = 2, COUNTIF(…;">3") = 2.\n\nДана таблица (ниже). Для каждой формулы выберите её результат. Каждый результат используется только один раз.',
      code: SCORES_RU, parts: [t('=SUM(B2:B5) (лёгкий)'), t('=MAX(B2:B5) (средний)'), t('=MIN(B2:B5) (средний)'), t('=AVERAGE(B2:B5) (сложный)'), t('=COUNTIF(B2:B5;">6") (сложный)')] },
    { title: 'Задание 3. Краткий ответ', q: 'Вспомни. Если формулу скопировать вниз, номер строки увеличивается: =A1+B1 → =A2+B2. Если вправо, меняется буква столбца: =A1+B1 → =B1+C1.\n\nВ ячейке D2 записана формула =B2*C2 (таблица ниже). Напишите краткий ответ.',
      code: SHOP_RU, parts: [t('Какое число показывает ячейка D2? (лёгкий)'), t('Какой знак используется в абсолютной ссылке? (лёгкий)'), t('Формулу из D2 скопировали в D3. Какая формула появится в D3? (средний)'), t('Какое число показывает ячейка D3? (средний)'), t('Формулу из D2 скопировали в E2 (вправо). Какая формула появится в E2? (сложный)')] },
    { title: 'Задание 4. Практическое задание', q: 'Вспомни. =IF(условие; если да; если нет). =COUNTIF(диапазон; условие) считает ячейки, подходящие под условие. =SUMIF(диапазон; условие; диапазон суммы) складывает числа в подходящих строках.\nПример: =IF(5>3;"хорошо";"мало") → хорошо.\n\nВ таблице запишите формулу в каждую ячейку (начиная со знака =). Если результат формулы верный, ставится балл.',
      grid: 'Класс|Книги\n8A|3\n8B|5\n8A|2\n8C|4\n8A|6',
      parts: [t('B7: сумма книг в столбце B (лёгкий)'), t('B8: наибольшее число книг (средний)'),
        { text: 'C2:C6: если книг не меньше 4 (B ≥ 4) — «хорошо», иначе «мало». Запишите в C2 и скопируйте до C6. (средний)', also: ['мало,хорошо,мало,хорошо,хорошо'] },
        t('B9: сколько раз встречается класс «8A» (сложный)'), t('B10: сумма книг классов «8A» (сложный)')] },
  ],
  en: [
    { title: 'Task 1. Multiple choice', q: 'Remember. A formula starts with =. A range is written with a colon: B2:B4 means B2, B3, B4 (3 cells). The $ sign locks a reference: $B$2 does not change when copied.\n\nChoose one correct answer for each question.',
      parts: [t('Which sign does a formula start with? (easy)'), t('How many cells are in the range B2:B6? (easy)'), t('Which reference is absolute? (medium)'), t('What is the result of =MAX(3;9;4)? (medium)'), t('A1 = 10. What is the result of =IF(A1>5;A1*2;0)? (hard)')] },
    { title: 'Task 2. Matching', q: 'Remember. SUM is the total, AVERAGE the mean, MAX the largest, MIN the smallest, COUNTIF the number of cells that meet a condition.\nExample for 2, 4, 6: SUM = 12, AVERAGE = 4, MAX = 6, MIN = 2, COUNTIF(…;">3") = 2.\n\nUse the table below. Choose the result of each formula. Each result is used only once.',
      code: SCORES_EN, parts: [t('=SUM(B2:B5) (easy)'), t('=MAX(B2:B5) (medium)'), t('=MIN(B2:B5) (medium)'), t('=AVERAGE(B2:B5) (hard)'), t('=COUNTIF(B2:B5;">6") (hard)')] },
    { title: 'Task 3. Short answer', q: 'Remember. When a formula is copied down, the row number goes up: =A1+B1 → =A2+B2. When copied right, the column letter changes: =A1+B1 → =B1+C1.\n\nCell D2 holds the formula =B2*C2 (table below). Write a short answer.',
      code: SHOP_EN, parts: [t('What number does cell D2 show? (easy)'), t('Which sign is used in an absolute reference? (easy)'), t('The formula in D2 is copied to D3. What formula appears in D3? (medium)'), t('What number does cell D3 show? (medium)'), t('The formula in D2 is copied right to E2. What formula appears in E2? (hard)')] },
    { title: 'Task 4. Practical task', q: 'Remember. =IF(condition; if yes; if no). =COUNTIF(range; condition) counts the cells that meet the condition. =SUMIF(range; condition; sum range) adds the numbers in the matching rows.\nExample: =IF(5>3;"good";"few") → good.\n\nWrite a formula in each cell of the table (starting with =). A correct result earns the mark.',
      grid: 'Class|Books\n8A|3\n8B|5\n8A|2\n8C|4\n8A|6',
      parts: [t('B7: the total number of books in column B (easy)'), t('B8: the largest number of books (medium)'),
        { text: 'C2:C6: "good" if there are at least 4 books (B ≥ 4), otherwise "few". Write it in C2 and copy it down to C6. (medium)', also: ['few,good,few,good,good'] },
        t('B9: how many times class "8A" appears (hard)'), t('B10: the total books of the "8A" classes (hard)')] },
  ],
};

const DO9_RU = ['сортирует по qty от большего к меньшему', 'показывает поле title', 'складывает числа в группе', 'считает записи в группе',
  'добавляет в таблицу новую запись', 'сортирует по qty от меньшего к большему', 'оставляет только записи после 1960 года'];
const DO9_EN = ['sorts by qty from largest to smallest', 'shows the title field', 'adds up the numbers in a group', 'counts the records in a group',
  'adds a new record to the table', 'sorts by qty from smallest to largest', 'keeps only the records after 1960'];

export const BJB9_TR: Tr = {
  ru: [
    { title: 'Задание 1. Тест', q: 'Вспомни. Одна строка таблицы — запись, один столбец — поле. У каждого поля есть тип данных: TEXT — текст, INTEGER — целое число, REAL — дробное число, DATE — дата.\nДиаграммы: столбчатая — сравнение, линейная — изменение во времени, круговая — доля части в целом.\n\nВсе задания по таблице books библиотеки (ниже). Выберите один правильный ответ в каждом вопросе.',
      code: BOOKS, parts: [t('Как называется одна строка таблицы? (лёгкий)', ['поле', 'запись', 'таблица', 'запрос']), t('Какая диаграмма лучше показывает долю части в целом? (лёгкий)', ['столбчатая', 'линейная', 'круговая']),
        t('Какой тип данных подходит полю qty (число экземпляров, например 10)? (средний)'), t('Сколько записей выведет SELECT title FROM books WHERE year > 1960;? (средний)'),
        t('Какой запрос покажет книги после 1950 года, начиная с самой новой? (SELECT * FROM books + …) (сложный)')] },
    { title: 'Задание 2. Установление соответствия', q: 'Вспомни. WHERE — фильтр: остаются только записи, подходящие под условие. ORDER BY — сортировка от меньшего к большему, с DESC — от большего к меньшему.\nПример: SELECT title, qty FROM books WHERE qty < 5; → остаётся только «Қан мен тер» (4).\n\nДля каждой части SQL выберите, что она делает. Два ответа лишние.',
      parts: ['SELECT title (лёгкий)', 'WHERE year > 1960 (средний)', 'INSERT INTO (средний)', 'ORDER BY qty DESC (сложный)', 'COUNT(*) (сложный)'].map(x => t(x, DO9_RU)) },
    { title: 'Задание 3. Краткий ответ', q: 'Вспомни. COUNT(*) считает записи. Если есть и WHERE, и ORDER BY, сначала фильтруем, потом сортируем.\nПример: SELECT COUNT(*) FROM books WHERE qty < 5; → 1 (только «Қан мен тер»).\n\nНапишите краткий ответ по таблице books (ниже). Названия книг пишите так, как в таблице.',
      code: BOOKS, parts: [t('Сколько записей в таблице books? (лёгкий)'), t('Сколько полей в таблице books? (лёгкий)'), t('SELECT title FROM books ORDER BY qty DESC; какая книга в первой строке результата? (средний)'),
        t("SELECT COUNT(*) FROM books WHERE genre = 'Classical'; какое число получится? (средний)"), t('SELECT title FROM books WHERE qty > 5 ORDER BY year; какая книга в последней строке результата? (сложный)')] },
    { title: 'Задание 4. Практическое задание', q: "Вспомни. Образец запроса: SELECT поля FROM таблица WHERE условие ORDER BY поле; Текст пишется в кавычках: 'Classical', число без кавычек. GROUP BY группирует записи, SUM(qty) складывает числа каждой группы.\nПример: SELECT genre, SUM(qty) FROM shelf GROUP BY genre; → Drama 4, History 8.\n\nНапишите запрос и проверьте кнопкой «Выполнить». Если таблица результата верна, ставится балл.",
      code: BOOKS, parts: [t("Впишите в пропуск название книги «Алиса» правильно: INSERT INTO books VALUES (7, ____, 'Adventure', 1865, 7); (лёгкий)"),
        t('Напишите запрос, который выводит названия (title) книг жанра Classical. (средний)'), t('Напишите запрос, который выводит все книги (со всеми полями), отсортированные по году от старых к новым. (средний)'),
        t('Напишите запрос, который выводит, сколько всего экземпляров (qty) в каждом жанре: genre и SUM(qty). (сложный)'),
        t('Результат запроса d): запишите значения SUM(qty) жанров Adventure, Classical, Detective, History в этом порядке через запятую (например: 1,2,3,4). (сложный)')] },
  ],
  en: [
    { title: 'Task 1. Multiple choice', q: 'Remember. One row of a table is a record, one column is a field. Every field has a data type: TEXT is text, INTEGER a whole number, REAL a decimal number, DATE a date.\nCharts: a bar chart compares, a line chart shows change over time, a pie chart shows the share of a part in the whole.\n\nAll tasks use the library table books (below). Choose one correct answer for each question.',
      code: BOOKS, parts: [t('What is one row of a table called? (easy)', ['field', 'record', 'table', 'query']), t('Which chart best shows the share of a part in the whole? (easy)', ['bar', 'line', 'pie']),
        t('Which data type suits the field qty (number of copies, e.g. 10)? (medium)'), t('How many records does SELECT title FROM books WHERE year > 1960; return? (medium)'),
        t('Which query shows the books after 1950, newest first? (SELECT * FROM books + …) (hard)')] },
    { title: 'Task 2. Matching', q: 'Remember. WHERE filters: only the records that meet the condition stay. ORDER BY sorts from smallest to largest, with DESC from largest to smallest.\nExample: SELECT title, qty FROM books WHERE qty < 5; → only «Қан мен тер» (4) stays.\n\nChoose what each SQL part does. Two answers are extra.',
      parts: ['SELECT title (easy)', 'WHERE year > 1960 (medium)', 'INSERT INTO (medium)', 'ORDER BY qty DESC (hard)', 'COUNT(*) (hard)'].map(x => t(x, DO9_EN)) },
    { title: 'Task 3. Short answer', q: 'Remember. COUNT(*) counts records. When WHERE and ORDER BY come together, we filter first, then sort.\nExample: SELECT COUNT(*) FROM books WHERE qty < 5; → 1 (only «Қан мен тер»).\n\nWrite a short answer using the table books (below). Write book titles exactly as in the table.',
      code: BOOKS, parts: [t('How many records are in the table books? (easy)'), t('How many fields are in the table books? (easy)'), t('SELECT title FROM books ORDER BY qty DESC; which book is in the first row of the result? (medium)'),
        t("SELECT COUNT(*) FROM books WHERE genre = 'Classical'; what number is the result? (medium)"), t('SELECT title FROM books WHERE qty > 5 ORDER BY year; which book is in the last row of the result? (hard)')] },
    { title: 'Task 4. Practical task', q: "Remember. A query looks like: SELECT fields FROM table WHERE condition ORDER BY field; Text goes in quotes: 'Classical', numbers without quotes. GROUP BY groups the records, SUM(qty) adds up the numbers of each group.\nExample: SELECT genre, SUM(qty) FROM shelf GROUP BY genre; → Drama 4, History 8.\n\nWrite the query and check it with the Run button. A correct result table earns the mark.",
      code: BOOKS, parts: [t("Fill the gap with the title «Алиса» written correctly: INSERT INTO books VALUES (7, ____, 'Adventure', 1865, 7); (easy)"),
        t('Write a query that shows the titles (title) of the Classical books. (medium)'), t('Write a query that shows all books (all fields) sorted by year from oldest to newest. (medium)'),
        t('Write a query that shows how many copies (qty) there are in each genre: genre and SUM(qty). (hard)'),
        t('The result of query d): write the SUM(qty) values of Adventure, Classical, Detective, History in this order, separated by commas (e.g. 1,2,3,4). (hard)')] },
  ],
};
