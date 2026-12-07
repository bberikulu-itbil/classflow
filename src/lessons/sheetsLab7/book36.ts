// Informatics 7, lesson 3.6 (charts): the textbook pages (guide v0.10), the chart simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';

export const page1 = info('explain', ['Диаграмманың үш түрі', 'Три вида диаграмм', 'Three kinds of chart'], [
  ['Бағанды — заттарды салыстыру', 'Столбчатая — сравнить предметы', 'Bar: compare things'],
  ['Сызықтық — уақыт бойынша өзгеріс', 'Линейная — изменение во времени', 'Line: change over time'],
  ['Дөңгелек — бүтіннің бөліктері, 100%', 'Круговая — части целого, 100%', 'Pie: parts of a whole, 100%'],
], {
  read: [
    `# Неге?

Апта бойы қалтадағы ақшаңды жазып жүрдің: тамаққа 800, көлікке 400, кітапқа 300, ойын-сауыққа 500 теңге. Сандар кестеде тұр, бірақ ақшаның көбі қайда кетті? Мұны суреттен бірден көресің. **Диаграмма** (диаграмма, chart) — деректердің графиктік көрінісі.

# Қалай?

Диаграмманың түрін деректерге қарай таңдаймыз (1-сурет):

- **бағанды диаграмма** (столбчатая, bar chart) жеке заттарды салыстырады: смартфондардың бағасы, сыныптардағы оқушы саны;
- **сызықтық диаграмма** (линейная, line chart) уақыт бойынша өзгерісті көрсетеді: аптадағы температура, айлар бойынша бойың;
- **дөңгелек диаграмма** (круговая, pie chart) бөліктің бүтінге қатынасын пайызбен көрсетеді: ақшаның немесе уақыттың қалай бөлінгенін.

Дөңгелек диаграмманың әр бөлігі — **үлес**: үлес = бөлік ÷ барлығы (2-сурет). Барлық үлестің қосындысы 100% болады.

# Мысал

Барлық шығын: 800 + 400 + 300 + 500 = 2000 теңге. Тамақтың үлесі: 800 ÷ 2000 = 0,4, яғни 40%. Көлік — 20%, кітап — 15%, ойын-сауық — 25%. Тексеру: 40 + 20 + 15 + 25 = 100%. Ең үлкен бөлік — тамақ.

# Жиі қате

Уақыт бойынша өзгеретін деректерге дөңгелек диаграмма салу. Аптадағы температура бүтіннің бөлігі емес: оны қосып, «100%» шығаруға болмайды. Мұндай деректерге сызықтық диаграмма керек.`,
    `# Зачем?

Всю неделю ты записывал карманные расходы: на еду 800, на транспорт 400, на книги 300, на развлечения 500 тенге. Числа стоят в таблице, но куда ушло больше всего денег? На рисунке это видно сразу. **Диаграмма** (chart) — графическое представление данных.

# Как?

Вид диаграммы выбираем по данным (рисунок 1):

- **столбчатая диаграмма** (bar chart) сравнивает отдельные предметы: цены смартфонов, число учеников в классах;
- **линейная диаграмма** (line chart) показывает изменение во времени: температуру за неделю, твой рост по месяцам;
- **круговая диаграмма** (pie chart) показывает долю части в целом в процентах: как распределены деньги или время.

Каждая часть круговой диаграммы — это **доля**: доля = часть ÷ всего (рисунок 2). Сумма всех долей равна 100%.

# Пример

Все расходы: 800 + 400 + 300 + 500 = 2000 тенге. Доля еды: 800 ÷ 2000 = 0,4, то есть 40%. Транспорт — 20%, книги — 15%, развлечения — 25%. Проверка: 40 + 20 + 15 + 25 = 100%. Самая большая часть — еда.

# Частая ошибка

Строить круговую диаграмму по данным, которые меняются во времени. Температура за неделю — не часть целого: её нельзя сложить в «100%». Для таких данных нужна линейная диаграмма.`,
    `# Why?

All week you wrote down your pocket money: 800 tenge on food, 400 on transport, 300 on books and 500 on fun. The numbers are in a table, but where did most of the money go? A picture shows it at once. A **chart** is a graphical representation of data.

# How?

We choose the chart type to fit the data (figure 1):

- a **bar chart** compares separate things: the prices of smartphones, the number of pupils in each class;
- a **line chart** shows change over time: the temperature over a week, your height month by month;
- a **pie chart** shows a part of a whole as a percentage: how money or time is shared out.

Each piece of a pie chart is a **share**: share = part ÷ total (figure 2). All the shares add up to 100%.

# Example

All the spending: 800 + 400 + 300 + 500 = 2000 tenge. The food share: 800 ÷ 2000 = 0.4, that is 40%. Transport is 20%, books 15%, fun 25%. Check: 40 + 20 + 15 + 25 = 100%. The biggest piece is food.

# Common mistake

Drawing a pie chart for data that changes over time. The temperature over a week is not a part of a whole: it cannot be added up to “100%”. Such data needs a line chart.`,
  ],
  figs: [
    { art: 'charts', cap: ['Бағанды, сызықтық, дөңгелек: салыстыру, өзгеріс, үлес', 'Столбчатая, линейная, круговая: сравнение, изменение, доля', 'Bar, line, pie: compare, change, share'] },
    { art: 'pie-money', cap: ['Қалтадағы ақшаның үлестері', 'Доли карманных денег', 'The shares of pocket money'] },
  ],
});

