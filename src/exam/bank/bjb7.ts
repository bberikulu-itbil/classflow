// 7-grade БЖБ «Электрондық кестелер» (Claude Doc of 20 Dec 2026, tabs Қазақша / Русский / English) in the exam builder's form:
// 4 task types × 5 points, levels 6/8/6, 3 variants. Every text is [kz, ru, en]; keys (answers, cells, formulas) are written once.
// scripts/gen-bjb-7-sql.mjs builds the exam in each language, checks the keys agree and writes migration 110.
// Paper → Classflow: task 4 starts with the data typed in (the paper has the student type it); 4a checks the bold header
// (borders are not checked); 3e asks for the copied formula only (the paper also asks why: the teacher reads that on paper).
import { blankVar, type BPart, type Exam, type Var } from '../model';

type S3 = [string, string, string];
export type Li = 0 | 1 | 2;
const V = (o: Partial<Var>): Var => ({ ...blankVar('parts'), ...o });
const LV: Record<'e' | 'm' | 'h', S3> = { e: ['оңай', 'лёгкий', 'easy'], m: ['орташа', 'средний', 'medium'], h: ['қиын', 'сложный', 'hard'] };
const LEVELS = ['e', 'e', 'm', 'm', 'h'] as const, LEVELS2 = ['e', 'm', 'm', 'h', 'h'] as const;
const at = (s: S3, li: Li, lv: keyof typeof LV) => `${s[li]} (${LV[lv][li]})`;

/** A plain-text table: first row is the header, columns padded to the widest cell. */
const table = (rows: string[][]) => { const w = rows[0].map((_, c) => Math.max(...rows.map(r => (r[c] ?? '').length)));
  const line = (r: string[]) => r.map((x, c) => (x ?? '').padEnd(w[c])).join(' | ').trimEnd();
  return [line(rows[0]), w.map(n => '-'.repeat(n)).join('-+-'), ...rows.slice(1).map(line)].join('\n'); };

const TITLES: S3[] = [['1-тапсырма. Тест', 'Задание 1. Тест', 'Task 1. Multiple choice'], ['2-тапсырма. Сәйкестендіру', 'Задание 2. Установление соответствия', 'Task 2. Matching'],
  ['3-тапсырма. Жауап жазу', 'Задание 3. Краткий ответ', 'Task 3. Short answer'], ['4-тапсырма. Практикалық тапсырма', 'Задание 4. Практическое задание', 'Task 4. Practical task']];
const RECALL: S3 = ['Ұяшық адресі баған әрпі мен жол нөмірінен тұрады, мысалы B3. Формула әрқашан = таңбасынан басталады. Салыстырмалы сілтеме (B2) формуланы көшіргенде өзгереді, ал абсолют сілтеме ($F$2) өзгермейді, өйткені $ белгісі баған мен жолды бекітеді.',
  'Адрес ячейки состоит из буквы столбца и номера строки, например B3. Формула всегда начинается со знака =. Относительная ссылка (B2) при копировании формулы меняется, а абсолютная ссылка ($F$2) не меняется, потому что знак $ закрепляет столбец и строку.',
  'A cell address is the column letter plus the row number, for example B3. A formula always starts with =. A relative reference (B2) changes when the formula is copied, while an absolute reference ($F$2) does not change, because the $ sign locks the column and the row.'];
const REM: S3 = ['Еске сал. ', 'Вспомни. ', 'Remember. '];
const PICK: S3 = ['Әр сұраққа бір дұрыс жауапты таңдаңыз.', 'Выберите один правильный ответ в каждом вопросе.', 'Choose one correct answer for each question.'];

