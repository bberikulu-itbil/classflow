// Informatics 9, lesson 2.6: the textbook pages (guide v0.10), the chart simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';

export const page1 = info('explain', ['Диаграмма түрлері: қайсысын таңдаймыз?', 'Виды диаграмм: какую выбрать?', 'Chart types: which one to choose?'], [
  ['Бағанды — топтарды салыстырады', 'Столбчатая — сравнивает группы', 'Bar: compares groups'],
  ['Сызықтық — уақыт бойынша өзгеріс', 'Линейная — изменение во времени', 'Line: change over time'],
  ['Дөңгелек — бүтіннің бөліктері, барлығы 100%', 'Круговая — части целого, всего 100%', 'Pie: parts of a whole, 100% in all'],
], {
  read: [
    `# Неге?

Кітапхана кестесінде сандар көп: 17, 6, 24, 5. Қай жанр ең көп екенін табу үшін әр санды оқып, салыстыру керек. **Диаграмма** (диаграмма, chart) — сандарды суретке айналдыратын құрал. Оған бір қарағанда қорытынды көрінеді: ең биік баған — ең көп жанр.

# Қалай?

Диаграмманың түрі деректерге қойылған сұраққа қарай таңдалады (1-сурет):

- **бағанды диаграмма** (столбчатая, bar chart) — «қайсысы көп?»: топтарды өзара салыстырады;
- **сызықтық диаграмма** (линейная, line chart) — «қалай өзгерді?»: айлар, жылдар бойынша өзгерісті көрсетеді;
- **дөңгелек диаграмма** (круговая, pie chart) — «қандай үлес?»: бүтіннің бөліктерін көрсетеді.

Дөңгелек диаграммада әр сектордың бұрышы үлеске тең: **үлес = мән ÷ барлығы**, **бұрыш = үлес × 360°** (2-сурет). Барлық сектор қосылып, 100% = 360° болады.

# Мысал

Кітапханада 52 дана кітап бар. Adventure жанры — 24 дана. Үлесі: 24 ÷ 52 ≈ 0,46, яғни 46%. Сектордың бұрышы: 0,46 × 360° ≈ 166°. Classical: 17 ÷ 52 ≈ 33%, бұрышы ≈ 118°. Ең кіші сектор — Detective: 5 ÷ 52 ≈ 10%.

# Жиі қате

Уақытсыз деректерге сызықтық диаграмма салу. Жанрлардың арасында «бұрын» мен «кейін» жоқ, ал сызық олардың арасында өсу не кему бар сияқты көрсетеді. Екінші қате — бүтін емес деректерге дөңгелек диаграмма салу: айлар бойынша сатылым бір бүтіннің бөліктері емес.`,
    `# Зачем?

В таблице библиотеки много чисел: 17, 6, 24, 5. Чтобы понять, какой жанр самый большой, нужно прочитать и сравнить каждое число. **Диаграмма** (chart) превращает числа в рисунок. С одного взгляда виден вывод: самый высокий столбец — самый большой жанр.

# Как?

Вид диаграммы выбирают по вопросу к данным (рисунок 1):

- **столбчатая диаграмма** (bar chart) — «что больше?»: сравнивает группы между собой;
- **линейная диаграмма** (line chart) — «как изменилось?»: показывает изменение по месяцам, годам;
- **круговая диаграмма** (pie chart) — «какая доля?»: показывает части целого.

На круговой диаграмме угол каждого сектора равен доле: **доля = значение ÷ всего**, **угол = доля × 360°** (рисунок 2). Все секторы вместе дают 100% = 360°.

# Пример

В библиотеке 52 экземпляра книг. Жанр Adventure — 24 штуки. Доля: 24 ÷ 52 ≈ 0,46, то есть 46%. Угол сектора: 0,46 × 360° ≈ 166°. Classical: 17 ÷ 52 ≈ 33%, угол ≈ 118°. Самый маленький сектор — Detective: 5 ÷ 52 ≈ 10%.

# Частая ошибка

Строить линейную диаграмму по данным без времени. Между жанрами нет «раньше» и «позже», а линия создаёт видимость роста или падения. Вторая ошибка — круговая диаграмма для данных, которые не составляют целое: продажи по месяцам не являются частями одного целого.`,
    `# Why?

The library table holds many numbers: 17, 6, 24, 5. To see which genre is the largest you have to read and compare each number. A **chart** turns numbers into a picture. One glance gives the answer: the tallest bar is the largest genre.

# How?

The chart type depends on the question you ask the data (figure 1):

- a **bar chart** answers “which is bigger?”: it compares groups with each other;
- a **line chart** answers “how did it change?”: it shows change over months or years;
- a **pie chart** answers “what share?”: it shows the parts of a whole.

On a pie chart the angle of each slice matches its share: **share = value ÷ total**, **angle = share × 360°** (figure 2). All the slices together make 100% = 360°.

# Example

The library has 52 copies. Adventure has 24. Its share is 24 ÷ 52 ≈ 0.46, that is 46%. The angle of the slice is 0.46 × 360° ≈ 166°. Classical: 17 ÷ 52 ≈ 33%, an angle of about 118°. The smallest slice is Detective: 5 ÷ 52 ≈ 10%.

# Common mistake

Drawing a line chart for data that has no time in it. Genres have no “before” and “after”, yet a line suggests growth or a fall between them. The second mistake is a pie chart for data that is not one whole: sales by month are not parts of one whole.`,
  ],
  figs: [
    { art: 'chart-types', cap: ['Үш түр — үш сұрақ: салыстыру, өзгеріс, үлес', 'Три вида — три вопроса: сравнение, изменение, доля', 'Three types, three questions: compare, change, share'] },
    { art: 'chart-pie-math', cap: ['Дөңгелек диаграмма: үлес пен бұрыш', 'Круговая диаграмма: доля и угол', 'A pie chart: share and angle'] },
  ],
});

