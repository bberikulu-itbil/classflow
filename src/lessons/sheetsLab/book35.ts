// Informatics 8, lesson 3.5 (practicum): the textbook pages (guide v0.9.1), the simulation and the ҚМЖ fields.
import { info, type T } from './dsl';

export const page1 = info('explain', ['Талдау есебі: IF-тен пайызға дейін', 'Задача анализа: от IF до процента', 'An analysis task: from IF to a percentage'], [
  ['Үлкен сұрақты кіші қадамдарға бөл', 'Раздели большой вопрос на маленькие шаги', 'Split a big question into small steps'],
  ['IF → 1/0, COUNTIF → саны, ÷ COUNT → үлес', 'IF → 1/0, COUNTIF → сколько, ÷ COUNT → доля', 'IF → 1/0, COUNTIF → how many, ÷ COUNT → share'],
  ['Өту шегі бөлек ұяшықта, сілтемесі $-пен', 'Проходной балл — в отдельной ячейке, ссылка с $', 'Keep the pass mark in its own cell, referenced with $'],
], {
  read: [
    `# Неге?

Сынып емтихан тапсырды. Мұғалімге үш сан керек: орташа ұпай, емтиханнан өткендер саны және олардың пайызы. Бір формуламен бәрін бірден есептеу қиын әрі қате жіберу оңай. Ал есепті кіші қадамдарға бөлсең, әр қадам қарапайым болады және әрқайсысын тексеруге болады.

# Қалай?

Есеп «тізбекпен» шешіледі (1-сурет):

- **IF** әр оқушыға белгі қояды: \`=IF(B2>=50;1;0)\`. Өтсе 1, өтпесе 0.
- **COUNTIF** өткендерді санайды: \`=COUNTIF(C2:C9;1)\`.
- **Үлес** — өткендер санын барлық оқушы санына бөлу: \`=B12/COUNT(B2:B9)*100\`. COUNT сандар бар ұяшықтарды санайды, сондықтан оқушы саны өзгерсе де, формула дұрыс қалады.
- **AVERAGEIF** өткендердің ғана орташасын табады: \`=AVERAGEIF(C2:C9;1;B2:B9)\`.

Әр нәтиже өз ұяшығында тұрады. Қате шықса, оны қай қадамда кеткенін бірден көресің. Есептеу үшін қажетті функциялар тізімі 2-суретте.

# Мысал

Ұпайлар: 82, 45, 67, 90, 38, 74, 55, 53. Өту шегі 50. IF бағаны: 1, 0, 1, 1, 0, 1, 1, 1. Өткендер — 6, үлесі 6 ÷ 8 × 100 = 75%. Барлығының орташасы 504 ÷ 8 = 63, ал өткендердікі 421 ÷ 6 ≈ 70,17.

# Жиі қате

Шекараны қате жазу: \`=IF(B2>50;1;0)\`. Онда дәл 50 ұпай алған оқушы «өтпеді» болып шығады. «50 және одан жоғары» дегеніміз — \`>=50\`. Тағы бір кеңес: өту шегін формулаға сан етіп жазба, оны бөлек ұяшыққа қойып, \`$E$1\` деп сілте. Шек өзгерсе, бір ұяшықты түзету жеткілікті.`,
    `# Зачем?

Класс сдал экзамен. Учителю нужны три числа: средний балл, сколько сдали и какой это процент. Посчитать всё одной формулой трудно и легко ошибиться. А если разделить задачу на маленькие шаги, каждый шаг будет простым, и каждый можно проверить.

# Как?

Задача решается «цепочкой» (рисунок 1):

- **IF** ставит отметку каждому: \`=IF(B2>=50;1;0)\`. Сдал — 1, не сдал — 0.
- **COUNTIF** считает сдавших: \`=COUNTIF(C2:C9;1)\`.
- **Доля** — число сдавших, делённое на число всех учеников: \`=B12/COUNT(B2:B9)*100\`. COUNT считает ячейки с числами, поэтому формула останется верной, даже если учеников станет больше.
- **AVERAGEIF** находит среднее только сдавших: \`=AVERAGEIF(C2:C9;1;B2:B9)\`.

Каждый результат стоит в своей ячейке. Если появилась ошибка, сразу видно, на каком шаге. Список нужных функций — на рисунке 2.

# Пример

Баллы: 82, 45, 67, 90, 38, 74, 55, 53. Проходной балл 50. Столбец IF: 1, 0, 1, 1, 0, 1, 1, 1. Сдали 6, доля 6 ÷ 8 × 100 = 75%. Среднее всех 504 ÷ 8 = 63, а сдавших — 421 ÷ 6 ≈ 70,17.

# Частая ошибка

Неверная граница: \`=IF(B2>50;1;0)\`. Тогда ученик ровно с 50 баллами окажется «не сдал». «50 и выше» — это \`>=50\`. И совет: не пиши проходной балл числом в формуле, а поставь его в отдельную ячейку и ссылайся на \`$E$1\`. Если граница изменится, хватит исправить одну ячейку.`,
    `# Why?

A class sat an exam. The teacher needs three numbers: the mean score, how many passed, and what percentage that is. Doing it all in one formula is hard and easy to get wrong. Split the task into small steps and each step is simple and can be checked.

# How?

The task is solved as a “chain” (figure 1):

- **IF** marks every student: \`=IF(B2>=50;1;0)\`. Pass is 1, fail is 0.
- **COUNTIF** counts those who passed: \`=COUNTIF(C2:C9;1)\`.
- **The share** is the number who passed divided by the number of all students: \`=B12/COUNT(B2:B9)*100\`. COUNT counts the cells with numbers, so the formula stays right even when more students are added.
- **AVERAGEIF** finds the mean of those who passed only: \`=AVERAGEIF(C2:C9;1;B2:B9)\`.

Every result has its own cell. If an error appears, you see at once which step it came from. Figure 2 lists the functions you need.

# Example

Scores: 82, 45, 67, 90, 38, 74, 55, 53. The pass mark is 50. The IF column: 1, 0, 1, 1, 0, 1, 1, 1. Six passed, a share of 6 ÷ 8 × 100 = 75%. The mean of all is 504 ÷ 8 = 63; of those who passed, 421 ÷ 6 ≈ 70.17.

# Common mistake

The wrong boundary: \`=IF(B2>50;1;0)\`. A student with exactly 50 then “fails”. “50 and above” is \`>=50\`. One more tip: do not type the pass mark as a number inside the formula; put it in its own cell and refer to \`$E$1\`. If the mark changes, one cell is enough to fix.`,
  ],
  figs: [
    { art: 'pass-flow', cap: ['Бір сұрақ — кішкентай формулалар тізбегі', 'Один вопрос — цепочка маленьких формул', 'One question, a chain of small formulas'] },
    { art: 'functions', cap: ['Талдауға керек функциялар', 'Функции для анализа', 'The functions an analysis needs'] },
  ],
});