/* ---------- 1. Тест: per variant a note and 5 questions [text, 4 options, answer] ---------- */
type Q = [S3, S3[], number];
const T1: { note: S3; qs: Q[] }[] = [
  { note: ['Формула = таңбасынан басталады, A1:A4 — A1-ден A4-ке дейінгі барлық ұяшық.', 'Формула начинается со знака =, A1:A4 — все ячейки от A1 до A4.', 'A formula starts with =, and A1:A4 means every cell from A1 to A4.'],
    qs: [
      [['Ұяшық адресі қалай жазылады?', 'Как записывается адрес ячейки?', 'How is a cell address written?'], [['3B', '3B', '3B'], ['B3', 'B3', 'B3'], ['B-3', 'B-3', 'B-3'], ['3:B', '3:B', '3:B']], 1],
      [['Формула қай таңбадан басталады?', 'С какого знака начинается формула?', 'Which sign does a formula start with?'], [['=', '=', '='], ['+', '+', '+'], ['#', '#', '#'], ['@', '@', '@']], 0],
      [['=SUM(A1:A4) формуласы нені есептейді?', 'Что вычисляет формула =SUM(A1:A4)?', 'What does the formula =SUM(A1:A4) calculate?'],
        [['A1 мен A4 ұяшықтарының ғана қосындысын', 'Сумму только ячеек A1 и A4', 'The sum of A1 and A4 only'], ['A1:A4 ауқымының орташа мәнін', 'Среднее значение диапазона A1:A4', 'The average of the range A1:A4'],
          ['Ұяшықтар санын', 'Количество ячеек', 'The number of cells'], ['A1, A2, A3, A4 ұяшықтарының қосындысын', 'Сумму ячеек A1, A2, A3, A4', 'The sum of cells A1, A2, A3, A4']], 3],
      [['Абсолют сілтеме қайсы?', 'Какая ссылка абсолютная?', 'Which reference is absolute?'], [['A1', 'A1', 'A1'], ['A$1$', 'A$1$', 'A$1$'], ['$A$1', '$A$1', '$A$1'], ['#A1', '#A1', '#A1']], 2],
      [['A1 = 4, A2 = 6, B1 = 2. =(A1+A2)*B1 формуласының нәтижесі қандай?', 'A1 = 4, A2 = 6, B1 = 2. Каков результат формулы =(A1+A2)*B1?', 'A1 = 4, A2 = 6, B1 = 2. What is the result of =(A1+A2)*B1?'],
        [['16', '16', '16'], ['20', '20', '20'], ['14', '14', '14'], ['12', '12', '12']], 1],
    ] },
  { note: ['Ұяшық адресі = баған әрпі + жол нөмірі.', 'Адрес ячейки = буква столбца + номер строки.', 'Cell address = column letter + row number.'],
    qs: [
      [['Формуладағы B2:B6 жазуы нені білдіреді?', 'Что означает запись B2:B6 в формуле?', 'What does B2:B6 mean in a formula?'],
        [['B2 мен B6 ұяшықтарын ғана', 'Только ячейки B2 и B6', 'Only cells B2 and B6'], ['B бағанын түгел', 'Весь столбец B', 'The whole of column B'],
          ['B2-ден B6-ға дейінгі барлық ұяшықтарды', 'Все ячейки от B2 до B6', 'All cells from B2 to B6'], ['2-ден 6-ға дейінгі жолдарды', 'Строки со 2-й по 6-ю', 'Rows 2 to 6']], 2],
      [['C4 ұяшығы қай бағанда және қай жолда тұр?', 'В каком столбце и какой строке находится ячейка C4?', 'Which column and row is cell C4 in?'],
        [['C бағаны, 4-жол', 'Столбец C, строка 4', 'Column C, row 4'], ['4-баған, C жолы', 'Столбец 4, строка C', 'Column 4, row C'], ['C бағаны, 3-жол', 'Столбец C, строка 3', 'Column C, row 3'], ['D бағаны, 4-жол', 'Столбец D, строка 4', 'Column D, row 4']], 0],
      [['Ұяшыққа «Алма» сөзі енгізілді. Бұл қандай дерек типі?', 'В ячейку ввели слово «Яблоко». Какой это тип данных?', 'The word “Apple” is typed into a cell. What data type is it?'],
        [['Сан', 'Число', 'Number'], ['Күн', 'Дата', 'Date'], ['Формула', 'Формула', 'Formula'], ['Мәтін', 'Текст', 'Text']], 3],
      [['Көшіргенде өзгермейтін сілтеме қайсы?', 'Какая ссылка не меняется при копировании?', 'Which reference does not change when copied?'], [['B5', 'B5', 'B5'], ['$B$5', '$B$5', '$B$5'], ['B5$', 'B5$', 'B5$'], ['#B5', '#B5', '#B5']], 1],
      [['A1 = 5, A2 = 7. =A1*A2-A1 формуласының нәтижесі қандай?', 'A1 = 5, A2 = 7. Каков результат формулы =A1*A2-A1?', 'A1 = 5, A2 = 7. What is the result of =A1*A2-A1?'],
        [['35', '35', '35'], ['2', '2', '2'], ['30', '30', '30'], ['12', '12', '12']], 2],
    ] },
  { note: ['Бағандар әріппен, жолдар санмен белгіленеді.', 'Столбцы обозначаются буквами, строки — числами.', 'Columns are labelled with letters, rows with numbers.'],
    qs: [
      [['Электрондық кестеде жолдар қалай белгіленеді?', 'Как обозначаются строки в электронной таблице?', 'How are rows labelled in a spreadsheet?'],
        [['Әріппен', 'Буквами', 'With letters'], ['Түспен', 'Цветом', 'With colours'], ['Таңбамен', 'Символами', 'With symbols'], ['Санмен', 'Числами', 'With numbers']], 3],
      [['A1 = 8, A2 = 12. =A1+A2 формуласының нәтижесі қандай?', 'A1 = 8, A2 = 12. Каков результат формулы =A1+A2?', 'A1 = 8, A2 = 12. What is the result of =A1+A2?'],
        [['20', '20', '20'], ['812', '812', '812'], ['96', '96', '96'], ['4', '4', '4']], 0],
      [['$C$3 сілтемесіндегі $ белгісі нені білдіреді?', 'Что означает знак $ в ссылке $C$3?', 'What does the $ sign mean in the reference $C$3?'],
        [['Ақша бірлігін', 'Денежную единицу', 'A currency'], ['Ұяшықты жояды', 'Удаляет ячейку', 'It deletes the cell'], ['Баған мен жолды бекітеді', 'Закрепляет столбец и строку', 'It locks the column and the row'], ['Мәтінді белгілейді', 'Обозначает текст', 'It marks text']], 2],
      [['Шартты пішімдеу не істейді?', 'Что делает условное форматирование?', 'What does conditional formatting do?'],
        [['Ұяшықты жояды', 'Удаляет ячейку', 'Deletes the cell'], ['Шарт орындалса, ұяшықтың түсін өзгертеді', 'Меняет цвет ячейки, если выполняется условие', 'Changes the cell’s colour when a condition is met'],
          ['Формула жазады', 'Записывает формулу', 'Writes a formula'], ['Кестені басып шығарады', 'Печатает таблицу', 'Prints the table']], 1],
      [['B1 = 2, B2 = 4, B3 = 6. =SUM(B1:B3)/3 формуласының нәтижесі қандай?', 'B1 = 2, B2 = 4, B3 = 6. Каков результат формулы =SUM(B1:B3)/3?', 'B1 = 2, B2 = 4, B3 = 6. What is the result of =SUM(B1:B3)/3?'],
        [['12', '12', '12'], ['6', '6', '6'], ['3', '3', '3'], ['4', '4', '4']], 3],
    ] },
];

