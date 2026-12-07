// Informatics 9, lesson 2.7 (mini project: the family shop): the textbook pages (guide v0.10), the grouping simulation on the shop and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';
import { GOODS_ROWS } from './lib';

export const page1 = info('explain', ['Шағын жоба: дүкеннің деректер қоры', 'Мини-проект: база данных магазина', 'Mini project: a database for a shop'], [
  ['Жоба: жобалау → толтыру → сұрау → топтау → диаграмма', 'Проект: проект → заполнение → запросы → группировка → диаграмма', 'Project: design → fill → query → group → chart'],
  ['Құны = саны × бағасы — есептелетін өріс', 'Стоимость = количество × цена — вычисляемое поле', 'Value = qty × price is a calculated field'],
  ['Есептелетін өрісті қолмен жазба', 'Вычисляемое поле не вводят вручную', 'Never type a calculated field by hand'],
], {
  code: 'SELECT name, qty * price AS value\nFROM goods\nORDER BY value DESC;',
  read: [
    `# Неге?

Отбасылық дүкенде нан, сүт, шай, сабын сатылады. Иесі әр кеш сайын сұрайды: «Сөреде қанша тауар қалды? Олар неше теңге тұрады? Қай санат ең көп табыс әкеледі?» Дәптерде мұны есептеу ұзақ әрі қате көп. Бұл тарауда үйренгеннің бәрі бір жобада керек болады.

# Қалай?

Жоба бес қадаммен жасалады (1-сурет):

- **жобалау** (2.2): goods кестесі — id, name, category, qty, price өрістері және олардың түрі;
- **толтыру** (2.3): тауарларды INSERT командасымен не кестеге жолдап енгіземіз;
- **сұрау** (2.4): WHERE арқылы сүзу, ORDER BY арқылы сұрыптау;
- **топтау** (2.5): GROUP BY category — әр санатқа бір жол;
- **диаграмма** (2.6): санаттардың үлесі.

Тауардың **құны** = саны × бағасы. Бұл — **есептелетін өріс** (вычисляемое поле, calculated field): ол кестеде сақталмайды, қажет кезде формуламен шығады (2-сурет). Кестеде: \`=C2*D2\`, SQL-де: \`qty * price\`.

# Мысал

Нан: 20 дана, бағасы 150 теңге, құны 20 × 150 = 3000 теңге. Шай: 10 × 900 = 9000 теңге — ең қымбат тауар тобы. Барлық алты тауардың құны: 32050 теңге. Бағалар оқу үшін ойдан алынған.

# Жиі қате

Құнын санмен қолмен жазып қою (3-сурет). Нанның бағасы 150-ден 180-ге өзгерсе, қолмен жазылған 3000 ескі болып қалады, ал формула 3600-ді өзі есептейді. Сондықтан есептелетін өрісті әрқашан формуламен не сұраныспен шығар.`,
    `# Зачем?

В семейном магазине продают хлеб, молоко, чай, мыло. Каждый вечер хозяин спрашивает: «Сколько товара осталось на полках? Сколько он стоит? Какая категория приносит больше всего?» Считать это в тетради долго, и ошибок много. В этом проекте пригодится всё, что мы изучили в главе.

# Как?

Проект делается в пять шагов (рисунок 1):

- **проект** (2.2): таблица goods — поля id, name, category, qty, price и их типы;
- **заполнение** (2.3): вводим товары командой INSERT или строками в таблицу;
- **запросы** (2.4): отбор через WHERE, сортировка через ORDER BY;
- **группировка** (2.5): GROUP BY category — по строке на категорию;
- **диаграмма** (2.6): доли категорий.

**Стоимость** товара = количество × цена. Это **вычисляемое поле** (calculated field): его не хранят в таблице, а получают формулой, когда нужно (рисунок 2). В таблице: \`=C2*D2\`, в SQL: \`qty * price\`.

# Пример

Хлеб: 20 штук по 150 тенге, стоимость 20 × 150 = 3000 тенге. Чай: 10 × 900 = 9000 тенге — самая дорогая позиция. Стоимость всех шести товаров: 32050 тенге. Цены придуманы для урока.

# Частая ошибка

Вписать стоимость вручную числом (рисунок 3). Если цена хлеба изменится со 150 на 180, вписанные 3000 устареют, а формула сама посчитает 3600. Поэтому вычисляемое поле всегда получают формулой или запросом.`,
    `# Why?

A family shop sells bread, milk, tea and soap. Every evening the owner asks: “How many goods are left on the shelves? What are they worth? Which category brings the most?” Working this out in a notebook is slow and full of mistakes. Everything we learned in this chapter is needed in one project.

# How?

The project takes five steps (figure 1):

- **design** (2.2): the table goods with the fields id, name, category, qty, price and their types;
- **fill** (2.3): enter the goods with INSERT or as rows of a sheet;
- **query** (2.4): filter with WHERE, sort with ORDER BY;
- **group** (2.5): GROUP BY category gives one row per category;
- **chart** (2.6): the share of each category.

The **value** of an item = quantity × price. This is a **calculated field**: it is not stored in the table but worked out by a formula when needed (figure 2). In a sheet: \`=C2*D2\`; in SQL: \`qty * price\`.

# Example

Bread: 20 loaves at 150 tenge, a value of 20 × 150 = 3000 tenge. Tea: 10 × 900 = 9000 tenge, the most valuable item. All six goods are worth 32050 tenge. The prices are made up for the lesson.

# Common mistake

Typing the value in as a number (figure 3). If the price of bread changes from 150 to 180, the typed 3000 becomes out of date, while a formula works out 3600 by itself. So always get a calculated field from a formula or a query.`,
  ],
  figs: [
    { art: 'project-steps', cap: ['Жобаның бес қадамы — тараудың бес сабағы', 'Пять шагов проекта — пять уроков главы', 'Five project steps, five lessons of the chapter'] },
    { art: 'goods-schema', cap: ['goods кестесі және есептелетін өріс', 'Таблица goods и вычисляемое поле', 'The goods table and a calculated field'] },
    { art: 'calc-stored', cap: ['Жиі қате: құны қолмен жазылған', 'Частая ошибка: стоимость вписана вручную', 'Common mistake: the value typed by hand'] },
  ],
});

