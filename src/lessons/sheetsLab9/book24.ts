// Informatics 9, lesson 2.4: the textbook pages (guide v0.9.1), the WHERE + ORDER BY simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';
import { BOOK_ROWS } from './lib';

export const page1 = info('explain', ['Сүзу: керегін ғана таңдау', 'Фильтр: выбрать только нужное', 'Filtering: choosing only what you need'], [
  ['Сүзгі шартқа сай жазбаларды ғана көрсетеді', 'Фильтр показывает только подходящие записи', 'A filter shows only the matching records'],
  ['SQL: WHERE өріс белгі мән', 'SQL: WHERE поле знак значение', 'SQL: WHERE field sign value'],
  ['Мәтін тырнақшада: genre = \'History\'', 'Текст в кавычках: genre = \'History\'', 'Text goes in quotes: genre = \'History\''],
], {
  read: [
    `# Неге?

Мектеп кітапханасында мыңдаған кітап бар. Оқушы «приключение туралы кітап бар ма?» деп сұрағанда, кітапханашы бүкіл тізімді оқып шықпайды: ол тек керек жазбаларды таңдайды. Деректер қорында мұны **сүзу** (фильтрация, filtering) дейміз.

# Қалай?

Сүзгі әр жазбаны шартпен тексереді: шарт ақиқат болса, жазба нәтижеде қалады, жалған болса — көрсетілмейді (1-сурет). Кестенің өзінен ештеңе өшірілмейді.

**Кестеде.** Google Sheets-те: Data → Create a filter, сосын бағанның сүзгі белгішесі. ClassFlow кестесінде: кестені белгілеп, «Сүзгі» батырмасы. Шартқа сай жолдар санын COUNTIF табады: \`=COUNTIF(D2:D9;">5")\`.

**SQL-де.** Шарт WHERE сөзінен кейін жазылады:

- \`SELECT title, qty FROM books WHERE qty > 5;\`
- салыстыру белгілері: = тең, <> тең емес, >, <, >=, <= (2-сурет);
- мәтін бір тырнақшада: \`WHERE genre = 'Adventure'\`;
- екі шарт AND (екеуі де орындалсын) немесе OR (біреуі жеткілікті) сөзімен байланысады.

# Мысал

Кітапханада 8 кітап, олардың саны: 10, 4, 6, 8, 5, 3, 7, 9. \`WHERE qty > 5\` шарты 5 жазбаны қалдырады: 10, 6, 8, 7, 9. Ал \`WHERE qty >= 5\` болса, «Шерлок Холмс» (5) қосылып, 6 жазба шығады.

# Жиі қате

- Мәтінді тырнақшасыз жазу: \`WHERE genre = Adventure\`. SQL мұны өріс аты деп түсініп, қате береді.
- «>» мен «>=» шатастыру. Шекаралық мәнді әрқашан тексер: шарт оны қамти ма?`,
    `# Зачем?

В школьной библиотеке тысячи книг. Когда ученик спрашивает «Есть ли книги о приключениях?», библиотекарь не читает весь список: он отбирает только нужные записи. В базе данных это называется **фильтрацией**.

# Как?

Фильтр проверяет каждую запись условием: если условие истинно, запись остаётся в результате, если ложно — не показывается (рисунок 1). Из самой таблицы ничего не удаляется.

**В таблице.** В Google Sheets: Data → Create a filter, затем значок фильтра в столбце. В таблице ClassFlow: выдели таблицу и нажми «Фильтр». Число подходящих строк находит COUNTIF: \`=COUNTIF(D2:D9;">5")\`.

**В SQL.** Условие пишут после слова WHERE:

- \`SELECT title, qty FROM books WHERE qty > 5;\`
- знаки сравнения: = равно, <> не равно, >, <, >=, <= (рисунок 2);
- текст — в одинарных кавычках: \`WHERE genre = 'Adventure'\`;
- два условия соединяют словом AND (оба должны выполняться) или OR (достаточно одного).

# Пример

В библиотеке 8 книг, их количество: 10, 4, 6, 8, 5, 3, 7, 9. Условие \`WHERE qty > 5\` оставляет 5 записей: 10, 6, 8, 7, 9. А при \`WHERE qty >= 5\` добавится «Шерлок Холмс» (5) — выйдет 6 записей.

# Частая ошибка

- Писать текст без кавычек: \`WHERE genre = Adventure\`. SQL примет это за имя поля и выдаст ошибку.
- Путать «>» и «>=». Всегда проверяй граничное значение: входит ли оно в условие?`,
    `# Why?

A school library has thousands of books. When a student asks “Are there any adventure books?”, the librarian does not read the whole list: they pick out only the records needed. In a database this is called **filtering**.

# How?

A filter checks every record against a condition: if it is true, the record stays in the result; if it is false, the record is not shown (figure 1). Nothing is deleted from the table itself.

**In a sheet.** In Google Sheets: Data → Create a filter, then the filter icon of a column. In the ClassFlow sheet: select the table and press “Filter”. COUNTIF finds how many rows match: \`=COUNTIF(D2:D9;">5")\`.

**In SQL.** The condition follows the word WHERE:

- \`SELECT title, qty FROM books WHERE qty > 5;\`
- comparison signs: = equal, <> not equal, >, <, >=, <= (figure 2);
- text goes in single quotes: \`WHERE genre = 'Adventure'\`;
- two conditions are joined with AND (both must hold) or OR (one is enough).

# Example

The library has 8 books with these quantities: 10, 4, 6, 8, 5, 3, 7, 9. The condition \`WHERE qty > 5\` keeps 5 records: 10, 6, 8, 7, 9. With \`WHERE qty >= 5\` “Шерлок Холмс” (5) joins them: 6 records.

# Common mistake

- Writing text without quotes: \`WHERE genre = Adventure\`. SQL takes it for a field name and gives an error.
- Mixing up “>” and “>=”. Always check the boundary value: is it inside the condition?`,
  ],
  figs: [
    { art: 'filter-funnel', cap: ['Сүзгі: 8 жазба кіреді, шартқа сай 5-еуі шығады', 'Фильтр: входят 8 записей, выходят 5 подходящих', 'A filter: 8 records in, the 5 that match out'] },
    { art: 'compare-ops', cap: ['Салыстыру белгілері', 'Знаки сравнения', 'Comparison signs'] },
  ],
});