/* ---------- 2. Сәйкестендіру: 5 terms, 6 definitions (one extra), the answer of each term ---------- */
const D: Record<string, S3> = {
  absNo: ['Көшіргенде өзгермейтін сілтеме', 'Ссылка, которая не меняется при копировании', 'A reference that does not change when copied'],
  cell: ['Жол мен бағанның қиылысы', 'Пересечение строки и столбца', 'The place where a row and a column meet'],
  avg: ['Ауқымдағы сандардың орташа мәнін табады', 'Находит среднее значение чисел диапазона', 'Finds the average of the numbers in a range'],
  rel: ['Көшіргенде өзгеретін сілтеме, мысалы A1', 'Ссылка, которая меняется при копировании, например A1', 'A reference that changes when copied, for example A1'],
  cf: ['Шарт орындалғанда ұяшықтың түсін өзгерту', 'Изменение цвета ячейки, когда выполняется условие', 'Changing a cell’s colour when a condition is met'],
  rangeB: ['Қатар тұрған ұяшықтар тобы, мысалы B2:B6', 'Группа соседних ячеек, например B2:B6', 'A group of neighbouring cells, for example B2:B6'],
  col: ['Әріппен белгіленетін тік қатар', 'Вертикальный ряд, обозначается буквой', 'A vertical line of cells, labelled with a letter'],
  formula: ['= таңбасынан басталатын есептеу өрнегі', 'Вычисляемое выражение, начинается со знака =', 'A calculation that starts with ='],
  abs: ['$ белгісі бар, көшіргенде өзгермейтін сілтеме', 'Ссылка со знаком $, не меняется при копировании', 'A reference with $ that does not change when copied'],
  row: ['Санмен белгіленетін көлденең қатар', 'Горизонтальный ряд, обозначается числом', 'A horizontal line of cells, labelled with a number'],
  fn: ['Дайын есептеу командасы, мысалы SUM', 'Готовая команда для вычислений, например SUM', 'A ready-made calculation command, for example SUM'],
  cf2: ['Шарт орындалса, ұяшықтың түсін өзгертеді', 'Меняет цвет ячейки, если выполняется условие', 'Changes the cell’s colour when a condition is met'],
  sum: ['Ауқымдағы сандардың қосындысын табады', 'Находит сумму чисел диапазона', 'Finds the total of the numbers in a range'],
  rangeA: ['Қатар тұрған ұяшықтар тобы, мысалы A1:A5', 'Группа соседних ячеек, например A1:A5', 'A group of neighbouring cells, for example A1:A5'],
};
const TERM: Record<string, S3> = {
  cell: ['Ұяшық', 'Ячейка', 'Cell'], range: ['Ауқым', 'Диапазон', 'Range'], abs: ['Абсолют сілтеме', 'Абсолютная ссылка', 'Absolute reference'],
  cf: ['Шартты пішімдеу', 'Условное форматирование', 'Conditional formatting'], rel: ['Салыстырмалы сілтеме', 'Относительная ссылка', 'Relative reference'],
  formula: ['Формула', 'Формула', 'Formula'], fn: ['Функция', 'Функция', 'Function'], col: ['Баған', 'Столбец', 'Column'], row: ['Жол', 'Строка', 'Row'], sum: ['SUM функциясы', 'Функция SUM', 'SUM function'],
};
// [terms, definitions A–F, answers] — answers as in the doc's key
const T2: [string[], string[], number[]][] = [
  [['cell', 'range', 'abs', 'cf', 'rel'], ['absNo', 'cell', 'avg', 'rel', 'cf', 'rangeB'], [1, 5, 0, 4, 3]],
  [['formula', 'fn', 'col', 'rel', 'abs'], ['col', 'formula', 'abs', 'row', 'rel', 'fn'], [1, 5, 0, 4, 2]],
  [['row', 'range', 'sum', 'abs', 'cf'], ['abs', 'row', 'cf2', 'sum', 'col', 'rangeA'], [1, 5, 3, 0, 2]],
];
const MATCH: S3 = ['Әр ұғымның бір ғана анықтамасы бар.\n\nӘр ұғымға оның анықтамасын таңдаңыз. Бір анықтама артық.',
  'У каждого понятия только одно определение.\n\nДля каждого понятия выберите его определение. Одно определение лишнее.',
  'Each term has only one definition.\n\nChoose the definition of each term. One definition is extra.'];