export const page2 = info('explain', ['Деректер қорынан диаграммаға', 'От базы данных к диаграмме', 'From a database to a chart'], [
  ['Алдымен қорытынды кесте, сосын диаграмма', 'Сначала итоговая таблица, потом диаграмма', 'First the summary table, then the chart'],
  ['Бір жол = бір баған не бір сектор', 'Одна строка = один столбец или сектор', 'One row = one bar or one slice'],
  ['Бағанды диаграммада ось 0-ден басталады', 'У столбчатой диаграммы ось с нуля', 'A bar chart’s axis starts at 0'],
], {
  code: 'SELECT genre, SUM(qty) AS total\nFROM books\nGROUP BY genre\nORDER BY total DESC;',
  read: [
    `# Неге?

Деректер қорында 8 жазба емес, 8000 жазба болуы мүмкін. Әр кітапты диаграммаға бөлек баған етіп салсақ, сурет оқылмайды. Сондықтан диаграмма **қорытынды кестеден** салынады: әр топқа бір жол.

# Қалай?

Жұмыс үш қадаммен жүреді (1-сурет):

- **сұраныс** қорытынды кесте береді: \`SELECT genre, SUM(qty) AS total FROM books GROUP BY genre;\` (2.5-сабақ);
- кестеде **ауқымды белгілейміз**: тақырыптары бар A1:B5;
- **диаграмма** батырмасын басып, түрін таңдаймыз. Google Sheets-те: Insert → Chart, сосын Chart editor ішінде Chart type.

\`AS total\` бағанға түсінікті ат береді, ол диаграмманың жазуына шығады. \`ORDER BY total DESC\` бағандарды үлкенінен кішісіне қарай тізеді, ал \`LIMIT 3\` тек алғашқы үш жолды қалдырады.

Диаграмма деректерге байланған: кестедегі сан өзгерсе, сурет өзі қайта сызылады.

# Мысал

Сұраныс нәтижесі: Adventure 24, Classical 17, History 6, Detective 5. Бағанды диаграммада Adventure бағаны ең биік. Бағандар биіктігі мәнге пропорционал: Classical бағаны Adventure бағанының 17 ÷ 24 ≈ 71% бөлігіндей.

# Жиі қате

Бағанды диаграмманың осін 0-ден емес, мысалы 15-тен бастау (2-сурет). Сонда 24 саны 17-ден төрт есе үлкен болып көрінеді, ал шын мәнінде ол 1,4 есе ғана үлкен. Мұндай диаграмма оқырманды адастырады. Екінші қате — қорытынды емес, бүкіл кестені белгілеу: диаграммада әр кітап бөлек баған болып, жанрлар салыстырылмайды.`,
    `# Зачем?

В базе данных может быть не 8, а 8000 записей. Если каждую книгу нарисовать отдельным столбцом, рисунок станет нечитаемым. Поэтому диаграмму строят по **итоговой таблице**: одна строка на группу.

# Как?

Работа идёт в три шага (рисунок 1):

- **запрос** даёт итоговую таблицу: \`SELECT genre, SUM(qty) AS total FROM books GROUP BY genre;\` (урок 2.5);
- в таблице **выделяем диапазон** с заголовками: A1:B5;
- нажимаем кнопку **диаграммы** и выбираем вид. В Google Sheets: Insert → Chart, затем Chart type в Chart editor.

\`AS total\` даёт столбцу понятное имя, оно попадает в подпись диаграммы. \`ORDER BY total DESC\` выстраивает столбцы от большего к меньшему, а \`LIMIT 3\` оставляет только первые три строки.

Диаграмма связана с данными: если число в таблице изменится, рисунок перестроится сам.

# Пример

Результат запроса: Adventure 24, Classical 17, History 6, Detective 5. На столбчатой диаграмме столбец Adventure самый высокий. Высоты пропорциональны значениям: столбец Classical составляет 17 ÷ 24 ≈ 71% столбца Adventure.

# Частая ошибка

Начинать ось столбчатой диаграммы не с 0, а, например, с 15 (рисунок 2). Тогда 24 выглядит в четыре раза больше 17, хотя на деле больше всего в 1,4 раза. Такая диаграмма вводит читателя в заблуждение. Вторая ошибка — выделить не итог, а всю таблицу: каждая книга станет отдельным столбцом, и жанры уже не сравнить.`,
    `# Why?

A database may hold 8000 records, not 8. Drawing every book as its own bar would make the picture unreadable. So a chart is drawn from a **summary table**: one row per group.

# How?

The work takes three steps (figure 1):

- a **query** gives the summary table: \`SELECT genre, SUM(qty) AS total FROM books GROUP BY genre;\` (lesson 2.5);
- in the sheet we **select the range** with its headings: A1:B5;
- we press the **chart** button and choose the type. In Google Sheets: Insert → Chart, then Chart type in the Chart editor.

\`AS total\` gives the column a clear name, which becomes the label of the chart. \`ORDER BY total DESC\` lines the bars up from largest to smallest, and \`LIMIT 3\` keeps only the first three rows.

The chart is tied to the data: when a number in the table changes, the picture redraws itself.

# Example

The query returns Adventure 24, Classical 17, History 6, Detective 5. On the bar chart the Adventure bar is the tallest. Heights are proportional to the values: the Classical bar is 17 ÷ 24 ≈ 71% of the Adventure bar.

# Common mistake

Starting the axis of a bar chart at, say, 15 instead of 0 (figure 2). Then 24 looks four times bigger than 17, though it is only 1.4 times bigger. Such a chart misleads the reader. Another mistake is selecting the whole table instead of the summary: every book becomes its own bar and the genres can no longer be compared.`,
  ],
  figs: [
    { art: 'chart-flow', cap: ['Сұраныс → қорытынды кесте → диаграмма', 'Запрос → итоговая таблица → диаграмма', 'Query → summary table → chart'] },
    { art: 'chart-axis', cap: ['Жиі қате: ось 0-ден басталмаған', 'Частая ошибка: ось начинается не с нуля', 'Common mistake: the axis does not start at 0'] },
  ],
});

