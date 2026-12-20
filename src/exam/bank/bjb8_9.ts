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