/* ---------- 3. Жауап жазу: the shop table, the other formula of e), answers ---------- */
const HEAD3: S3[] = [['Тауар', 'Товар', 'Item'], ['Бағасы', 'Цена', 'Price'], ['Саны', 'Количество', 'Quantity'], ['Құны', 'Стоимость', 'Cost']];
const T3: { rows: [S3, number, number][]; a: S3; e: S3; ans: string[] }[] = [
  { rows: [[['Алма', 'Яблоки', 'Apples'], 300, 5], [['Нан', 'Хлеб', 'Bread'], 200, 3]],
    a: ['Нанның бағасы қай ұяшықта тұр?', 'В какой ячейке находится цена хлеба?', 'Which cell holds the price of bread?'],
    e: ['E2 ұяшығында =D2*(1-$F$2) формуласы тұр. Оны E3-ке көшірсе, қандай формула пайда болады?', 'В ячейке E2 записана формула =D2*(1-$F$2). Какая формула появится, если её скопировать в E3?', 'Cell E2 contains =D2*(1-$F$2). If it is copied to E3, what formula appears?'],
    ans: ['B3', '1500', '=B3*C3; B3*C3', '600', '=D3*(1-$F$2); D3*(1-$F$2)'] },
  { rows: [[['Қарындаш', 'Карандаш', 'Pencil'], 80, 10], [['Өшіргіш', 'Ластик', 'Eraser'], 120, 4]],
    a: ['Өшіргіштің саны қай ұяшықта тұр?', 'В какой ячейке находится количество ластиков?', 'Which cell holds the quantity of erasers?'],
    e: ['Басқа кестеде C2 ұяшығында =B2*$E$1 формуласы тұр. Оны C5-ке көшірсе, қандай формула пайда болады?', 'В другой таблице в ячейке C2 записана формула =B2*$E$1. Какая формула появится, если её скопировать в C5?', 'In another table, cell C2 contains =B2*$E$1. If it is copied to C5, what formula appears?'],
    ans: ['C3', '800', '=B3*C3; B3*C3', '480', '=B5*$E$1; B5*$E$1'] },
  { rows: [[['Доп', 'Мяч', 'Ball'], 2000, 3], [['Секіртпе', 'Скакалка', 'Jump rope'], 800, 2]],
    a: ['Доптың саны қай ұяшықта тұр?', 'В какой ячейке находится количество мячей?', 'Which cell holds the quantity of balls?'],
    e: ['Басқа кестеде D3 ұяшығында =C3+$B$1 формуласы тұр. Оны D7-ге көшірсе, қандай формула пайда болады?', 'В другой таблице в ячейке D3 записана формула =C3+$B$1. Какая формула появится, если её скопировать в D7?', 'In another table, cell D3 contains =C3+$B$1. If it is copied to D7, what formula appears?'],
    ans: ['C2', '6000', '=B3*C3; B3*C3', '1600', '=C7+$B$1; C7+$B$1'] },
];
const Q3: S3[] = [['D2 ұяшығында қандай сан шығады?', 'Какое число получится в ячейке D2?', 'What number appears in cell D2?'],
  ['D2 формуласын D3-ке көшірді. D3-те қандай формула пайда болады?', 'Формулу из D2 скопировали в D3. Какая формула появится в D3?', 'The formula in D2 is copied to D3. What formula appears in D3?'],
  ['D3 ұяшығында қандай сан шығады?', 'Какое число получится в ячейке D3?', 'What number appears in cell D3?']];