export const page2 = info('explain', ['Деректер қорының түрлері', 'Виды баз данных', 'Types of databases'], [
  ['Орталықтандырылған — бір орталық, көп пайдаланушы', 'Централизованная — один центр, много пользователей', 'Centralized: one centre, many users'],
  ['Жеке — бір компьютер, шағын топ', 'Персональная — один компьютер, небольшая группа', 'Personal: one computer, a small group'],
  ['Үлестірілген — көп сервер, бір қор', 'Распределённая — много серверов, одна база', 'Distributed: many servers, one database'],
], {
  read: [
    `# Неге?

Біздің дүкеннің қоры бір ноутбукта сыяды. Ал бүкіл елдегі филиалдары бар банктің не әуе билеттерін сататын жүйенің қоры бір компьютерге сыймайды, оған бір мезетте мыңдаған адам қосылады. Сондықтан деректер қоры қай жерде сақталатынына қарай түрлерге бөлінеді.

# Қалай?

Үш түрін ажыратамыз (1-сурет):

- **орталықтандырылған** (централизованная, centralized) — деректер бір орталық серверде сақталады, пайдаланушылар оған желі арқылы әр жерден қосылады. Мысалы, банк қоры: кез келген бөлімшеде шотыңның қалдығы бірдей;
- **жеке** (персональная, personal) — бір компьютерде не телефонда сақталады, оны бір адам не шағын топ қолданады. Мысалы, біздің дүкеннің кестесі. Телефондағы көптеген қосымшалар да деректерін SQLite деген шағын қорда сақтайды;
- **үлестірілген** (распределённая, distributed) — деректер әр жердегі бірнеше серверде сақталады, бірақ пайдаланушыға бір қор болып көрінеді. Ірі интернет-сервистер осылай жұмыс істейді.

# Мысал

Дүкен ашылған кезде бір ноутбуктағы жеке қор жеткілікті. Дүкен үш қалада филиал ашып, бәрі бір тауар тізімін көруі керек болса, қор орталықтандырылған серверге көшеді. Филиалдар көбейіп, сервер жүктемені көтере алмаса, деректер бірнеше серверге үлестіріледі.

# Жиі қате

«Деректер қоры — тек үлкен компанияларға керек нәрсе» деп ойлау. Телефондағы контактілер, мектеп журналы, кітапхана тізімі — бәрі деректер қоры. Олардың айырмасы мөлшерінде және қай жерде сақталатынында ғана.`,
    `# Зачем?

База нашего магазина помещается на одном ноутбуке. А база банка с филиалами по всей стране или системы продажи авиабилетов на одном компьютере не поместится, к ней одновременно подключаются тысячи людей. Поэтому базы данных делят на виды по тому, где хранятся данные.

# Как?

Различаем три вида (рисунок 1):

- **централизованная** (centralized) — данные хранятся на одном центральном сервере, пользователи подключаются к нему по сети из разных мест. Например, база банка: в любом отделении остаток на счёте одинаковый;
- **персональная** (personal) — хранится на одном компьютере или телефоне, ею пользуется один человек или небольшая группа. Например, таблица нашего магазина. Многие приложения на телефоне тоже хранят данные в небольшой базе SQLite;
- **распределённая** (distributed) — данные хранятся на нескольких серверах в разных местах, но для пользователя выглядят как одна база. Так работают крупные интернет-сервисы.

# Пример

Когда магазин открылся, хватает персональной базы на одном ноутбуке. Если магазин открыл филиалы в трёх городах и всем нужен один список товаров, база переезжает на центральный сервер. Если филиалов станет так много, что сервер не справится, данные распределят по нескольким серверам.

# Частая ошибка

Думать, что «база данных нужна только большим компаниям». Контакты в телефоне, школьный журнал, список библиотеки — всё это базы данных. Различаются они только размером и тем, где хранятся.`,
    `# Why?

Our shop’s database fits on one laptop. The database of a bank with branches across the country, or of an airline ticket system, does not fit on one computer, and thousands of people connect to it at the same moment. So databases are divided into types by where the data is kept.

# How?

We tell three types apart (figure 1):

- **centralized**: the data is kept on one central server and users connect to it over a network from many places. For example, a bank’s database: your balance is the same in every branch;
- **personal**: kept on one computer or phone and used by one person or a small group. For example, our shop’s sheet. Many phone apps also keep their data in a small SQLite database;
- **distributed**: the data is kept on several servers in different places but looks like one database to the user. Large internet services work this way.

# Example

When the shop opens, a personal database on one laptop is enough. If the shop opens branches in three cities and all of them need one list of goods, the database moves to a central server. If there are so many branches that the server cannot cope, the data is spread over several servers.

# Common mistake

Thinking that “databases are only for big companies”. The contacts on a phone, a school register, a library list are all databases. They differ only in size and in where they are kept.`,
  ],
  figs: [
    { art: 'db-types', cap: ['Деректер қорының үш түрі', 'Три вида баз данных', 'Three types of databases'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: санат бойынша құн', 'Симуляция: стоимость по категориям', 'Simulation: value by category'], [
    ['Әр жолда құны дайын: саны × бағасы. «Қадам» бас: тауар өз санатына түседі.', 'В каждой строке уже стоимость: количество × цена. Нажми «Шаг»: товар попадает в свою категорию.', 'Each row already holds the value, qty × price. Press “Step”: the item drops into its category.'],
    ['SUM — санаттың жалпы құны, COUNT — тауар саны, MAX — ең қымбат тауар.', 'SUM — стоимость категории, COUNT — число товаров, MAX — самый дорогой товар.', 'SUM is the value of a category, COUNT the number of items, MAX the most valuable item.'],
    ['Соңында 3 жол: Food, Drinks, Household — диаграммаға дайын кесте.', 'В конце 3 строки: Food, Drinks, Household — таблица готова для диаграммы.', 'At the end 3 rows (Food, Drinks, Household): a table ready for a chart.'],
  ]),
  widget: { kind: 'pivot', table: 'goods', label: 'name', rows: GOODS_ROWS.map(r => [r[1], r[2], r[3] * r[4]]), group: 'category', field: 'qty * price', agg: 'SUM' },
};

export const kmj27 = {
  codes: ['9.2.2.2', '9.2.2.3'],
  aim: ['Барлық оқушылар: дүкен кестесінде әр тауардың құнын формуламен есептеп, деректер қорының үш түрін атайды. Көпшілігі: SQL-де санат бойынша есеп жазады. Кейбірі: есептелетін өрісті GROUP BY-мен біріктіріп, санаттың үлесін пайызбен табады.',
    'Все ученики: считают формулой стоимость каждого товара в таблице магазина и называют три вида баз данных. Большинство: пишут в SQL отчёт по категориям. Некоторые: соединяют вычисляемое поле с GROUP BY и находят долю категории в процентах.',
    'All students: work out the value of each item in the shop sheet with a formula and name the three types of databases. Most: write a report by category in SQL. Some: combine a calculated field with GROUP BY and find the share of a category in percent.'] as T,
  diff: ['L1: 1-практиканың көмек қадамдары, деңгейлі есептің L1-і (бір тауардың құны). L2: SQL-дегі 2–3-практика, L2 (санаттың құны). L3: ★ санат бойынша құн, L3 (санаттың үлесі).',
    'L1: подсказки практики 1, уровень L1 (стоимость одного товара). L2: практики 2–3 в SQL, L2 (стоимость категории). L3: ★ стоимость по категориям, L3 (доля категории).',
    'L1: the hints of practice 1, level L1 (the value of one item). L2: SQL practices 2–3, L2 (the value of a category). L3: the ★ value by category, L3 (the share of a category).'] as T,
  assess: ['1-практика: 4 критерий, 6 ұпай. 2–3-практика: SQL, нәтиже кестесін сервер салыстырады. ★: 3 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика 1: 4 критерия, 6 баллов. Практики 2–3: SQL, сервер сравнивает итоговую таблицу. ★: 3 балла. Уровневая задача: 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Practice 1: 4 criteria, 6 points. Practices 2–3: SQL, the server compares the result table. ★: 3 points. Levelled problem: 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, «Отбасыңыздың дүкені болса, тауарларды қалай есепке алар едіңіз?» деп сұрайды.', 'Показывает план урока и спрашивает: «Если бы у вашей семьи был магазин, как бы вы вели учёт товаров?»', 'Shows the lesson plan and asks: “If your family had a shop, how would you keep track of the goods?”'],
    ['Екі оқулық бетін түсіндіреді, жоба қадамдарын тараудың сабақтарымен байланыстырады. Симуляцияда санат бойынша құнды ойнатады.', 'Объясняет две страницы учебника, связывает шаги проекта с уроками главы. Проигрывает стоимость по категориям в симуляции.', 'Explains the two textbook pages and links the project steps to the chapter’s lessons. Plays the value by category in the simulation.'],
    ['SQL редакторында qty * price сұранысын орындап, SUM-ға айналдырады.', 'В SQL-редакторе выполняет запрос с qty * price и превращает его в SUM.', 'Runs the qty * price query in the SQL editor and turns it into a SUM.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға =C2*D2 формуласын төмен көшіруді еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает протянуть =C2*D2 вниз.', 'Watches the remote and reminds those who struggle to fill =C2*D2 down.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Құнды неге қолмен жазбаймыз?»', 'Устный вопрос: «Почему стоимость не вписывают вручную?»', 'Oral question: “Why do we not type the value by hand?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, SQL нәтижесі, деңгейлі есеп.', 'Проверяет сервер: критерии таблицы, результат SQL, уровневая задача.', 'The server marks: the sheet criteria, the SQL result and the levelled problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
