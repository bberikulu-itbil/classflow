// Informatics 7, lesson 3.5: the textbook pages (guide v0.9.1), the conditional-formatting simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';

export const page1 = info('explain', ['Шартты пішімдеу деген не?', 'Что такое условное форматирование?', 'What is conditional formatting?'], [
  ['Шарт орындалса, ұяшықтың түсі өзі өзгереді', 'Если условие выполнено, цвет ячейки меняется сам', 'When a condition holds, the cell colour changes by itself'],
  ['Мән өзгерсе, түс те соған ілеседі', 'Меняется значение — меняется и цвет', 'Change the value and the colour follows'],
  ['< шекараны қамтымайды, <= қамтиды', '< не включает границу, <= включает', '< leaves out the boundary, <= takes it in'],
], {
  read: [
    `# Неге?

Мұғалім 30 оқушының тест нәтижесін қарап отыр делік. Кімге көмек керек екенін тез көру үшін ол 80-нен төмен балдарды қызыл маркермен белгілейді. Қағазда бұл оңай, бірақ бір оқушы тестті қайта тапсырып, балы өзгерсе, маркерді өшіре алмайсың. Кестеде бұл жұмысты **шартты пішімдеу** (условное форматирование, conditional formatting) өзі атқарады.

# Қалай?

Шартты пішімдеу — ұяшықтың сыртқы түрін (фонын, мәтінінің түсін, қалыңдығын) шарт бойынша өзгертетін **ереже** (правило, rule). Ереже үш бөліктен тұрады:

- **қай ұяшықтарға** қолданылады — диапазон, мысалы B2:B7;
- **қандай шарт** тексеріледі — мысалы, «80-нен кіші»;
- **қандай пішім** қойылады — мысалы, қызыл фон.

Кесте ережені әр ұяшыққа жеке тексереді. Шарт ақиқат болса, ұяшық боялады, жалған болса — өзгермейді. Ең бастысы: мән өзгерсе, кесте ережені қайта тексеріп, түсті өзі ауыстырады (1-сурет).

# Мысал

Балдар: 92, 78, 65, 80, 79, 85. Ереже: «< 80 → қызыл». Қызыл болатындар: 78, 65 және 79 — үш ұяшық. Енді 78-ді 90-ға өзгертсек, ол ұяшық бірден ақ болады, ал қызыл ұяшық екеу қалады.

# Жиі қате

Шекараны ұмыту. «< 80» шарты 80-нің өзін қамтымайды: 80 балл қызыл болмайды. Егер 80 те белгіленуі керек болса, «<= 80» таңда (2-сурет). Ереже жасамас бұрын өзіңе сұрақ қой: «Шекаралық мән қай топқа жатады?»`,
    `# Зачем?

Представь: учитель смотрит результаты теста 30 учеников. Чтобы быстро увидеть, кому нужна помощь, он отмечает красным маркером баллы ниже 80. На бумаге это просто, но если ученик пересдаст тест и балл изменится, маркер уже не сотрёшь. В таблице эту работу сама делает **условное форматирование**.

# Как?

Условное форматирование — это **правило**, которое меняет вид ячейки (фон, цвет текста, жирность) по условию. У правила три части:

- **к каким ячейкам** оно применяется — диапазон, например B2:B7;
- **какое условие** проверяется — например, «меньше 80»;
- **какой формат** ставится — например, красный фон.

Таблица проверяет правило для каждой ячейки отдельно. Если условие истинно, ячейка окрашивается, если ложно — не меняется. Главное: когда значение меняется, таблица снова проверяет правило и сама меняет цвет (рисунок 1).

# Пример

Баллы: 92, 78, 65, 80, 79, 85. Правило: «< 80 → красный». Красными станут 78, 65 и 79 — три ячейки. Если заменить 78 на 90, эта ячейка сразу станет белой, а красных останется две.

# Частая ошибка

Забыть про границу. Условие «< 80» не включает само 80: балл 80 красным не станет. Если 80 тоже нужно отметить, выбери «<= 80» (рисунок 2). Перед тем как создать правило, спроси себя: «К какой группе относится граничное значение?»`,
    `# Why?

Imagine a teacher looking at the test results of 30 students. To see quickly who needs help, the teacher marks scores below 80 with a red marker. On paper that is easy, but if a student retakes the test and the score changes, the marker cannot be rubbed out. In a sheet, **conditional formatting** does this job by itself.

# How?

Conditional formatting is a **rule** that changes how a cell looks (its fill, text colour, boldness) according to a condition. A rule has three parts:

- **which cells** it applies to: a range, for example B2:B7;
- **which condition** is checked: for example, “less than 80”;
- **which format** is applied: for example, a red fill.

The sheet checks the rule for every cell separately. If the condition is true, the cell is painted; if it is false, nothing changes. Most importantly, when a value changes, the sheet checks the rule again and changes the colour itself (figure 1).

# Example

Scores: 92, 78, 65, 80, 79, 85. Rule: “< 80 → red”. The red ones are 78, 65 and 79: three cells. Change 78 to 90 and that cell turns white at once, leaving two red cells.

# Common mistake

Forgetting the boundary. The condition “< 80” does not include 80 itself: a score of 80 does not turn red. If 80 must be marked too, choose “<= 80” (figure 2). Before you make a rule, ask yourself: “Which group does the boundary value belong to?”`,
  ],
  figs: [
    { art: 'cf-auto', cap: ['Балды өзгерткенде түс өзі ауысады', 'При изменении балла цвет меняется сам', 'Change a score and the colour changes by itself'] },
    { art: 'cf-boundary', cap: ['«< 80» мен «<= 80»: 80 балл қай жаққа түседі?', '«< 80» и «<= 80»: куда попадает 80?', '“< 80” and “<= 80”: where does 80 go?'] },
  ],
});