export const page2 = info('explain', ['Сұрыптау: ретке келтіру', 'Сортировка: наводим порядок', 'Sorting: putting things in order'], [
  ['ORDER BY өріс ASC — өсу, DESC — кему', 'ORDER BY поле ASC — по возрастанию, DESC — по убыванию', 'ORDER BY field: ASC ascending, DESC descending'],
  ['Алдымен WHERE, сосын ORDER BY', 'Сначала WHERE, потом ORDER BY', 'WHERE first, then ORDER BY'],
  ['Кестеде бүкіл жолдарды сұрыпта', 'В таблице сортируй строки целиком', 'In a sheet, sort whole rows'],
], {
  read: [
    `# Неге?

Сүзгі «қайсысы?» деген сұраққа жауап береді, ал **сұрыптау** (сортировка, sorting) — «қандай ретпен?» деген сұраққа. Кітапханашыға ең көп оқылатын кітаптар жоғарыда тұрса ыңғайлы, ал оқушыға кітаптарды әліпби бойынша іздеу оңай.

# Қалай?

Сұрыптау жазбаларды бір өріс бойынша ретке келтіреді. Жазбалар саны өзгермейді, тек реті ауысады (1-сурет).

- **Өсу ретімен** (ASC): сандар кішіден үлкенге, мәтін А-дан Я-ға дейін, жылдар ескіден жаңаға.
- **Кему ретімен** (DESC): керісінше — ең үлкені бірінші.

**SQL-де:** \`SELECT title, year FROM books ORDER BY year;\` ASC әдепкі болғандықтан, оны жазбауға болады. Кему үшін DESC міндетті: \`ORDER BY qty DESC\`.

WHERE мен ORDER BY бірге жазылса, реті тұрақты: FROM → WHERE → ORDER BY. Алдымен жазбалар сүзіледі, сосын қалғаны ретке келтіріледі.

**Кестеде:** Google Sheets-те Data → Sort range, ClassFlow кестесінде «Өсу / Кему ретімен сұрыптау» батырмалары.

# Мысал

\`SELECT title, qty FROM books WHERE qty > 5 ORDER BY qty DESC;\` нәтижесі: Абай жолы 10, Алхимик 9, Менің атым Қожа 8, Алиса 7, Көшпенділер 6. Бес жазба, ең көбі — бірінші.

# Жиі қате

- Кестеде тек бір бағанды белгілеп сұрыптау. Сандар ретке келеді, ал аттар орнында қалады — деректер бұзылады (2-сурет). Бүкіл кестені белгіле.
- SQL-де ORDER BY-ды WHERE-ден бұрын жазу: \`… ORDER BY qty WHERE qty > 5\` — бұл қате береді.`,
    `# Зачем?

Фильтр отвечает на вопрос «какие?», а **сортировка** — на вопрос «в каком порядке?». Библиотекарю удобно, когда самые читаемые книги наверху, а ученику легче искать книги по алфавиту.

# Как?

Сортировка упорядочивает записи по одному полю. Число записей не меняется, меняется только их порядок (рисунок 1).

- **По возрастанию** (ASC): числа от меньшего к большему, текст от А до Я, годы от старых к новым.
- **По убыванию** (DESC): наоборот — наибольшее первым.

**В SQL:** \`SELECT title, year FROM books ORDER BY year;\` ASC — порядок по умолчанию, его можно не писать. Для убывания DESC обязателен: \`ORDER BY qty DESC\`.

Если WHERE и ORDER BY пишут вместе, порядок постоянный: FROM → WHERE → ORDER BY. Сначала записи фильтруются, потом оставшиеся упорядочиваются.

**В таблице:** в Google Sheets — Data → Sort range, в таблице ClassFlow — кнопки «Сортировка по возрастанию / убыванию».

# Пример

\`SELECT title, qty FROM books WHERE qty > 5 ORDER BY qty DESC;\` даёт: Абай жолы 10, Алхимик 9, Менің атым Қожа 8, Алиса 7, Көшпенділер 6. Пять записей, наибольшее — первым.

# Частая ошибка

- В таблице выделить и отсортировать один столбец. Числа выстроятся, а имена останутся на месте — данные испортятся (рисунок 2). Выделяй всю таблицу.
- В SQL писать ORDER BY раньше WHERE: \`… ORDER BY qty WHERE qty > 5\` — это ошибка.`,
    `# Why?

A filter answers “which ones?”, **sorting** answers “in what order?”. A librarian likes the most-read books at the top, and a student finds books more easily in alphabetical order.

# How?

Sorting puts the records in order by one field. The number of records does not change; only their order does (figure 1).

- **Ascending** (ASC): numbers from small to large, text from A to Z, years from old to new.
- **Descending** (DESC): the other way round, the largest first.

**In SQL:** \`SELECT title, year FROM books ORDER BY year;\` ASC is the default and may be left out. Descending needs DESC: \`ORDER BY qty DESC\`.

When WHERE and ORDER BY are used together, the order is fixed: FROM → WHERE → ORDER BY. First the records are filtered, then the rest are put in order.

**In a sheet:** Google Sheets has Data → Sort range; the ClassFlow sheet has the “Sort ascending / descending” buttons.

# Example

\`SELECT title, qty FROM books WHERE qty > 5 ORDER BY qty DESC;\` gives: Абай жолы 10, Алхимик 9, Менің атым Қожа 8, Алиса 7, Көшпенділер 6. Five records, the largest first.

# Common mistake

- Selecting and sorting one column of a sheet. The numbers line up but the names stay put, and the data is broken (figure 2). Select the whole table.
- Writing ORDER BY before WHERE in SQL: \`… ORDER BY qty WHERE qty > 5\` is an error.`,
  ],
  figs: [
    { art: 'sort-dir', cap: ['ASC — өсу ретімен, DESC — кему ретімен', 'ASC — по возрастанию, DESC — по убыванию', 'ASC ascending, DESC descending'] },
    { art: 'sort-broken', cap: ['Бір бағанды сұрыптау жолдарды бұзады', 'Сортировка одного столбца ломает строки', 'Sorting one column breaks the rows'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: WHERE және ORDER BY', 'Симуляция: WHERE и ORDER BY', 'Simulation: WHERE and ORDER BY'], [
    ['Шартты және сұрыптауды таңда, «Қадам» бас: алдымен WHERE, сосын ORDER BY.', 'Выбери условие и сортировку, нажми «Шаг»: сначала WHERE, потом ORDER BY.', 'Pick a condition and a sort, press “Step”: first WHERE, then ORDER BY.'],
    ['✗ белгісі бар жазбалар нәтижеге кірмейді, бірақ кестеден өшпейді.', 'Записи с ✗ не входят в результат, но из таблицы не удаляются.', 'Records marked ✗ leave the result but stay in the table.'],
    ['WHERE белгісін алып таста: сұрыптау жазбалар санын өзгертпейді.', 'Сними галочку WHERE: сортировка не меняет число записей.', 'Untick WHERE: sorting does not change the number of records.'],
  ]),
  widget: { kind: 'sortf', cols: ['title', 'genre', 'year', 'qty', 'rating'], rows: BOOK_ROWS.map(r => [r[1], r[3], r[4], r[5], r[6]]), where: { f: 'qty', op: '>', x: '5' }, order: { f: 'qty', dir: 'DESC' } },
};

export const kmj24 = {
  codes: ['9.2.2.3'],
  aim: ['Барлық оқушылар: сүзу мен сұрыптаудың айырмасын түсіндіріп, бір шарты бар WHERE сұранысын жазады. Көпшілігі: ORDER BY ASC/DESC қолданып, WHERE мен ORDER BY-ды дұрыс ретпен біріктіреді. Кейбірі: AND арқылы екі шартты сұраныс құрады.',
    'Все ученики: объясняют разницу между фильтром и сортировкой и пишут запрос WHERE с одним условием. Большинство: применяют ORDER BY ASC/DESC и соединяют WHERE и ORDER BY в верном порядке. Некоторые: строят запрос с двумя условиями через AND.',
    'All students: explain how filtering differs from sorting and write a WHERE query with one condition. Most: use ORDER BY ASC/DESC and combine WHERE and ORDER BY in the right order. Some: build a query with two conditions joined by AND.'] as T,
  diff: ['L1: 1-практиканың көмек қадамдары, деңгейлі есептің L1-і, симуляциядағы дайын сұраныс. L2: SQL-дегі 2–3-практика (WHERE, ORDER BY). L3: ★ AND арқылы екі шарт және деңгейлі есептің L3-і.',
    'L1: подсказки практики 1, уровень L1 задачи, готовый запрос в симуляции. L2: практики 2–3 в SQL (WHERE, ORDER BY). L3: ★ два условия через AND и уровень L3.',
    'L1: the hints of practice 1, level L1 of the problem, the ready query of the simulation. L2: practices 2–3 in SQL (WHERE, ORDER BY). L3: ★ two conditions with AND and level L3.'] as T,
  assess: ['1-практика: 3 критерий, 6 ұпай. 2–3-практика: SQL, нәтиже кестесін сервер салыстырады (3-де реті де). ★: 3 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика 1: 3 критерия, 6 баллов. Практики 2–3: SQL, сервер сравнивает итоговую таблицу (в 3-й — и порядок). ★: 3 балла. Уровневая задача: 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Practice 1: 3 criteria, 6 points. Practices 2–3: SQL, the server compares the result table (in 3 the order too). ★: 3 points. Levelled problem: 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. SQL жазғанда 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут работы с SQL — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes of SQL, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Екі сұрақты шығарып, «5000 кітаптың ішінен керегін қалай тез табамыз?» деп сұрайды.', 'Выводит два вопроса и спрашивает: «Как быстро найти нужную книгу среди 5000?»', 'Shows the two questions and asks: “How do we find the right book among 5000 quickly?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда qty > 5 сүзгісін және DESC сұрыптауын қадамдап көрсетеді, сосын WHERE-ді алып тастайды.', 'Объясняет две страницы учебника. В симуляции по шагам показывает фильтр qty > 5 и сортировку DESC, затем снимает WHERE.', 'Explains the two textbook pages. Steps through the qty > 5 filter and the DESC sort in the simulation, then removes WHERE.'],
    ['SQL редакторында сұранысты орындап, DESC-ті өшіріп, шартты >= етіп өзгертеді.', 'В SQL-редакторе выполняет запрос, убирает DESC, меняет условие на >=.', 'Runs the query in the SQL editor, removes DESC and changes the condition to >=.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға мәтінді тырнақшаға алуды еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает про кавычки у текста.', 'Watches the remote and reminds those who struggle to put text in quotes.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Сүзу мен сұрыптаудың айырмасы неде?»', 'Устный вопрос: «Чем фильтр отличается от сортировки?»', 'Oral question: “How does a filter differ from a sort?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері және SQL нәтижесі, деңгейлі есеп.', 'Проверяет сервер: критерии таблицы, результат SQL, уровневая задача.', 'The server marks: the sheet criteria, the SQL result and the levelled problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