const NOTE3: S3 = ['Формуланы төмен көшірсе, жол нөмірі өседі: =B2*C2 → =B3*C3. $ белгісі бар сілтеме өзгермейді.\n\nD2 ұяшығында =B2*C2 формуласы тұр (кесте төменде). Қысқа жауап жазыңыз.',
  'Если формулу скопировать вниз, номер строки увеличивается: =B2*C2 → =B3*C3. Ссылка со знаком $ не меняется.\n\nВ ячейке D2 записана формула =B2*C2 (таблица ниже). Напишите краткий ответ.',
  'When a formula is copied down, the row number goes up: =B2*C2 → =B3*C3. A reference with $ does not change.\n\nCell D2 contains the formula =B2*C2 (table below). Write a short answer.'];

/* ---------- 4. Практикалық: the doc's starting data per variant, the word for column D, the green threshold ---------- */
const T4: { name: S3; head: S3[]; rows: [S3, number, number][]; disc: string; word: S3; over: number }[] = [
  { name: ['Мектеп асханасы', 'Школьная столовая', 'School canteen'], disc: '0.1', over: 10000,
    head: [['Тағам', 'Блюдо', 'Dish'], ['Бағасы (тг)', 'Цена (тг)', 'Price (tg)'], ['Сатылды (дана)', 'Продано (шт)', 'Sold (pcs)'], ['Түсім (тг)', 'Выручка (тг)', 'Revenue (tg)']],
    rows: [[['Палау', 'Плов', 'Plov'], 900, 25], [['Самса', 'Самса', 'Samsa'], 350, 40], [['Шай', 'Чай', 'Tea'], 100, 60], [['Шырын', 'Сок', 'Juice'], 400, 30], [['Тоқаш', 'Булочка', 'Bun'], 250, 35]],
    word: ['түсім', 'выручка', 'revenue'] },
  { name: ['Кітап дүкені', 'Книжный магазин', 'Bookshop'], disc: '0.2', over: 16000,
    head: [['Кітап', 'Книга', 'Book'], ['Бағасы (тг)', 'Цена (тг)', 'Price (tg)'], ['Саны (дана)', 'Кол-во (шт)', 'Quantity'], ['Сомасы (тг)', 'Сумма (тг)', 'Amount (tg)']],
    rows: [[['Ертегі', 'Сказки', 'Fairy tales'], 1500, 10], [['Энциклопедия', 'Энциклопедия', 'Encyclopedia'], 4000, 5], [['Сөздік', 'Словарь', 'Dictionary'], 2500, 8], [['Дәптер', 'Тетрадь', 'Notebook'], 200, 50], [['Атлас', 'Атлас', 'Atlas'], 3000, 6]],
    word: ['сома', 'сумма', 'amount'] },
  { name: ['Спорт дүкені', 'Спортивный магазин', 'Sports shop'], disc: '0.15', over: 20000,
    head: [['Тауар', 'Товар', 'Item'], ['Бағасы (тг)', 'Цена (тг)', 'Price (tg)'], ['Сатылды (дана)', 'Продано (шт)', 'Sold (pcs)'], ['Түсім (тг)', 'Выручка (тг)', 'Revenue (tg)']],
    rows: [[['Доп', 'Мяч', 'Ball'], 3000, 12], [['Секіртпе', 'Скакалка', 'Jump rope'], 800, 20], [['Ракетка', 'Ракетка', 'Racket'], 5000, 6], [['Бөтелке', 'Бутылка', 'Bottle'], 600, 25], [['Қолғап', 'Перчатки', 'Gloves'], 1200, 15]],
    word: ['түсім', 'выручка', 'revenue'] },
];
const EXTRA4: S3[] = [['Жеңілдікпен (тг)', 'Со скидкой (тг)', 'Discounted (tg)'], ['Жеңілдік', 'Скидка', 'Discount'], ['Барлығы', 'Итого', 'Total']];

