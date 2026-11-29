// Informatics 9, lesson 2.5: the textbook pages (guide v0.9.1), the GROUP BY simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';
import { BOOK_ROWS } from './lib';

export const page1 = info('explain', ['Жиынтық кесте: топтап қорытындылау', 'Сводная таблица: группируем и подводим итог', 'A pivot table: grouping and summarising'], [
  ['Жиынтық кесте = топтау + қорытынды', 'Сводная таблица = группировка + итог', 'A pivot table = grouping + a total'],
  ['Google Sheets: Rows — топ, Values — функция', 'Google Sheets: Rows — группа, Values — функция', 'Google Sheets: Rows is the group, Values the function'],
  ['Топ атауы бірдей жазылуы керек', 'Название группы пишется одинаково', 'A group name must be spelled the same every time'],
], {
  read: [
    `# Неге?

Кітапханашыдан сұрайды: «Әр жанрда неше кітап бар?» Кестеде 8 жазба — оларды қолмен санап шығуға болады. Бірақ жазба 800 болса, қолмен санау күндерге созылады. **Жиынтық кесте** (сводная таблица, pivot table) мұны бір әрекетпен жасайды.

# Қалай?

Жиынтық кесте екі нәрсе істейді (1-сурет):

- **топтайды** — бір өрістің мәні бірдей жазбаларды бір топқа жинайды: Classical, History, Adventure, Detective;
- **қорытындылайды** — әр топқа функция қолданады: қосынды (SUM), саны (COUNT), орташасы (AVERAGE), ең үлкені (MAX).

Нәтижеде әр топқа бір жол шығады. 8 жазба → 4 жанр → 4 жол.

**Google Sheets-те:** кестені белгіле → Data → Pivot table. Редакторда (2-сурет) **Rows** бөліміне топтайтын өрісті (Genre), **Values** бөліміне есептелетін өрісті және функцияны (SUM of Qty) қос. Жиынтық кесте жаңа парақта пайда болады және деректер өзгерсе, жаңарады.

**ClassFlow кестесінде** дәл осы қорытындыны функциямен жасаймыз: топтың қосындысы — \`=SUMIF(B2:B9;"Classical";D2:D9)\`, топтағы жазбалар саны — \`=COUNTIF(B2:B9;"Classical")\`.

# Мысал

Classical жанрында үш кітап бар: 10, 4 және 3 дана. Қосындысы 17, саны 3. Барлық жанр: Classical 17, History 6, Adventure 24 (8 + 7 + 9), Detective 5. Тексеру: 17 + 6 + 24 + 5 = 52 — бүкіл кітапхананың саны.

# Жиі қате

Топ атауын әртүрлі жазу: «Adventure», «adventure », «Приключения». Жиынтық кесте оларды үш бөлек топ деп санайды да, қорытынды бұзылады. Деректерді енгізгенде бір жазылуды ұстан.`,
    `# Зачем?

Библиотекаря спрашивают: «Сколько книг в каждом жанре?» В таблице 8 записей — их можно пересчитать вручную. Но если записей 800, ручной счёт займёт дни. **Сводная таблица** делает это одним действием.

# Как?

Сводная таблица делает две вещи (рисунок 1):

- **группирует** — собирает в одну группу записи с одинаковым значением поля: Classical, History, Adventure, Detective;
- **подводит итог** — применяет к каждой группе функцию: сумму (SUM), количество (COUNT), среднее (AVERAGE), наибольшее (MAX).

В результате на каждую группу одна строка. 8 записей → 4 жанра → 4 строки.

**В Google Sheets:** выдели таблицу → Data → Pivot table. В редакторе (рисунок 2) добавь в раздел **Rows** поле для группировки (Genre), а в **Values** — поле для расчёта и функцию (SUM of Qty). Сводная таблица появится на новом листе и обновится, если данные изменятся.

**В таблице ClassFlow** тот же итог делаем функциями: сумма группы — \`=SUMIF(B2:B9;"Classical";D2:D9)\`, число записей группы — \`=COUNTIF(B2:B9;"Classical")\`.

# Пример

В жанре Classical три книги: 10, 4 и 3 штуки. Сумма 17, количество 3. Все жанры: Classical 17, History 6, Adventure 24 (8 + 7 + 9), Detective 5. Проверка: 17 + 6 + 24 + 5 = 52 — количество во всей библиотеке.

# Частая ошибка

Писать название группы по-разному: «Adventure», «adventure », «Приключения». Сводная таблица посчитает их тремя разными группами, и итог испортится. При вводе данных держись одного написания.`,
    `# Why?

A librarian is asked: “How many books are there in each genre?” The table has 8 records, which you could count by hand. With 800 records, counting by hand would take days. A **pivot table** does it in one action.

# How?

A pivot table does two things (figure 1):

- it **groups**: records with the same value in one field go into one group: Classical, History, Adventure, Detective;
- it **summarises**: it applies a function to each group: the total (SUM), the count (COUNT), the mean (AVERAGE), the largest (MAX).

The result has one row per group. 8 records → 4 genres → 4 rows.

**In Google Sheets:** select the table → Data → Pivot table. In the editor (figure 2) add the grouping field (Genre) under **Rows** and the field to calculate with its function (SUM of Qty) under **Values**. The pivot table appears on a new sheet and updates when the data changes.

**In the ClassFlow sheet** we build the same summary with functions: the group total is \`=SUMIF(B2:B9;"Classical";D2:D9)\`, the number of records in the group \`=COUNTIF(B2:B9;"Classical")\`.

# Example

Classical has three books with 10, 4 and 3 copies. The total is 17 and the count 3. All genres: Classical 17, History 6, Adventure 24 (8 + 7 + 9), Detective 5. Check: 17 + 6 + 24 + 5 = 52, the copies in the whole library.

# Common mistake

Spelling a group in different ways: “Adventure”, “adventure ”, “Приключения”. The pivot table counts them as three separate groups and the summary breaks. Keep one spelling when you enter data.`,
  ],
  figs: [
    { art: 'pivot-idea', cap: ['8 жазба → 4 топ → 4 қорытынды', '8 записей → 4 группы → 4 итога', '8 records → 4 groups → 4 totals'] },
    { art: 'pivot-editor', cap: ['Google Sheets-тегі Pivot table редакторы', 'Редактор Pivot table в Google Sheets', 'The Pivot table editor in Google Sheets'] },
  ],
});