const GENRES: [string, number][] = [['Classical', 17], ['History', 6], ['Adventure', 24], ['Detective', 5]];
export const sim = {
  ...info('example', ['Симуляция: кестеден диаграммаға', 'Симуляция: из таблицы в диаграмму', 'Simulation: from a table to a chart'], [
    ['«Қадам» бас: кестенің әр жолы бір баған, нүкте не сектор болады.', 'Нажми «Шаг»: каждая строка становится столбцом, точкой или сектором.', 'Press “Step”: each row becomes a bar, a point or a slice.'],
    ['Түрін ауыстыр: бағанды, сызықтық, дөңгелек — соңында жарай ма, жоқ па, айтылады.', 'Меняй вид: столбчатая, линейная, круговая — в конце скажут, подходит ли он.', 'Switch the type (bar, line, pie): at the end it says whether it fits.'],
    ['Мәнді өзгерт: биіктік, үлес пен бұрыш қайта есептеледі.', 'Измени значение: высота, доля и угол пересчитаются.', 'Change a value: the height, share and angle are worked out again.'],
  ]),
  widget: { kind: 'chart', type: 'bar', sets: [
    { name: ['Жанрлар', 'Жанры', 'Genres'], rows: GENRES },
    { name: ['Айлар (берілген кітаптар)', 'Месяцы (выданные книги)', 'Months (books lent)'], time: true, rows: [['Sep', 40], ['Oct', 55], ['Nov', 62], ['Dec', 48]] },
  ] },
};