function task4(li: Li, x: typeof T4[number]): Var {
  const head = [...x.head.map(h => h[li]), EXTRA4[0][li], EXTRA4[1][li]].join('|');
  const dec = (s: string) => (li === 2 ? s : s.replace('.', ','));
  const grid = [head, ...x.rows.map((r, i) => [r[0][li], r[1], r[2], '', '', i ? '' : dec(x.disc)].join('|')), EXTRA4[2][li]].join('\n');
  const n = (k: number) => (li === 2 ? k.toLocaleString('en-US') : k.toLocaleString('ru-RU').replace(/\u00a0/g, ' '));
  const w = x.word[li], [P, S] = [x.head[1][li].replace(/ \(.*\)$/, ''), x.head[2][li].replace(/ \(.*\)$/, '')];
  const q: S3 = [`Еске сал. Формула = таңбасынан басталады. Абсолют сілтеме $ белгісімен жазылады, мысалы $F$2. Формуланы төмен көшіру үшін ұяшықтың оң жақ төменгі бұрышындағы шаршыны тартыңыз. Шартты пішімдеу — құралдар тақтасындағы «Шартты пішім» батырмасы.\n\nКестеде «${x.name[0]}» деректері берілген. Тапсырмаларды кестеде орындаңыз: нәтиже дұрыс болса, балл қойылады.`,
    `Вспомни. Формула начинается со знака =. Абсолютная ссылка записывается со знаком $, например $F$2. Чтобы скопировать формулу вниз, потяните квадрат в правом нижнем углу ячейки. Условное форматирование — кнопка «Усл. формат» на панели инструментов.\n\nВ таблице даны данные «${x.name[1]}». Выполните задания в таблице: если результат верный, ставится балл.`,
    `Remember. A formula starts with =. An absolute reference is written with $, for example $F$2. To copy a formula down, drag the square in the bottom-right corner of the cell. Conditional formatting is the “Conditional” button on the toolbar.\n\nThe table holds the “${x.name[2]}” data. Do the tasks in the table: a correct result earns the mark.`];
  const t: S3[] = [
    ['A1:F1: тақырып жолын қалың қаріппен жазыңыз', 'A1:F1: сделайте строку заголовков полужирной', 'A1:F1: make the header row bold'],
    [`D2:D6: D2-ге ${w}ты есептейтін формула жазыңыз (${x.head[3][0].replace(/ \(.*\)$/, '')} = ${P} × ${S}), оны D6-ға дейін көшіріңіз`,
      `D2:D6: в D2 запишите формулу (${x.head[3][1].replace(/ \(.*\)$/, '')} = ${P} × ${S}) и скопируйте её до D6`,
      `D2:D6: in D2 write a formula for the ${w} (${x.head[3][2].replace(/ \(.*\)$/, '')} = ${P} × ${S}) and copy it down to D6`],
    [`D7: жалпы ${w}ты SUM функциясымен есептеңіз`, `D7: найдите общую ${w === 'сумма' ? 'сумму' : 'выручку'} с помощью функции SUM`, `D7: find the total ${w} with the SUM function`],
    [`E2:E6: жеңілдікпен ${w}ты есептеңіз. Формула F2 ұяшығына абсолют сілтеме ($F$2) арқылы жүгінуі керек`,
      `E2:E6: вычислите ${w === 'сумма' ? 'сумму' : 'выручку'} со скидкой. Формула должна обращаться к ячейке F2 через абсолютную ссылку ($F$2)`,
      `E2:E6: calculate the discounted ${w}. The formula must refer to cell F2 with an absolute reference ($F$2)`],
    [`D2:D6: шартты пішімдеу қойыңыз: ${n(x.over)}-нан үлкен мәндер жасыл түспен боялсын`, `D2:D6: примените условное форматирование: значения больше ${n(x.over)} закрасить зелёным`,
      `D2:D6: apply conditional formatting: colour values greater than ${n(x.over)} green`],
  ];
  const lv = LEVELS2.map(l => l);
  const parts: BPart[] = [
    { kind: 'check', text: at(t[0], li, lv[0]), points: 1, cell: 'A1:F1', bold: true },
    { kind: 'check', text: at(t[1], li, lv[1]), points: 1, cell: 'D2:D6', fn: '', ref: '=B2*C2' },
    { kind: 'check', text: at(t[2], li, lv[2]), points: 1, cell: 'D7', fn: 'SUM', ref: '=SUM(D2:D6)' },
    { kind: 'check', text: at(t[3], li, lv[3]), points: 1, cell: 'E2:E6', fn: '$F$2', ref: '=D2*(1-$F$2)' },
    { kind: 'check', text: at(t[4], li, lv[4]), points: 1, cell: 'D2:D6', rule: true, ref: `>${x.over}` },
  ];
  const sums = x.rows.map(r => r[1] * r[2]), d = +x.disc;
  const green = x.rows.filter((_, i) => sums[i] > x.over).map(r => r[0][li]).join(', ');
  const why: S3 = [`D2 =B2*C2 (D6-ға дейін) → ${sums.map(n).join(', ')} · D7 =SUM(D2:D6) → ${n(sums.reduce((a, b) => a + b, 0))} · E2 =D2*(1-$F$2) → ${sums.map(s => n(s * (1 - d))).join(', ')} · жасыл: ${green}`,
    `D2 =B2*C2 (до D6) → ${sums.map(n).join(', ')} · D7 =SUM(D2:D6) → ${n(sums.reduce((a, b) => a + b, 0))} · E2 =D2*(1-$F$2) → ${sums.map(s => n(s * (1 - d))).join(', ')} · зелёные: ${green}`,
    `D2 =B2*C2 (down to D6) → ${sums.map(n).join(', ')} · D7 =SUM(D2:D6) → ${n(sums.reduce((a, b) => a + b, 0))} · E2 =D2*(1-$F$2) → ${sums.map(s => n(s * (1 - d))).join(', ')} · green: ${green}`];
  return V({ q: q[li], ws: 'sheet', grid, why: why[li], parts });
}

