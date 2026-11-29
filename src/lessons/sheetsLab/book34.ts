// Informatics 8, lesson 3.4: the textbook pages (guide v0.9.1), the COUNTIF / SUMIF / AVERAGEIF simulation and the ҚМЖ fields.
import { info, type T } from './dsl';

export const page1 = info('explain', ['Деректерді талдау: сұрақтан қорытындыға', 'Анализ данных: от вопроса к выводу', 'Data analysis: from a question to a conclusion'], [
  ['Сұрақ → деректер → есептеу → диаграмма → қорытынды', 'Вопрос → данные → расчёт → диаграмма → вывод', 'Question → data → calculation → chart → conclusion'],
  ['Салыстыру — бағаналы, уақыт — сызықты, үлес — дөңгелек', 'Сравнение — столбцы, время — линия, доля — круг', 'Compare: columns; over time: line; shares: pie'],
  ['Қорытындыда сан болуы керек', 'В выводе должны быть числа', 'A conclusion must name numbers'],
], {
  read: [
    `# Неге?

Мектепте олимпиада өтті, кестеде 8 оқушының сыныбы мен ұпайы бар. Директор сұрайды: «Қай сынып жақсы дайындалған?» Кестеге жай қарап отырып жауап беру қиын: сандар көп, ал көзбен шамалау қателеседі. **Деректерді талдау** (анализ данных, data analysis) — сұраққа сандармен дәлелденген жауап табу.

# Қалай?

Талдау бес қадаммен жүреді (1-сурет):

- **Сұрақ қой.** Нақты сұрақ: «8A мен 8B-ның орташа ұпайы қандай?»
- **Деректерді дайында.** Кестеде әр өріс өз бағанында болсын, қате жазылған мән болмасын (8А мен 8A — кесте үшін екі түрлі мәтін).
- **Есепте.** Формулалар мен функциялар: SUM, AVERAGE, COUNTIF, SUMIF.
- **Көрсет.** Нәтижеге сай диаграмма сал (2-сурет): мәндерді салыстыру үшін — бағаналы, уақыт бойынша өзгеріс үшін — сызықты, бүтіннің үлесі үшін — дөңгелек диаграмма.
- **Қорытынды жаз.** Сұраққа сөзбен жауап бер және оны санмен дәлелде.

# Мысал

Сұрақ: «Қай сынып көп ұпай жинады?» Есептеу: 8A — 21 + 25 + 22 = 68, 8B — 18 + 20 + 26 = 64, 8C — 15 + 17 = 32. Бағаналы диаграмма үш бағананы салыстырады. Қорытынды: «Ең көп ұпайды 8A жинады — 68, бұл 8B-дан 4 ұпай көп».

# Жиі қате

Қорытындыны сансыз жазу: «8A жақсы». Мұндай сөйлем ештеңені дәлелдемейді. Сонымен қатар диаграмма түрін қате таңдау: сыныптарды салыстыру үшін дөңгелек диаграмма жарамайды, өйткені ол бүтіннің бөліктерін көрсетеді.`,
    `# Зачем?

В школе прошла олимпиада, в таблице класс и баллы 8 учеников. Директор спрашивает: «Какой класс подготовился лучше?» Просто глядя на таблицу, ответить трудно: чисел много, а оценка «на глаз» ошибается. **Анализ данных** — это поиск ответа на вопрос, доказанного числами.

# Как?

Анализ идёт в пять шагов (рисунок 1):

- **Поставь вопрос.** Конкретный: «Каков средний балл 8A и 8B?»
- **Подготовь данные.** Каждое поле — в своём столбце, без ошибок в записи (8А и 8A для таблицы — два разных текста).
- **Посчитай.** Формулы и функции: SUM, AVERAGE, COUNTIF, SUMIF.
- **Покажи.** Построй подходящую диаграмму (рисунок 2): для сравнения значений — столбчатую, для изменения во времени — линейную, для долей целого — круговую.
- **Напиши вывод.** Ответь на вопрос словами и подтверди числом.

# Пример

Вопрос: «Какой класс набрал больше баллов?» Расчёт: 8A — 21 + 25 + 22 = 68, 8B — 18 + 20 + 26 = 64, 8C — 15 + 17 = 32. Столбчатая диаграмма сравнивает три столбца. Вывод: «Больше всех набрал 8A — 68, это на 4 балла больше, чем 8B».

# Частая ошибка

Писать вывод без чисел: «8A лучше». Такая фраза ничего не доказывает. Ещё ошибка — неверный вид диаграммы: для сравнения классов круговая не подходит, ведь она показывает части одного целого.`,
    `# Why?

The school held an olympiad, and a table lists the class and points of 8 students. The head teacher asks: “Which class was best prepared?” Just looking at the table, that is hard to answer: there are many numbers, and guessing by eye goes wrong. **Data analysis** means finding an answer to a question that is backed by numbers.

# How?

An analysis takes five steps (figure 1):

- **Ask a question.** A precise one: “What is the mean score of 8A and of 8B?”
- **Prepare the data.** Every field in its own column, no typing mistakes (8А with a Cyrillic А and 8A are two different texts for the sheet).
- **Calculate.** Formulas and functions: SUM, AVERAGE, COUNTIF, SUMIF.
- **Show it.** Draw a chart that fits (figure 2): a column chart to compare values, a line chart for change over time, a pie chart for shares of a whole.
- **Write a conclusion.** Answer the question in words and back it with a number.

# Example

Question: “Which class scored most?” Calculation: 8A — 21 + 25 + 22 = 68, 8B — 18 + 20 + 26 = 64, 8C — 15 + 17 = 32. A column chart compares the three columns. Conclusion: “8A scored most, 68 points, 4 more than 8B.”

# Common mistake

Writing a conclusion without numbers: “8A is better.” Such a sentence proves nothing. Another slip is the wrong chart: a pie chart does not suit comparing classes, because it shows the parts of one whole.`,
  ],
  figs: [
    { art: 'analysis', cap: ['Талдаудың бес қадамы', 'Пять шагов анализа', 'The five steps of an analysis'] },
    { art: 'charts', cap: ['Диаграмма түрі сұраққа қарай таңдалады', 'Вид диаграммы выбирают по вопросу', 'The chart type follows the question'] },
  ],
});