export const page2 = info('explain', ['Ереже түрлері: бір түс, шкала, өз формуласы', 'Виды правил: один цвет, шкала, своя формула', 'Kinds of rules: single colour, scale, custom formula'], [
  ['Format → Conditional formatting: диапазон, шарт, түс', 'Format → Conditional formatting: диапазон, условие, цвет', 'Format → Conditional formatting: range, condition, colour'],
  ['Түс шкаласы барлық ұяшықты мәнге қарай бояйды', 'Цветовая шкала красит все ячейки по значению', 'A colour scale paints every cell by its value'],
  ['Бүкіл жол үшін: =$C2<80', 'Для всей строки: =$C2<80', 'For a whole row: =$C2<80'],
], {
  read: [
    `# Неге?

Бір ғана «қызыл немесе ақ» ереже әрдайым жеткіліксіз. Кейде мәндердің бәрін «жаман — орташа — жақсы» деп реңкпен көргің келеді, ал кейде бір ұяшықты емес, оқушының бүкіл жолын ерекшелеу керек.

# Қалай?

Google Sheets-те ереже былай жасалады: ұяшықтарды белгіле → **Format → Conditional formatting**. Оң жақта панель ашылады (1-сурет). Онда үш түрлі ереже бар.

**Бір түс** (Single color). «Format cells if» тізімінен шартты таңдайсың: Less than (кіші), Greater than (үлкен), Equal to (тең), Between (аралығында) және т.б. Мәнін жазып, түсті таңдап, Done басасың.

**Түс шкаласы** (Color scale). Шарт жоқ: ең кіші мәнге бір түс, ең үлкеніне екінші түс беріледі, ал аралықтағы мәндер өтпелі реңкпен боялады (2-сурет). Шкала барлық ұяшықты бояйды.

**Өз формуласы** (Custom formula is). Формула = белгісінен басталып, ақиқат не жалған береді. Ол бүкіл жолды бояу үшін керек. A2:C7 белгіленіп, \`=$C2<80\` жазылса, әр жол өз C ұяшығын тексереді (3-сурет). $ белгісі C бағанын бекітеді.

Бір диапазонға бірнеше ереже қоюға болады. Олар тізімдегі ретімен тексеріледі.

# Мысал

Нысана 15000 болсын: одан артығы — жасыл, кемі — қызыл, дәл 15000 — сары. Ол үшін үш ереже керек: Greater than 15000, Less than 15000, Equal to 15000.

# Жиі қате

Өз формуласында $ белгісін ұмыту: \`=C2<80\`. Онда формула әр ұяшыққа жылжиды: B2 ұяшығы C2-ні емес, D2-ні тексереді де, түстер шашырап кетеді.`,
    `# Зачем?

Одного правила «красный или белый» хватает не всегда. Иногда хочется увидеть все значения оттенками «плохо — средне — хорошо», а иногда нужно выделить не одну ячейку, а всю строку ученика.

# Как?

В Google Sheets правило создают так: выдели ячейки → **Format → Conditional formatting**. Справа откроется панель (рисунок 1). В ней три вида правил.

**Один цвет** (Single color). В списке «Format cells if» выбираешь условие: Less than (меньше), Greater than (больше), Equal to (равно), Between (между) и др. Пишешь значение, выбираешь цвет и нажимаешь Done.

**Цветовая шкала** (Color scale). Условия нет: наименьшему значению дают один цвет, наибольшему — другой, а промежуточные окрашиваются плавным оттенком (рисунок 2). Шкала красит все ячейки.

**Своя формула** (Custom formula is). Формула начинается с = и даёт истину или ложь. Она нужна, чтобы красить всю строку. Если выделить A2:C7 и записать \`=$C2<80\`, каждая строка проверяет свою ячейку C (рисунок 3). Знак $ закрепляет столбец C.

На один диапазон можно поставить несколько правил. Они проверяются по порядку списка.

# Пример

Пусть цель — 15000: больше — зелёный, меньше — красный, ровно 15000 — жёлтый. Нужны три правила: Greater than 15000, Less than 15000, Equal to 15000.

# Частая ошибка

Забыть знак $ в своей формуле: \`=C2<80\`. Тогда формула сдвигается для каждой ячейки: B2 проверит не C2, а D2, и цвета разбегутся.`,
    `# Why?

A single “red or white” rule is not always enough. Sometimes you want to see every value as a shade of “bad — middle — good”, and sometimes you need to highlight a student's whole row, not one cell.

# How?

In Google Sheets a rule is made like this: select the cells → **Format → Conditional formatting**. A panel opens on the right (figure 1). It offers three kinds of rules.

**Single color.** In the “Format cells if” list you pick a condition: Less than, Greater than, Equal to, Between and others. You type the value, choose a colour and press Done.

**Color scale.** There is no condition: the smallest value gets one colour, the largest another, and the values in between get a blended shade (figure 2). A scale paints every cell.

**Custom formula is.** The formula starts with = and gives true or false. It is used to paint a whole row. Select A2:C7 and write \`=$C2<80\`: every row checks its own C cell (figure 3). The $ sign pins column C.

One range can have several rules. They are checked in the order of the list.

# Example

Let the target be 15000: above it green, below it red, exactly 15000 yellow. That takes three rules: Greater than 15000, Less than 15000, Equal to 15000.

# Common mistake

Forgetting the $ in a custom formula: \`=C2<80\`. Then the formula shifts for every cell: B2 checks D2 instead of C2, and the colours scatter.`,
  ],
  figs: [
    { art: 'cfpanel', cap: ['Conditional formatting панелі: диапазон, шарт, түс', 'Панель Conditional formatting: диапазон, условие, цвет', 'The Conditional formatting panel: range, condition, colour'] },
    { art: 'cf-scale', cap: ['Түс шкаласы: ең кішісі қызыл, ең үлкені жасыл', 'Цветовая шкала: наименьшее красное, наибольшее зелёное', 'A colour scale: the smallest red, the largest green'] },
    { art: 'cf-rows', cap: ['=$C2<80 формуласы бүкіл жолды бояйды', 'Формула =$C2<80 красит всю строку', 'The formula =$C2<80 paints the whole row'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: ереже қалай тексеріледі', 'Симуляция: как проверяется правило', 'Simulation: how a rule is checked'], [
    ['Шартты, мәнді және түсті таңда, «Қадам» бас: кесте әр ұяшықты жеке тексереді.', 'Выбери условие, значение и цвет, нажми «Шаг»: таблица проверяет каждую ячейку отдельно.', 'Pick a condition, a value and a colour, press “Step”: the sheet checks each cell separately.'],
    ['Соңында бір балды өзгерт — түс өзі ауысады.', 'В конце измени балл — цвет сменится сам.', 'At the end change a score: the colour follows.'],
    ['«Түс шкаласы» режимінде барлық ұяшық боялады.', 'В режиме «Цветовая шкала» окрашиваются все ячейки.', 'In “Colour scale” mode every cell is painted.'],
  ]),
  widget: { kind: 'cond', values: [92, 78, 65, 80, 79, 85], names: [['Алмас', 'Алмас', 'Almas'], ['Айгерім', 'Айгерим', 'Aigerim'], ['Нұрлан', 'Нурлан', 'Nurlan'], ['Дана', 'Дана', 'Dana'], ['Ербол', 'Ербол', 'Erbol'], ['Мөлдір', 'Молдир', 'Moldir']], op: '<', x: 80, colour: 'red' },
};

export const kmj35 = {
  codes: ['7.2.2.3'],
  aim: ['Барлық оқушылар: бір түсті ереже жасап, қай ұяшық боялатынын алдын ала айтады. Көпшілігі: шекаралық мәнді ескеріп, «<» мен «<=» арасынан дұрысын таңдайды, түс шкаласын қолданады. Кейбірі: $ белгісі бар өз формуласымен бүкіл жолды бояйды.',
    'Все ученики: создают правило одного цвета и заранее говорят, какие ячейки окрасятся. Большинство: учитывают граничное значение, выбирают между «<» и «<=», применяют цветовую шкалу. Некоторые: красят всю строку своей формулой со знаком $.',
    'All students: make a single-colour rule and say in advance which cells will be painted. Most: take the boundary value into account, choose between “<” and “<=”, use a colour scale. Some: paint a whole row with a custom formula containing $.'] as T,
  diff: ['L1: симуляцияда дайын ереже, 3-практиканың көмек қадамдары, деңгейлі есептің L1-і. L2: шекараны ескеретін ереже, сары ұяшықтар есебі. L3: ★ түс шкаласы және екі ережелі есеп. Жылдам оқушы көршісіне өз формуласын түсіндіреді.',
    'L1: готовое правило в симуляции, подсказки практики 3, уровень L1 задачи. L2: правило с учётом границы, задача про жёлтые ячейки. L3: ★ цветовая шкала и задача с двумя правилами. Быстрый ученик объясняет соседу свою формулу.',
    'L1: the ready rule in the simulation, the hints of practice 3, level L1 of the problem. L2: a rule that minds the boundary, the yellow-cells problem. L3: ★ a colour scale and the two-rule problem. A fast student explains a custom formula to a neighbour.'] as T,
  assess: ['3-практика: 4 критерий, 8 ұпай (боялған ұяшықтарды сервер тексереді). Деңгейлі есеп: L1–L3, 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы бағалау: «бағдаршам», ауызша сұрақ.',
    'Практика 3: 4 критерия, 8 баллов (окрашенные ячейки проверяет сервер). Уровневая задача: L1–L3, 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: «светофор», устный вопрос.',
    'Practice 3: 4 criteria, 8 points (the server checks the painted cells). Levelled problem: L1–L3, 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: traffic lights, oral questions.'] as T,
  health: ['Экранға дейін 50–70 см, арқа тік. Түстермен жұмыс істегенде 15 минуттан кейін көзге сергіту: алысқа қарап, 10 рет жыпылықтау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см, спина прямая. При работе с цветами через 15 минут — разминка для глаз: посмотреть вдаль, моргнуть 10 раз. Устройство на столе.',
    'Keep 50–70 cm from the screen, back straight. Working with colours, rest the eyes after 15 minutes: look into the distance, blink 10 times. Devices stay on the desk.'] as T,
  t: [
    ['Екі сұрақты шығарып, «Дәптерде маңызды нәрсені қалай белгілейсің?» деп сұрайды.', 'Выводит два вопроса и спрашивает: «Как ты выделяешь важное в тетради?»', 'Shows the two questions and asks: “How do you mark important things in a notebook?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда «< 80» ережесін қадамдап көрсетіп, балды өзгертеді, сосын «<= 80» және шкаланы көрсетеді.', 'Объясняет две страницы учебника. В симуляции по шагам показывает правило «< 80», меняет балл, затем показывает «<= 80» и шкалу.', 'Explains the two textbook pages. In the simulation steps through “< 80”, changes a score, then shows “<= 80” and the scale.'],
    ['Тақтадағы кестеде 80%-дан төмен балдарды бояйды, оқушылар боялатын ұяшықтарды алдын ала болжайды.', 'В таблице на доске красит баллы ниже 80%, ученики заранее предсказывают окрашенные ячейки.', 'Paints the scores below 80% in the board sheet; students predict the painted cells first.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға 3-практиканың көмек қадамдарын ашады.', 'Следит за работой на пульте, затрудняющимся открывает подсказки практики 3.', 'Watches the remote and opens the hints of practice 3 for those who struggle.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «80 балл қызыл бола ма? Неге?»', 'Устный вопрос: «Станет ли 80 красным? Почему?»', 'Oral question: “Will 80 turn red? Why?”'],
    ['Болжам мен нәтижені салыстыру, «бағдаршам».', 'Сравнение прогноза и результата, «светофор».', 'Comparing the prediction with the result, traffic lights.'],
    ['Сервер тексереді: 3-практика 8 ұпай, деңгейлі есеп 6 ұпай.', 'Проверяет сервер: практика 3 — 8 баллов, уровневая задача — 6 баллов.', 'The server marks: practice 3 — 8 points, the levelled problem — 6 points.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