export const page2 = info('explain', ['Екі деректер жиынын салыстыру және қорытынды', 'Сравнение двух наборов данных и вывод', 'Comparing two data sets and the conclusion'], [
  ['Айырма бағаны: =B2-C2, теріс те болады', 'Столбец разности: =B2-C2, может быть отрицательной', 'A difference column: =B2-C2, it can be negative'],
  ['Орташа, MAX, MIN, COUNTIF — салыстыру сандары', 'Среднее, MAX, MIN, COUNTIF — числа для сравнения', 'Mean, MAX, MIN, COUNTIF are the numbers to compare'],
  ['Уақыт бойынша — сызықты диаграмма', 'Изменение во времени — линейная диаграмма', 'Change over time: a line chart'],
], {
  read: [
    `# Неге?

А және Б қалаларында бір апта бойы температура өлшенді. «Қай қала жылы?» деген сұраққа бір күнге қарап жауап беруге болмайды: сәрсенбіде А жылы, бейсенбіде — Б. Екі деректер жиынын салыстыру үшін бүкіл аптаны сипаттайтын сандар керек.

# Қалай?

- **Айырма бағаны** күн сайынғы айырмашылықты көрсетеді: \`=B2-C2\`. Айырма теріс болса, сол күні Б жылы болған.
- **Орташа** (AVERAGE) әр қаланың жалпы деңгейін береді.
- **MAX** пен **MIN** — ең жылы және ең суық күн. Олардың айырмасы — **өзгеріс ауқымы** (размах, range): ауа райы қаншалықты құбылмалы болғанын көрсетеді.
- **COUNTIF** шартқа сай күндерді санайды: \`=COUNTIF(B2:B8;">20")\`.

Уақыт бойынша өзгерісті **сызықты диаграмма** жақсы көрсетеді: екі сызық қай күні қиылысқанын көресің (1-сурет).

# Мысал

А: 18, 22, 25, 19, 21, 24, 20; Б: 15, 17, 23, 20, 16, 19, 22. А-ның орташасы 149 ÷ 7 ≈ 21,3, Б-ныкі 132 ÷ 7 ≈ 18,9. А-да ең жоғары 25 (сәрсенбі), 20-дан жылы күн — 4. Айырма бейсенбі мен жексенбіде теріс: −1 және −2.

Қорытынды (2-сурет): «А қаласы орта есеппен 2,4 °C жылы болды. Ең жылы күн — сәрсенбі, 25 °C. Бірақ бейсенбі мен жексенбіде Б жылы болды».

# Жиі қате

Қорытындыны бір күнге қарап жасау немесе сансыз жазу. Дұрыс қорытынды сұраққа жауап береді, есептелген сандарды атайды және ерекше жағдайларды (теріс айырма) ескереді.`,
    `# Зачем?

В городах А и Б неделю измеряли температуру. На вопрос «Какой город теплее?» нельзя ответить по одному дню: в среду теплее А, в четверг — Б. Чтобы сравнить два набора данных, нужны числа, описывающие всю неделю.

# Как?

- **Столбец разности** показывает ежедневное различие: \`=B2-C2\`. Если разность отрицательна, в этот день теплее был Б.
- **Среднее** (AVERAGE) даёт общий уровень каждого города.
- **MAX** и **MIN** — самый тёплый и самый холодный день. Их разность — **размах**: насколько изменчивой была погода.
- **COUNTIF** считает дни по условию: \`=COUNTIF(B2:B8;">20")\`.

Изменение во времени хорошо показывает **линейная диаграмма**: видно, в какой день две линии пересеклись (рисунок 1).

# Пример

А: 18, 22, 25, 19, 21, 24, 20; Б: 15, 17, 23, 20, 16, 19, 22. Среднее А — 149 ÷ 7 ≈ 21,3, Б — 132 ÷ 7 ≈ 18,9. Максимум А — 25 (среда), дней теплее 20 — 4. Разность отрицательна в четверг и воскресенье: −1 и −2.

Вывод (рисунок 2): «Город А в среднем был теплее на 2,4 °C. Самый тёплый день — среда, 25 °C. Но в четверг и воскресенье теплее был Б».

# Частая ошибка

Делать вывод по одному дню или без чисел. Верный вывод отвечает на вопрос, называет вычисленные числа и учитывает особые случаи (отрицательную разность).`,
    `# Why?

Temperatures were measured in cities A and B for a week. “Which city is warmer?” cannot be answered from one day: on Wednesday A is warmer, on Thursday B. Comparing two data sets takes numbers that describe the whole week.

# How?

- **A difference column** shows the daily gap: \`=B2-C2\`. A negative difference means B was warmer that day.
- **The mean** (AVERAGE) gives the overall level of each city.
- **MAX** and **MIN** are the warmest and the coldest day. Their difference is the **range** (spread): how changeable the weather was.
- **COUNTIF** counts the days that meet a condition: \`=COUNTIF(B2:B8;">20")\`.

A **line chart** shows change over time well: you can see on which day the two lines cross (figure 1).

# Example

A: 18, 22, 25, 19, 21, 24, 20; B: 15, 17, 23, 20, 16, 19, 22. The mean of A is 149 ÷ 7 ≈ 21.3, of B 132 ÷ 7 ≈ 18.9. A's highest is 25 (Wednesday), and it had 4 days above 20. The difference is negative on Thursday and Sunday: −1 and −2.

Conclusion (figure 2): “City A was warmer by 2.4 °C on average. The warmest day was Wednesday, 25 °C. But on Thursday and Sunday B was warmer.”

# Common mistake

Drawing a conclusion from one day or without numbers. A good conclusion answers the question, names the calculated numbers and mentions the special cases (a negative difference).`,
  ],
  figs: [
    { art: 'two-cities', cap: ['Екі қаланың температурасы: сызықты диаграмма', 'Температура двух городов: линейная диаграмма', 'Temperatures in two cities: a line chart'] },
    { art: 'conclusion', cap: ['Қорытынды сандарға сүйенеді', 'Вывод опирается на числа', 'A conclusion rests on numbers'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: өткендер және олардың орташасы', 'Симуляция: сдавшие и их среднее', 'Simulation: who passed and their mean'], [
    ['COUNTIF пен ">=50" шартын таңда, «Ойнату» бас: өткендер саны шығады.', 'Выбери COUNTIF и условие ">=50", нажми «Пуск»: получится число сдавших.', 'Pick COUNTIF and ">=50", press “Play”: you get the number who passed.'],
    ['AVERAGEIF-ке ауыс: өткендердің ғана орташасы есептеледі.', 'Переключись на AVERAGEIF: считается среднее только сдавших.', 'Switch to AVERAGEIF: the mean of those who passed only.'],
    ['">50" шартын да байқап көр: нәтиже өзгере ме?', 'Попробуй и условие ">50": изменится ли результат?', 'Try ">50" too: does the result change?'],
  ]),
  widget: { kind: 'cntif', head: [['Оқушы', 'Ученик', 'Pupil'], ['Ұпай', 'Баллы', 'Score']], rows: [[['Айдар', 'Айдар', 'Aidar'], 82], [['Бота', 'Бота', 'Bota'], 45], [['Дана', 'Дана', 'Dana'], 67], [['Ерлан', 'Ерлан', 'Erlan'], 90], [['Зере', 'Зере', 'Zere'], 38], [['Камила', 'Камила', 'Kamila'], 74], [['Мирас', 'Мирас', 'Miras'], 55], [['Нұр', 'Нур', 'Nur'], 50]], fn: 'COUNTIF', crit: '>=50', presets: ['>=50', '>50', '<50'] },
};

export const kmj35 = {
  codes: ['8.2.2.4'],
  aim: ['Барлық оқушылар: IF және COUNTIF функцияларымен өткендерді санап, айырма бағанын толтырады. Көпшілігі: үлесті пайызбен, AVERAGEIF-ті және екі қаланың орташасын есептейді. Кейбірі: сандары бар, ерекше жағдайларды ескеретін қорытынды жазады.',
    'Все ученики: считают сдавших функциями IF и COUNTIF и заполняют столбец разности. Большинство: считают долю в процентах, AVERAGEIF и средние двух городов. Некоторые: пишут вывод с числами, учитывающий особые случаи.',
    'All students: count who passed with IF and COUNTIF and fill the difference column. Most: work out the share in percent, AVERAGEIF and the means of both cities. Some: write a conclusion with numbers that minds the special cases.'] as T,
  diff: ['L1: 1-практиканың IF және COUNTIF бөлігі, деңгейлі есептің L1-і. L2: пайыз, AVERAGEIF және 2-практика толығымен. L3: ★ өзгеріс ауқымы есебі, деңгейлі есептің L3-і және жазбаша қорытынды.',
    'L1: часть практики 1 с IF и COUNTIF, уровень L1 задачи. L2: процент, AVERAGEIF и вся практика 2. L3: ★ задача на размах, уровень L3 и письменный вывод.',
    'L1: the IF and COUNTIF part of practice 1, level L1 of the problem. L2: the percentage, AVERAGEIF and all of practice 2. L3: the ★ range problem, level L3 and a written conclusion.'] as T,
  assess: ['1-практика: 7 критерий, 10 ұпай. 2-практика: 7 критерий, 10 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. ★ есеп: 3 ұпай. Тест: 3 сұрақ. Сервер тексереді, қайта жібергенде ең көбі 80%. Қалыптастырушы бағалау: ауызша қорытынды.',
    'Практика 1: 7 критериев, 10 баллов. Практика 2: 7 критериев, 10 баллов. Уровневая задача: 1 + 2 + 3 балла. Задача ★: 3 балла. Тест: 3 вопроса. Проверяет сервер, при повторной отправке не больше 80%. Формативное: устный вывод.',
    'Practice 1: 7 criteria, 10 points. Practice 2: 7 criteria, 10 points. Levelled problem: 1 + 2 + 3 points. ★ problem: 3 points. Test: 3 questions. The server marks; a resend gets at most 80%. Formative: an oral conclusion.'] as T,
  health: ['Ұзақ практика: 20 минуттан кейін 1 минут сергіту (тұрып, иықты айналдыру, алысқа қарау). Экранға дейін 50–70 см. Құрылғы үстел үстінде.',
    'Длинная практика: через 20 минут минута разминки (встать, покрутить плечами, посмотреть вдаль). До экрана 50–70 см. Устройство на столе.',
    'A long practice: after 20 minutes a one-minute break (stand up, roll the shoulders, look into the distance). Keep 50–70 cm from the screen. Devices stay on the desk.'] as T,
  t: [
    ['Екі сұрақты шығарып, «Емтихан нәтижесінен қандай сандар керек?» деп сұрайды.', 'Выводит два вопроса и спрашивает: «Какие числа нужны по итогам экзамена?»', 'Shows the two questions and asks: “Which numbers do we need from an exam?”'],
    ['Екі оқулық бетін түсіндіреді, симуляцияда ">=50" мен ">50" айырмасын көрсетеді.', 'Объясняет две страницы учебника, в симуляции показывает разницу ">=50" и ">50".', 'Explains the two textbook pages and shows the difference between ">=50" and ">50" in the simulation.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға «тізбек» суретін еске салады, жылдам оқушыға ★ есепті береді.', 'Следит за работой на пульте, затрудняющимся напоминает рисунок «цепочка», быстрым даёт задачу ★.', 'Watches the remote, reminds those who struggle of the “chain” picture and gives fast students the ★ problem.'],
    ['Тест нәтижесін талдап, 2–3 оқушының қорытындысын тыңдайды.', 'Разбирает итоги теста и слушает выводы 2–3 учеников.', 'Goes through the test and hears the conclusions of 2–3 students.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Дәл 50 ұпай алған оқушы өтті ме?»', 'Устный вопрос: «Сдал ли ученик ровно с 50 баллами?»', 'Oral question: “Did a student with exactly 50 pass?”'],
    ['Сервер тексереді: 10 + 10 + 6 ұпай, ★ 3 ұпай.', 'Проверяет сервер: 10 + 10 + 6 баллов, ★ 3 балла.', 'The server marks: 10 + 10 + 6 points, ★ 3 points.'],
    ['Тест 3 ұпай, ауызша қорытынды.', 'Тест 3 балла, устный вывод.', 'Test 3 points, an oral conclusion.'],
  ] as T[],
};