export const page2 = info('explain', ['SQL-де топтау: GROUP BY', 'Группировка в SQL: GROUP BY', 'Grouping in SQL: GROUP BY'], [
  ['GROUP BY өріс — бір топқа бір жол', 'GROUP BY поле — одна строка на группу', 'GROUP BY field: one row per group'],
  ['SUM қосады, COUNT санайды', 'SUM складывает, COUNT считает', 'SUM adds, COUNT counts'],
  ['SELECT-те топ өрісі мен функция ғана', 'В SELECT только поле группы и функции', 'SELECT only the group field and functions'],
], {
  read: [
    `# Неге?

Жиынтық кестенің SQL-дегі баламасы — **GROUP BY**. Деректер қоры миллиондаған жазбаны бір сұраныспен топтай алады, ал нәтиже кестесін есепке, сайтқа немесе диаграммаға бірден беруге болады.

# Қалай?

Сұраныс мына ретпен орындалады (1-сурет):

- FROM books — барлық жазбалар алынады;
- GROUP BY genre — жазбалар жанр бойынша топтарға бөлінеді;
- SUM(qty) — әр топқа функция қолданылады;
- SELECT genre, SUM(qty) — әр топ үшін бір жол шығады.

\`SELECT genre, SUM(qty) FROM books GROUP BY genre;\`

**Топтық функциялар** (агрегатные функции, aggregate functions): SUM — қосынды, COUNT(*) — жазбалар саны, AVG — орташа, MIN мен MAX — ең кіші және ең үлкен. SUM мен COUNT-ты шатастырмау маңызды (2-сурет): SUM өрістің мәндерін қосады, COUNT жолдарды санайды.

Нәтижені сұрыптауға да болады: GROUP BY-дан кейін \`ORDER BY SUM(qty) DESC\` жазылады.

# Мысал

\`SELECT genre, COUNT(*) FROM books GROUP BY genre;\` → Classical 3, History 1, Adventure 3, Detective 1. Ал \`SUM(qty)\` → 17, 6, 24, 5. Екеуі де Classical туралы, бірақ әртүрлі сұраққа жауап береді: «неше атау?» және «неше дана?».

# Жиі қате

SELECT-ке топталмаған өрісті қосу: \`SELECT genre, title, SUM(qty) … GROUP BY genre\`. Classical тобында үш атау бар — қайсысын көрсету керек? Көп деректер қоры мұндай сұранысқа қате береді, ал кейбірі кездейсоқ атауды шығарады. SELECT-те тек GROUP BY өрісі мен топтық функциялар тұрсын.`,
    `# Зачем?

Аналог сводной таблицы в SQL — **GROUP BY**. База данных группирует миллионы записей одним запросом, а итоговую таблицу можно сразу передать в отчёт, на сайт или в диаграмму.

# Как?

Запрос выполняется в таком порядке (рисунок 1):

- FROM books — берутся все записи;
- GROUP BY genre — записи делятся на группы по жанру;
- SUM(qty) — к каждой группе применяется функция;
- SELECT genre, SUM(qty) — на каждую группу выходит одна строка.

\`SELECT genre, SUM(qty) FROM books GROUP BY genre;\`

**Агрегатные функции:** SUM — сумма, COUNT(*) — число записей, AVG — среднее, MIN и MAX — наименьшее и наибольшее. Важно не путать SUM и COUNT (рисунок 2): SUM складывает значения поля, COUNT считает строки.

Результат можно и отсортировать: после GROUP BY пишут \`ORDER BY SUM(qty) DESC\`.

# Пример

\`SELECT genre, COUNT(*) FROM books GROUP BY genre;\` → Classical 3, History 1, Adventure 3, Detective 1. А \`SUM(qty)\` → 17, 6, 24, 5. Оба про Classical, но отвечают на разные вопросы: «сколько названий?» и «сколько экземпляров?».

# Частая ошибка

Добавить в SELECT негруппированное поле: \`SELECT genre, title, SUM(qty) … GROUP BY genre\`. В группе Classical три названия — какое показать? Многие базы данных выдают на такой запрос ошибку, а некоторые выводят случайное название. В SELECT должны стоять только поле GROUP BY и агрегатные функции.`,
    `# Why?

The SQL counterpart of a pivot table is **GROUP BY**. A database groups millions of records with one query, and the result table can go straight into a report, a website or a chart.

# How?

The query runs in this order (figure 1):

- FROM books: all records are taken;
- GROUP BY genre: the records are split into groups by genre;
- SUM(qty): a function is applied to each group;
- SELECT genre, SUM(qty): one row comes out for each group.

\`SELECT genre, SUM(qty) FROM books GROUP BY genre;\`

**Aggregate functions:** SUM is the total, COUNT(*) the number of records, AVG the mean, MIN and MAX the smallest and the largest. Do not mix up SUM and COUNT (figure 2): SUM adds the values of a field, COUNT counts the rows.

The result can be sorted too: after GROUP BY write \`ORDER BY SUM(qty) DESC\`.

# Example

\`SELECT genre, COUNT(*) FROM books GROUP BY genre;\` gives Classical 3, History 1, Adventure 3, Detective 1. \`SUM(qty)\` gives 17, 6, 24, 5. Both are about Classical but answer different questions: “how many titles?” and “how many copies?”.

# Common mistake

Adding a field that is not grouped to SELECT: \`SELECT genre, title, SUM(qty) … GROUP BY genre\`. The Classical group has three titles: which one should be shown? Many databases reject such a query; some show a random title. SELECT should hold only the GROUP BY field and aggregate functions.`,
  ],
  figs: [
    { art: 'groupby-flow', cap: ['GROUP BY сұранысы қалай орындалады', 'Как выполняется запрос с GROUP BY', 'How a GROUP BY query runs'] },
    { art: 'sum-count', cap: ['SUM, COUNT және MAX бір топта', 'SUM, COUNT и MAX в одной группе', 'SUM, COUNT and MAX on one group'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: жазбалар топқа қалай түседі', 'Симуляция: как записи попадают в группы', 'Simulation: how records drop into groups'], [
    ['«Қадам» бас: әр жазба өз жанрының қорабына түседі.', 'Нажми «Шаг»: каждая запись попадает в коробку своего жанра.', 'Press “Step”: each record drops into the box of its genre.'],
    ['SUM, COUNT, MAX, AVG — функцияны ауыстырып, қайта ойнат.', 'Меняй функцию — SUM, COUNT, MAX, AVG — и запускай снова.', 'Switch the function (SUM, COUNT, MAX, AVG) and play again.'],
    ['Соңында әр топтан бір жол шығады.', 'В конце из каждой группы выходит одна строка.', 'At the end each group gives one row.'],
  ]),
  widget: { kind: 'pivot', rows: BOOK_ROWS.map(r => [r[1], r[3], r[5]]), group: 'genre', field: 'qty', agg: 'SUM' },
};

export const kmj25 = {
  codes: ['9.2.2.3'],
  aim: ['Барлық оқушылар: жиынтық кестенің топтап, қорытындылайтынын түсіндіріп, SUMIF арқылы бір топтың қосындысын табады. Көпшілігі: GROUP BY және SUM, COUNT функцияларымен есеп жазады. Кейбірі: GROUP BY мен ORDER BY-ды біріктіріп, SUM мен COUNT айырмасын түсіндіреді.',
    'Все ученики: объясняют, что сводная таблица группирует и подводит итог, и находят сумму группы функцией SUMIF. Большинство: пишут отчёт с GROUP BY и функциями SUM, COUNT. Некоторые: соединяют GROUP BY и ORDER BY и объясняют разницу SUM и COUNT.',
    'All students: explain that a pivot table groups and summarises and find a group total with SUMIF. Most: write a report with GROUP BY and SUM, COUNT. Some: combine GROUP BY with ORDER BY and explain how SUM differs from COUNT.'] as T,
  diff: ['L1: 1-практиканың көмек қадамдары, деңгейлі есептің L1-і, симуляциядағы дайын топтар. L2: SQL-дегі 2–3-практика. L3: ★ MAX және ORDER BY сұранысы, деңгейлі есептің L3-і.',
    'L1: подсказки практики 1, уровень L1 задачи, готовые группы в симуляции. L2: практики 2–3 в SQL. L3: ★ запрос с MAX и ORDER BY, уровень L3.',
    'L1: the hints of practice 1, level L1 of the problem, the ready groups of the simulation. L2: practices 2–3 in SQL. L3: the ★ query with MAX and ORDER BY, level L3.'] as T,
  assess: ['1-практика: 5 критерий, 9 ұпай. 2–3-практика: SQL, нәтиже кестесін сервер салыстырады. ★: 3 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика 1: 5 критериев, 9 баллов. Практики 2–3: SQL, сервер сравнивает итоговую таблицу. ★: 3 балла. Уровневая задача: 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Practice 1: 5 criteria, 9 points. Practices 2–3: SQL, the server compares the result table. ★: 3 points. Levelled problem: 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. SQL жазғанда 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут работы с SQL — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes of SQL, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Екі сұрақты шығарып, «Әр жанрда неше кітап бар екенін қалай тез білеміз?» деп сұрайды.', 'Выводит два вопроса и спрашивает: «Как быстро узнать, сколько книг каждого жанра?»', 'Shows the two questions and asks: “How can we quickly find how many books each genre has?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда SUM, сосын COUNT-пен топтауды қадамдап көрсетеді.', 'Объясняет две страницы учебника. В симуляции по шагам показывает группировку с SUM, затем с COUNT.', 'Explains the two textbook pages. Steps through grouping with SUM, then with COUNT, in the simulation.'],
    ['SQL редакторында GROUP BY сұранысын орындап, SUM-ды COUNT(*)-қа ауыстырады.', 'В SQL-редакторе выполняет запрос с GROUP BY и меняет SUM на COUNT(*).', 'Runs the GROUP BY query in the SQL editor and swaps SUM for COUNT(*).'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға SUMIF-тің үш бөлігін еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает три части SUMIF.', 'Watches the remote and reminds those who struggle of the three parts of SUMIF.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Classical-да SUM 17, ал COUNT 3 — неге?»', 'Устный вопрос: «Почему у Classical SUM = 17, а COUNT = 3?»', 'Oral question: “Why is SUM 17 but COUNT 3 for Classical?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, SQL нәтижесі, деңгейлі есеп.', 'Проверяет сервер: критерии таблицы, результат SQL, уровневая задача.', 'The server marks: the sheet criteria, the SQL result and the levelled problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