export const page2 = info('explain', ['Шарты бар функциялар: COUNTIF, SUMIF, AVERAGEIF', 'Функции с условием: COUNTIF, SUMIF, AVERAGEIF', 'Functions with a condition: COUNTIF, SUMIF, AVERAGEIF'], [
  ['COUNTIF(қайда; шарт) — санайды', 'COUNTIF(где; условие) — считает', 'COUNTIF(where; condition) counts'],
  ['SUMIF(қайда; шарт; нені қосу) — қосады', 'SUMIF(где; условие; что складывать) — суммирует', 'SUMIF(where; condition; what to add) adds'],
  ['Шарт әрқашан тырнақшада: "8A", ">20"', 'Условие всегда в кавычках: "8A", ">20"', 'The condition always goes in quotes: "8A", ">20"'],
], {
  read: [
    `# Неге?

SUM барлық санды қосады, AVERAGE барлығының орташасын табады. Бірақ бізге көбіне «барлығы» емес, бір топ керек: тек 8B оқушылары, тек 20-дан жоғары ұпайлар. Мұндай сұрақтарға **шарты бар функциялар** жауап береді.

# Қалай?

Үш функцияның құрылымы ұқсас (1-сурет):

- \`=COUNTIF(A2:A9;"8B")\` — A2:A9 ішінен шартқа сай ұяшықтарды **санайды**;
- \`=SUMIF(A2:A9;"8A";B2:B9)\` — A бағанынан 8A-ны іздейді, табылған жолдардағы B мәндерін **қосады**;
- \`=AVERAGEIF(A2:A9;"8B";B2:B9)\` — сол жолдардың **орташасын** табады. Ол SUMIF нәтижесін COUNTIF нәтижесіне бөлумен бірдей.

Бірінші аргумент — **қайдан іздеу**, екіншісі — **шарт**, үшіншісі — **нені қосу немесе орташасын табу**. COUNTIF-те үшінші аргумент жоқ. Егер шарт сандармен салыстыру болса, бірінші аргумент сандар бағаны болады: \`=COUNTIF(B2:B9;">20")\`.

# Мысал

Ұпайлар: 8A — 21, 25, 22; 8B — 18, 20, 26; 8C — 15, 17. Онда COUNTIF(…;"8B") = 3, SUMIF(…;"8A";…) = 68, AVERAGEIF(…;"8B";…) = 64 ÷ 3 ≈ 21,33, ал COUNTIF(B2:B9;">20") = 4 (21, 25, 22, 26).

# Жиі қате

- Шартты тырнақшасыз жазу: \`=COUNTIF(A2:A9;8B)\` — кесте қате береді (2-сурет). Белгісі бар шарт та тырнақшада: ">20".
- SUMIF-те диапазондарды ауыстырып алу: \`=SUMIF(B2:B9;"8A";A2:A9)\`. Онда кесте 8A-ны ұпайлар ішінен іздейді де, 0 береді.`,
    `# Зачем?

SUM складывает все числа, AVERAGE находит среднее всех. Но нам чаще нужна не «вся таблица», а одна группа: только ученики 8B, только баллы выше 20. На такие вопросы отвечают **функции с условием**.

# Как?

Три функции устроены похоже (рисунок 1):

- \`=COUNTIF(A2:A9;"8B")\` — **считает** ячейки A2:A9, подходящие под условие;
- \`=SUMIF(A2:A9;"8A";B2:B9)\` — ищет 8A в столбце A и **складывает** значения B в найденных строках;
- \`=AVERAGEIF(A2:A9;"8B";B2:B9)\` — находит **среднее** этих строк. Это то же, что результат SUMIF, делённый на результат COUNTIF.

Первый аргумент — **где искать**, второй — **условие**, третий — **что складывать или усреднять**. У COUNTIF третьего аргумента нет. Если условие — сравнение с числом, первым аргументом будет столбец чисел: \`=COUNTIF(B2:B9;">20")\`.

# Пример

Баллы: 8A — 21, 25, 22; 8B — 18, 20, 26; 8C — 15, 17. Тогда COUNTIF(…;"8B") = 3, SUMIF(…;"8A";…) = 68, AVERAGEIF(…;"8B";…) = 64 ÷ 3 ≈ 21,33, а COUNTIF(B2:B9;">20") = 4 (21, 25, 22, 26).

# Частая ошибка

- Писать условие без кавычек: \`=COUNTIF(A2:A9;8B)\` — таблица выдаст ошибку (рисунок 2). Условие со знаком тоже в кавычках: ">20".
- Перепутать диапазоны в SUMIF: \`=SUMIF(B2:B9;"8A";A2:A9)\`. Тогда таблица ищет 8A среди баллов и даёт 0.`,
    `# Why?

SUM adds every number and AVERAGE finds the mean of all of them. But we usually need not “the whole table” but one group: only the 8B students, only scores above 20. **Functions with a condition** answer such questions.

# How?

The three functions are built alike (figure 1):

- \`=COUNTIF(A2:A9;"8B")\` **counts** the cells of A2:A9 that meet the condition;
- \`=SUMIF(A2:A9;"8A";B2:B9)\` looks for 8A in column A and **adds** the B values of the rows it finds;
- \`=AVERAGEIF(A2:A9;"8B";B2:B9)\` finds the **mean** of those rows. It equals the SUMIF result divided by the COUNTIF result.

The first argument is **where to look**, the second the **condition**, the third **what to add or average**. COUNTIF has no third argument. If the condition compares numbers, the first argument is the column of numbers: \`=COUNTIF(B2:B9;">20")\`.

# Example

Points: 8A — 21, 25, 22; 8B — 18, 20, 26; 8C — 15, 17. Then COUNTIF(…;"8B") = 3, SUMIF(…;"8A";…) = 68, AVERAGEIF(…;"8B";…) = 64 ÷ 3 ≈ 21.33, and COUNTIF(B2:B9;">20") = 4 (21, 25, 22, 26).

# Common mistake

- Writing the condition without quotes: \`=COUNTIF(A2:A9;8B)\` gives an error (figure 2). A condition with a sign goes in quotes too: ">20".
- Swapping the ranges in SUMIF: \`=SUMIF(B2:B9;"8A";A2:A9)\`. The sheet then looks for 8A among the points and returns 0.`,
  ],
  figs: [
    { art: 'sumif-parts', cap: ['SUMIF-тің үш бөлігі: қайда іздеу, нені табу, нені қосу', 'Три части SUMIF: где искать, что найти, что сложить', 'The three parts of SUMIF: where to look, what to find, what to add'] },
    { art: 'crit-quotes', cap: ['Шарт тырнақшада жазылады', 'Условие пишется в кавычках', 'The condition is written in quotes'] },
  ],
});