export const kmj26 = {
  codes: ['9.2.2.3'],
  aim: ['Барлық оқушылар: бағанды, сызықтық және дөңгелек диаграмманың қай сұраққа жауап беретінін атайды. Көпшілігі: диаграммаға қорытынды кестені сұраныспен дайындап, кестеде диаграмма салады. Кейбірі: сектордың үлесі мен бұрышын есептеп, адастыратын диаграмманы табады.',
    'Все ученики: называют, на какой вопрос отвечают столбчатая, линейная и круговая диаграммы. Большинство: готовят запросом итоговую таблицу и строят по ней диаграмму. Некоторые: считают долю и угол сектора и находят вводящую в заблуждение диаграмму.',
    'All students: say which question a bar, a line and a pie chart answer. Most: prepare the summary table with a query and draw a chart from it. Some: work out the share and the angle of a slice and spot a misleading chart.'] as T,
  diff: ['L1: деңгейлі есептің L1-і (ең биік баған), симуляциядағы дайын мәндер. L2: SQL-дегі 1-практика (LIMIT 3), L2 (үлес пайызбен). L3: ★ толық есеп (COUNT және SUM), L3 (сектордың бұрышы).',
    'L1: уровень L1 задачи (самый высокий столбец), готовые значения в симуляции. L2: практика 1 в SQL (LIMIT 3), L2 (доля в процентах). L3: ★ полный отчёт (COUNT и SUM), L3 (угол сектора).',
    'L1: level L1 (the tallest bar), the ready values of the simulation. L2: SQL practice 1 (LIMIT 3), L2 (the share in percent). L3: the ★ full report (COUNT and SUM), L3 (the angle of a slice).'] as T,
  assess: ['1-практика: SQL, нәтиже кестесі мен жолдардың ретін сервер салыстырады, 2 ұпай. Диаграмма түрі: 1 ұпай. ★: 3 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика 1: SQL, сервер сравнивает таблицу и порядок строк, 2 балла. Вид диаграммы: 1 балл. ★: 3 балла. Уровневая задача: 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Practice 1: SQL, the server compares the table and the row order, 2 points. Chart type: 1 point. ★: 3 points. Levelled problem: 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, екі сұрақты шығарады: «Сандар кестесі мен сурет: қайсысынан қорытынды тез шығады?»', 'Показывает план урока и два вопроса: «Таблица чисел или рисунок: по чему быстрее сделать вывод?»', 'Shows the lesson plan and two questions: “A table of numbers or a picture: which gives a conclusion faster?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда жанрларды бағанды, сосын сызықтық түрмен ойнатып, қатені талқылайды.', 'Объясняет две страницы учебника. В симуляции проигрывает жанры столбчатой, затем линейной диаграммой и обсуждает ошибку.', 'Explains the two textbook pages. Plays the genres as a bar chart, then as a line chart in the simulation, and discusses the mistake.'],
    ['Кестеде дайын диаграммаларды көрсетіп, B4-ті өзгертеді; SQL-де қорытынды сұранысты орындайды.', 'Показывает готовые диаграммы в таблице, меняет B4; выполняет итоговый запрос в SQL.', 'Shows the ready charts in the sheet and changes B4; runs the summary query in SQL.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға «үлес = мән ÷ барлығы» формуласын еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает «доля = значение ÷ всего».', 'Watches the remote and reminds those who struggle that share = value ÷ total.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Неге жанрларға сызықтық диаграмма жарамайды?»', 'Устный вопрос: «Почему для жанров не подходит линейная диаграмма?»', 'Oral question: “Why does a line chart not fit genres?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: SQL нәтижесі, қысқа жауап, деңгейлі есеп.', 'Проверяет сервер: результат SQL, короткий ответ, уровневая задача.', 'The server marks: the SQL result, the short answer and the levelled problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