const L3 = ['A', 'B', 'C', 'D', 'E', 'F'];
const TITLE: S3 = ['7-сынып БЖБ: Электрондық кестелер (20 балл)', '7 класс СОР: Электронные таблицы (20 баллов)', 'Grade 7 summative: Spreadsheets (20 marks)'];
const KEYW: S3 = ['Жауаптар', 'Ответы', 'Answers'];

/** The exam in one language; the keys are the same in all three. */
export function bjb7(li: Li): Exam {
  const tasks: Exam['tasks'] = [
    { kind: 'parts', title: TITLES[0][li], points: 5, vars: T1.map(v => V({
      q: `${REM[li]}${RECALL[li]} ${v.note[li]}\n\n${PICK[li]}`, ws: 'none',
      why: `${KEYW[li]}: ${v.qs.map((q, k) => `${k + 1}–${L3[q[2]]}`).join(', ')}`,
      parts: v.qs.map((q, k) => ({ kind: 'choice', text: at(q[0], li, LEVELS[k]), points: 1, options: q[1].map(o => o[li]), answer: q[2] } as BPart)) })) },
    { kind: 'parts', title: TITLES[1][li], points: 5, vars: T2.map(([terms, defs, ans]) => V({
      q: `${REM[li]}${MATCH[li]}`, ws: 'none',
      why: `${KEYW[li]}: ${ans.map((a, k) => `${k + 1}–${L3[a]}`).join(', ')}`,
      parts: terms.map((t, k) => ({ kind: 'choice', text: at(TERM[t], li, LEVELS2[k]), points: 1, options: defs.map(d => D[d][li]), answer: ans[k] } as BPart)) })) },
    { kind: 'parts', title: TITLES[2][li], points: 5, vars: T3.map(v => {
      const code = 'D2   fx  =B2*C2\n\n' + table([['', 'A', 'B', 'C', 'D'], ['1', ...HEAD3.map(h => h[li])], ...v.rows.map((r, i) => [String(i + 2), r[0][li], String(r[1]), String(r[2]), i ? '' : '=B2*C2'])]);
      const qs: S3[] = [v.a, ...Q3, v.e], lv = LEVELS;
      return V({ q: `${REM[li]}${NOTE3[li]}`, code, ws: 'none', why: v.ans.map((a, k) => `${'abcde'[k]}) ${a.split(';')[0]}`).join(' · '),
        parts: qs.map((q, k) => ({ kind: 'text', text: at(q, li, lv[k]), points: 1, accept: v.ans[k] } as BPart)) });
    }) },
    { kind: 'parts', title: TITLES[3][li], points: 5, vars: T4.map(x => task4(li, x)) },
  ];
  return { title: TITLE[li], minutes: 40, tasks };
}