export const page3 = info('explain', ['Орны бойынша: LARGE, SMALL. Сұрыптау мен сүзгі', 'По месту: LARGE, SMALL. Сортировка и фильтр', 'By rank: LARGE, SMALL. Sorting and filtering'], [
  ['LARGE(диапазон; k) — k-шы ең үлкен', 'LARGE(диапазон; k) — k-е по величине', 'LARGE(range; k): the k-th largest'],
  ['SMALL(диапазон; k) — k-шы ең кіші', 'SMALL(диапазон; k) — k-е с конца', 'SMALL(range; k): the k-th smallest'],
  ['Сұрыптауда бүкіл кестені белгіле', 'При сортировке выделяй всю таблицу', 'Select the whole table before sorting'],
], {
  read: [
    `# Неге?

Олимпиадада тек бірінші орынды ғана емес, жүлделі үш орынды да білгіміз келеді. MAX тек ең үлкенін береді. Екінші, үшінші орынды табу үшін басқа құрал керек.

# Қалай?

\`=LARGE(B2:B9;k)\` — диапазондағы k-шы ең үлкен мән, \`=SMALL(B2:B9;k)\` — k-шы ең кіші мән. LARGE(…;1) MAX-пен, SMALL(…;1) MIN-мен бірдей (1-сурет).

Кестенің өзін ретке келтіру де пайдалы. **Сұрыптау** (сортировка, sorting) жолдарды бір баған бойынша өсу немесе кему ретімен орналастырады. **Сүзгі** (фильтр, filter) шартқа сай емес жолдарды уақытша жасырады, бірақ өшірмейді. ClassFlow кестесінде бұл құралдар панельде тұр: ↓ «Кему ретімен сұрыптау» және «Сүзгі».

# Мысал

Ұпайлар: 21, 18, 25, 15, 20, 22, 17, 26. Ойша сұрыптасақ: 26, 25, 22, 21, 20, 18, 17, 15. Онда \`=LARGE(B2:B9;2)\` = 25 (екінші орын), \`=SMALL(B2:B9;2)\` = 17. Ал «20 және одан жоғары» сүзгісі қойылса, 5 жол көрінеді, қалған 3 жол жасырылады.

# Жиі қате

Бір бағанды ғана сұрыптау. Егер тек ұпайлар бағанын белгілеп сұрыптасаң, аттар орнында қалады да, оқушылар басқа біреудің ұпайын «алып» қояды (2-сурет). Сұрыптау алдында тақырыптан басқа бүкіл кестені белгіле.`,
    `# Зачем?

На олимпиаде хочется знать не только первое место, но и три призовых. MAX даёт только наибольшее. Чтобы найти второе и третье, нужен другой инструмент.

# Как?

\`=LARGE(B2:B9;k)\` — k-е по величине значение диапазона, \`=SMALL(B2:B9;k)\` — k-е наименьшее. LARGE(…;1) совпадает с MAX, а SMALL(…;1) — с MIN (рисунок 1).

Полезно и упорядочить саму таблицу. **Сортировка** расставляет строки по одному столбцу по возрастанию или убыванию. **Фильтр** временно скрывает строки, не подходящие под условие, но не удаляет их. В таблице ClassFlow эти инструменты на панели: ↓ «Сортировка по убыванию» и «Фильтр».

# Пример

Баллы: 21, 18, 25, 15, 20, 22, 17, 26. Отсортируем мысленно: 26, 25, 22, 21, 20, 18, 17, 15. Тогда \`=LARGE(B2:B9;2)\` = 25 (второе место), \`=SMALL(B2:B9;2)\` = 17. А с фильтром «20 и выше» видны 5 строк, остальные 3 скрыты.

# Частая ошибка

Сортировать один столбец. Если выделить только баллы и отсортировать, имена останутся на месте, и ученики «получат» чужие баллы (рисунок 2). Перед сортировкой выделяй всю таблицу, кроме заголовка.`,
    `# Why?

At an olympiad we want to know not only first place but all three prize places. MAX gives only the largest. Finding second and third place takes another tool.

# How?

\`=LARGE(B2:B9;k)\` is the k-th largest value of the range, \`=SMALL(B2:B9;k)\` the k-th smallest. LARGE(…;1) equals MAX and SMALL(…;1) equals MIN (figure 1).

It also helps to put the table itself in order. **Sorting** arranges the rows by one column in ascending or descending order. A **filter** hides the rows that do not meet a condition for a while, but does not delete them. In the ClassFlow sheet these tools are on the toolbar: ↓ “Sort descending” and “Filter”.

# Example

Points: 21, 18, 25, 15, 20, 22, 17, 26. Sorted in your head: 26, 25, 22, 21, 20, 18, 17, 15. So \`=LARGE(B2:B9;2)\` = 25 (second place) and \`=SMALL(B2:B9;2)\` = 17. With the filter “20 and above” five rows show and the other three are hidden.

# Common mistake

Sorting one column only. Select just the points and sort, and the names stay where they were, so students “get” someone else's points (figure 2). Before sorting, select the whole table except the header.`,
  ],
  figs: [
    { art: 'large-small', cap: ['LARGE және SMALL: k-шы орындағы мән', 'LARGE и SMALL: значение на k-м месте', 'LARGE and SMALL: the value in k-th place'] },
    { art: 'sort-broken', cap: ['Бір бағанды сұрыптау аттарды шатастырады', 'Сортировка одного столбца путает имена', 'Sorting one column mixes up the names'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: функция шартты қалай тексереді', 'Симуляция: как функция проверяет условие', 'Simulation: how a function checks a condition'], [
    ['Функцияны таңда, шартты жаз, «Қадам» бас: функция жолдарды жоғарыдан төмен тексереді.', 'Выбери функцию, впиши условие, нажми «Шаг»: функция проверяет строки сверху вниз.', 'Pick a function, type a condition, press “Step”: the function checks the rows top to bottom.'],
    ['Сай келген жол жанады, санауыш пен қосынды өседі.', 'Подходящая строка подсвечивается, счётчик и сумма растут.', 'A matching row lights up; the count and the sum grow.'],
    ['">20" сияқты шарт ұпайларға, "8A" сияқты шарт сыныптарға қолданылады.', 'Условие вида ">20" проверяет баллы, а вида "8A" — классы.', 'A condition like ">20" checks the points; one like "8A" checks the classes.'],
  ]),
  widget: { kind: 'cntif', rows: [['8A', 21], ['8B', 18], ['8A', 25], ['8C', 15], ['8B', 20], ['8A', 22], ['8C', 17], ['8B', 26]], fn: 'SUMIF', crit: '8A', presets: ['8A', '8B', '>20', '<=18'] },
};

export const kmj34 = {
  codes: ['8.2.2.3', '8.2.2.4'],
  aim: ['Барлық оқушылар: талдаудың бес қадамын атап, COUNTIF функциясымен шартқа сай ұяшықтарды санайды. Көпшілігі: SUMIF, AVERAGEIF, LARGE функцияларын дұрыс аргументтермен жазып, диаграмма түрін таңдайды. Кейбірі: бірнеше функцияның нәтижесін салыстырып, сандары бар қорытынды жазады.',
    'Все ученики: называют пять шагов анализа и считают ячейки по условию функцией COUNTIF. Большинство: записывают SUMIF, AVERAGEIF, LARGE с верными аргументами и выбирают вид диаграммы. Некоторые: сравнивают результаты нескольких функций и пишут вывод с числами.',
    'All students: name the five steps of an analysis and count matching cells with COUNTIF. Most: write SUMIF, AVERAGEIF and LARGE with the right arguments and choose a chart type. Some: compare the results of several functions and write a conclusion with numbers.'] as T,
  diff: ['L1: 1-практиканың B11 (COUNTIF) және деңгейлі есептің L1-і, симуляциядағы дайын шарттар. L2: SUMIF, AVERAGEIF, LARGE, сұрыптау және сүзгі. L3: ★ COUNTIF ">=4" есебі және деңгейлі есептің L3-і. Қиналған оқушы көршісімен жұппен тексереді.',
    'L1: B11 практики 1 (COUNTIF) и уровень L1 задачи, готовые условия в симуляции. L2: SUMIF, AVERAGEIF, LARGE, сортировка и фильтр. L3: ★ задача на COUNTIF ">=4" и уровень L3. Затрудняющийся проверяет работу в паре с соседом.',
    'L1: B11 of practice 1 (COUNTIF), level L1 of the problem and the ready conditions of the simulation. L2: SUMIF, AVERAGEIF, LARGE, sorting and filtering. L3: the ★ COUNTIF ">=4" problem and level L3. A student who struggles checks with a partner.'] as T,
  assess: ['1-практика: 6 критерий, 10 ұпай. 2-практика (сұрыптау, сүзгі): 4 критерий, 7 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. ★ есеп: 3 ұпай. Тест: 2 сұрақ. Сервер тексереді, қайта жібергенде ең көбі 80%. Қалыптастырушы бағалау: ауызша қорытынды, «бас бармақ».',
    'Практика 1: 6 критериев, 10 баллов. Практика 2 (сортировка, фильтр): 4 критерия, 7 баллов. Уровневая задача: 1 + 2 + 3 балла. Задача ★: 3 балла. Тест: 2 вопроса. Проверяет сервер, при повторной отправке не больше 80%. Формативное: устный вывод, «большой палец».',
    'Practice 1: 6 criteria, 10 points. Practice 2 (sorting, filter): 4 criteria, 7 points. Levelled problem: 1 + 2 + 3 points. ★ problem: 3 points. Test: 2 questions. The server marks; a resend gets at most 80%. Formative: an oral conclusion, thumbs up/down.'] as T,
  health: ['Экранға дейін 50–70 см. Практиканың ортасында 1 минут сергіту: иықты айналдыру, алысқа қарау. Құрылғы үстел үстінде, сымдарға тиіспейміз.',
    'До экрана 50–70 см. В середине практики минута разминки: покрутить плечами, посмотреть вдаль. Устройство на столе, провода не трогаем.',
    'Keep 50–70 cm from the screen. A one-minute break mid-practice: roll the shoulders, look into the distance. Devices stay on the desk; do not touch the cables.'] as T,
  t: [
    ['Екі сұрақты шығарып, «Қай сынып жақсы дайындалғанын қалай білеміз?» деп сұрайды.', 'Выводит два вопроса и спрашивает: «Как узнать, какой класс подготовился лучше?»', 'Shows the two questions and asks: “How do we find out which class was best prepared?”'],
    ['Үш оқулық бетін түсіндіреді. Симуляцияда SUMIF "8A", сосын COUNTIF ">20" және AVERAGEIF "8B" көрсетеді.', 'Объясняет три страницы учебника. В симуляции показывает SUMIF "8A", затем COUNTIF ">20" и AVERAGEIF "8B".', 'Explains the three textbook pages. In the simulation shows SUMIF "8A", then COUNTIF ">20" and AVERAGEIF "8B".'],
    ['Бағалар мысалын тақтада оқушылармен бірге шығарып, қорытындыны сөзбен айтқызады.', 'Решает пример с оценками на доске вместе с классом и просит сформулировать вывод.', 'Works through the marks example with the class and asks for the conclusion in words.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға SUMIF-тің үш бөлігін еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает три части SUMIF.', 'Watches the remote and reminds those who struggle of the three parts of SUMIF.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «SUMIF-тің үшінші аргументі не үшін керек?»', 'Устный вопрос: «Зачем третий аргумент SUMIF?»', 'Oral question: “What is the third argument of SUMIF for?”'],
    ['Ауызша қорытынды, «бас бармақ».', 'Устный вывод, «большой палец».', 'An oral conclusion, thumbs up/down.'],
    ['Сервер тексереді: 10 + 7 + 6 ұпай, ★ 3 ұпай.', 'Проверяет сервер: 10 + 7 + 6 баллов, ★ 3 балла.', 'The server marks: 10 + 7 + 6 points, ★ 3 points.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