export const page2 = info('explain', ['Диаграмма қалай салынады', 'Как построить диаграмму', 'How to make a chart'], [
  ['Кесте → белгілеу → Insert → Chart', 'Таблица → выделение → Insert → Chart', 'Table → select → Insert → Chart'],
  ['Chart type-ты өзің таңда', 'Chart type выбирай сам', 'Choose the Chart type yourself'],
  ['Атау мен ось жазуы міндетті', 'Название и подписи осей обязательны', 'A title and axis labels are a must'],
], {
  read: [
    `# Неге?

Диаграмманы қолмен сызу ұзақ, әрі сан өзгерсе, қайта сызу керек. Кесте диаграмманы бір минутта салады және деректер өзгерсе, суретті өзі жаңартады.

# Қалай?

Google Sheets-те диаграмма бес қадаммен салынады (1-сурет):

- деректерді кестеге енгіз, мысалы A1:B5;
- тақырыптарымен бірге **диапазонды белгіле**: A1:B5;
- **Insert → Chart** мәзірін аш;
- оң жақтағы **Chart editor** ішінде **Chart type** тізімінен түрін таңда;
- **Customize** бөлімінде атау мен ось жазуларын қос.

Жақсы диаграмманың бөліктері (2-сурет): **атауы** — не туралы екенін айтады; **осьтер** — сандар мен заттардың аты; **жазулар** — әр бағанның немесе бөліктің аты. Атауы жоқ диаграмманы оқу қиын.

# Мысал

Қалтадағы ақша кестесі A1:B5-те тұр. Оны белгілеп, Insert → Chart басамыз. Google Sheets бағанды диаграмма ұсынуы мүмкін. Бізге бүтіннің бөліктері керек, сондықтан Chart type ішінен Pie chart таңдаймыз. Атауын «Қалтадағы ақша, ₸» деп жазамыз.

# Жиі қате

Google Sheets түрін өзі таңдайды, ал ол әрдайым дұрыс бола бермейді. Тағы бір қате — бағанды диаграмманың осін 0-ден емес, мысалы 15-тен бастау (3-сурет): сонда кішкене айырма үлкен болып көрінеді.`,
    `# Зачем?

Рисовать диаграмму вручную долго, а если число изменится, придётся перерисовывать. Таблица строит диаграмму за минуту и сама обновляет рисунок, когда меняются данные.

# Как?

В Google Sheets диаграмма строится в пять шагов (рисунок 1):

- введи данные в таблицу, например в A1:B5;
- **выдели диапазон** вместе с заголовками: A1:B5;
- открой меню **Insert → Chart**;
- в **Chart editor** справа выбери вид в списке **Chart type**;
- в разделе **Customize** добавь название и подписи осей.

Части хорошей диаграммы (рисунок 2): **название** — о чём она; **оси** — числа и названия предметов; **подписи** — имя каждого столбца или сектора. Диаграмму без названия читать трудно.

# Пример

Таблица карманных денег стоит в A1:B5. Выделяем её и нажимаем Insert → Chart. Google Sheets может предложить столбчатую диаграмму. Нам нужны части целого, поэтому в Chart type выбираем Pie chart. Название пишем «Карманные деньги, ₸».

# Частая ошибка

Google Sheets выбирает вид сам, и он не всегда подходит. Ещё одна ошибка — начинать ось столбчатой диаграммы не с 0, а, например, с 15 (рисунок 3): тогда маленькая разница выглядит большой.`,
    `# Why?

Drawing a chart by hand takes long, and if a number changes you have to draw it again. A spreadsheet makes a chart in a minute and updates the picture by itself when the data changes.

# How?

In Google Sheets a chart takes five steps (figure 1):

- type the data into the sheet, for example in A1:B5;
- **select the range** with its headings: A1:B5;
- open **Insert → Chart**;
- in the **Chart editor** on the right pick the type from the **Chart type** list;
- in **Customize** add a title and axis labels.

The parts of a good chart (figure 2): the **title** says what it is about; the **axes** carry the numbers and the names of the things; the **labels** name each bar or slice. A chart with no title is hard to read.

# Example

The pocket money table is in A1:B5. We select it and press Insert → Chart. Google Sheets may suggest a bar chart. We need the parts of a whole, so we pick Pie chart under Chart type. We call it “Pocket money, ₸”.

# Common mistake

Google Sheets picks the type by itself, and it is not always right. Another mistake is starting the axis of a bar chart at, say, 15 instead of 0 (figure 3): then a small difference looks big.`,
  ],
  figs: [
    { art: 'chartsteps', cap: ['Диаграмма салудың қадамдары', 'Шаги построения диаграммы', 'The steps of making a chart'] },
    { art: 'chart-parts', cap: ['Диаграмманың бөліктері: атауы, осьтер, жазулар', 'Части диаграммы: название, оси, подписи', 'The parts of a chart: title, axes, labels'] },
    { art: 'chart-axis', cap: ['Жиі қате: ось 0-ден басталмаған', 'Частая ошибка: ось не с нуля', 'Common mistake: the axis does not start at 0'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: кестеден диаграммаға', 'Симуляция: из таблицы в диаграмму', 'Simulation: from a table to a chart'], [
    ['«Қадам» бас: кестенің әр жолы бір баған, нүкте не бөлік болады.', 'Нажми «Шаг»: каждая строка становится столбцом, точкой или сектором.', 'Press “Step”: each row becomes a bar, a point or a slice.'],
    ['Түрін ауыстыр: дөңгелек диаграмма температураға жарай ма?', 'Меняй вид: подходит ли круговая диаграмма для температуры?', 'Switch the type: does a pie chart fit the temperature?'],
    ['Сомаларды өзгерт: үлестер қайта есептеледі.', 'Измени суммы: доли пересчитаются.', 'Change the amounts: the shares are worked out again.'],
  ]),
  widget: { kind: 'chart', type: 'pie', sets: [
    { name: ['Қалтадағы ақша', 'Карманные деньги', 'Pocket money'], rows: [['Тамақ', 800], ['Көлік', 400], ['Кітап', 300], ['Ойын', 500]] },
    { name: ['Апта температурасы', 'Температура за неделю', 'Week temperature'], time: true, rows: [['Дс', 12], ['Сс', 15], ['Ср', 14], ['Бс', 18], ['Жм', 20]] },
  ] },
};

export const kmj36 = {
  codes: ['7.2.2.3'],
  aim: ['Барлық оқушылар: бағанды, сызықтық және дөңгелек диаграмманың қай деректерге сай екенін атайды. Көпшілігі: кестеден диаграмма салып, үлестерді формуламен есептейді. Кейбірі: үлестің қосындысы 100% екенін тексеріп, адастыратын диаграмманы табады.',
    'Все ученики: называют, для каких данных подходят столбчатая, линейная и круговая диаграммы. Большинство: строят диаграмму по таблице и считают доли формулой. Некоторые: проверяют, что сумма долей 100%, и находят обманчивую диаграмму.',
    'All students: say which data a bar, a line and a pie chart fit. Most: make a chart from a table and work out the shares with a formula. Some: check that the shares add up to 100% and spot a misleading chart.'] as T,
  diff: ['L1: практиканың көмек қадамдары, деңгейлі есептің L1-і (жалпы сома). L2: үлестерді формуламен есептеу, L2 (үлес пайызбен). L3: ★ үлестердің қосындысы, L3 (бөліктің бұрышы), облыстар картасы.',
    'L1: подсказки практики, уровень L1 (общая сумма). L2: доли формулой, L2 (доля в процентах). L3: ★ сумма долей, L3 (угол сектора), диаграмма областей.',
    'L1: the hints of the practice, level L1 (the total). L2: shares with a formula, L2 (a share in percent). L3: the ★ sum of shares, L3 (the angle of a slice), the regions chart.'] as T,
  assess: ['Үлестер практикасы: 5 критерий, 9 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Қысқа есеп: 2 ұпай. Облыстар диаграммасын мұғалім экраннан тексереді. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%.',
    'Практика долей: 5 критериев, 9 баллов. Уровневая задача: 1 + 2 + 3 балла. Короткая задача: 2 балла. Диаграмму областей учитель проверяет на экране. Тест: 2 вопроса. При повторной отправке не больше 80%.',
    'Shares practice: 5 criteria, 9 points. Levelled problem: 1 + 2 + 3 points. Short problem: 2 points. The teacher checks the regions chart on screen. Test: 2 questions. A resend gets at most 80%.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, екі сұрақты шығарады: «Қай жерде түсіну жеңіл: кестеде ме, суретте ме?»', 'Показывает план урока и два вопроса: «Где понять легче: в таблице или на рисунке?»', 'Shows the lesson plan and two questions: “Where is it easier to understand: a table or a picture?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда шығындарды дөңгелек, температураны сызықтық түрмен ойнатады.', 'Объясняет две страницы учебника. В симуляции проигрывает расходы круговой, температуру линейной диаграммой.', 'Explains the two textbook pages. Plays the spending as a pie and the temperature as a line in the simulation.'],
    ['Кестеде шығындардан дөңгелек диаграмма салып, түрін таңдауды көрсетеді.', 'В таблице строит круговую диаграмму расходов и показывает выбор вида.', 'Makes a pie chart of the spending in the sheet and shows how to choose the type.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға «үлес = бөлік ÷ барлығы» дегенді еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает «доля = часть ÷ всего».', 'Watches the remote and reminds those who struggle that share = part ÷ total.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Температураға неге дөңгелек диаграмма жарамайды?»', 'Устный вопрос: «Почему для температуры не подходит круговая?»', 'Oral question: “Why does a pie not fit the temperature?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, деңгейлі есеп, қысқа жауап.', 'Проверяет сервер: критерии таблицы, уровневая задача, короткий ответ.', 'The server marks: the sheet criteria, the levelled problem and the short answer.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
