// Informatics 8, lesson 3.7 (applied problems II: pay, nested IF): the textbook pages (guide v0.10), the IF simulation and the ҚМЖ fields.
import { info, type T } from './dsl';

export const page1 = info('explain', ['Күрделі есепті кезеңдерге бөлу', 'Разбиваем сложную задачу на этапы', 'Splitting a complex problem into stages'], [
  ['Бағандар: деректер → аралық → жауап', 'Столбцы: данные → промежуточные → ответ', 'Columns: data → in-between → answer'],
  ['Солдан оңға толтыр', 'Заполняй слева направо', 'Fill from left to right'],
  ['2-жолды тексер, сосын көшір', 'Проверь строку 2, потом копируй', 'Check row 2, then copy down'],
], {
  read: [
    `# Неге?

Бухгалтер айлық кестесін толтырады: айлық, стажға қосымша ақы, барлығы, салық, қолға тиетін сома. Бір формуламен бәрін бірден есептеуге тырыссаң, ол ұзын әрі қатесі көп болады. Күрделі есепті кішкене қадамдарға бөлсең, әр қадам оңай, ал қате бірден көрінеді.

# Қалай?

Әр бағанның рөлін анықта (1-сурет):

- **бастапқы деректер** — есептің шартынан: айлық (B), стаж (C);
- **аралық нәтижелер** — формулалар: қосымша ақы (D), барлығы (E), салық (F);
- **соңғы жауап** — қолға тиетін сома (G).

Бағандарды **солдан оңға** толтыр: әр келесі баған алдыңғыларға сүйенеді. Алдымен 2-жолдың формулаларын жазып, қолмен шамалап тексер. Тек содан кейін формуланы төмен көшір (2-сурет): сонда бір қате бүкіл бағанға таралмайды.

Қосымша ақының ережесі шартқа байланысты: стаж 5 жыл және одан көп болса 20%, әйтпесе 10%. Мұны IF шешеді: \`=IF(C2>=5;B2*0.2;B2*0.1)\`.

# Мысал

Айгүлдің айлығы 150000, стажы 6 жыл. D2: 6 ≥ 5, сондықтан 150000 × 0,2 = 30000. E2 = 150000 + 30000 = 180000. F2 = 180000 × 0,1 = 18000. G2 = 180000 − 18000 = 162000 теңге.

# Жиі қате

Салықты айлықтан ғана есептеу: \`=B2*0.1\`. Шартта салық барлық сомадан (E) алынады, сондықтан \`=E2*0.1\`. Сөйлемдегі «неден» деген сөзге назар аудар: ол формуланың қай бағанға сүйенетінін айтады.`,
    `# Зачем?

Бухгалтер заполняет ведомость: оклад, надбавка за стаж, итого, налог, сумма на руки. Если пытаться посчитать всё одной формулой, она выйдет длинной и с ошибками. Если разбить сложную задачу на маленькие шаги, каждый шаг простой, а ошибка видна сразу.

# Как?

Определи роль каждого столбца (рисунок 1):

- **исходные данные** — из условия: оклад (B), стаж (C);
- **промежуточные результаты** — формулы: надбавка (D), итого (E), налог (F);
- **окончательный ответ** — сумма на руки (G).

Заполняй столбцы **слева направо**: каждый следующий опирается на предыдущие. Сначала напиши формулы строки 2 и проверь их прикидкой. Только после этого копируй формулу вниз (рисунок 2): так одна ошибка не разойдётся по всему столбцу.

Правило надбавки зависит от условия: стаж 5 лет и больше — 20%, иначе 10%. Это решает IF: \`=IF(C2>=5;B2*0.2;B2*0.1)\`.

# Пример

Оклад Айгуль 150000, стаж 6 лет. D2: 6 ≥ 5, значит 150000 × 0,2 = 30000. E2 = 150000 + 30000 = 180000. F2 = 180000 × 0,1 = 18000. G2 = 180000 − 18000 = 162000 тенге.

# Частая ошибка

Считать налог только с оклада: \`=B2*0.1\`. По условию налог берётся со всей суммы (E), поэтому \`=E2*0.1\`. Обращай внимание на слово «с чего» в условии: оно говорит, на какой столбец опирается формула.`,
    `# Why?

An accountant fills in a pay sheet: the salary, a bonus for years of work, the total, the tax and the net pay. Trying to work all of it out with one formula gives a long formula full of mistakes. Split a complex problem into small steps and each step is simple, and a mistake shows at once.

# How?

Decide what each column is (figure 1):

- the **input data** from the task: the salary (B) and the years (C);
- the **in-between results**, which are formulas: the bonus (D), the total (E), the tax (F);
- the **final answer**: the net pay (G).

Fill the columns **from left to right**: each column builds on the ones before it. First write the formulas of row 2 and check them with a rough sum. Only then copy the formula down (figure 2): this way one mistake does not spread down the whole column.

The bonus rule depends on a condition: 5 years or more gives 20%, otherwise 10%. IF solves this: \`=IF(C2>=5;B2*0.2;B2*0.1)\`.

# Example

Aigul’s salary is 150000 and she has worked 6 years. D2: 6 ≥ 5, so 150000 × 0.2 = 30000. E2 = 150000 + 30000 = 180000. F2 = 180000 × 0.1 = 18000. G2 = 180000 − 18000 = 162000 tenge.

# Common mistake

Taking the tax from the salary only: \`=B2*0.1\`. The task takes the tax from the whole total (E), so it is \`=E2*0.1\`. Watch the words “of what” in the task: they tell you which column the formula builds on.`,
  ],
  figs: [
    { art: 'pay-pipeline', cap: ['Айлық кестесі: бағандар солдан оңға', 'Ведомость: столбцы слева направо', 'A pay sheet: columns from left to right'] },
    { art: 'steps', cap: ['Оқы → деректер → формула → тексер', 'Прочитай → данные → формула → проверь', 'Read → data → formula → check'] },
  ],
});

export const page2 = info('explain', ['Ішкі IF: екіден көп нұсқа', 'Вложенный IF: больше двух вариантов', 'Nested IF: more than two answers'], [
  ['IF-тің үшінші бөлігіне тағы IF', 'В третью часть IF — ещё IF', 'Another IF in the third part of IF'],
  ['Шекараны үлкеннен кішіге', 'Границы от большей к меньшей', 'Limits from the largest down'],
  ['n нұсқаға n − 1 IF керек', 'Для n вариантов нужно n − 1 IF', 'n answers need n − 1 IFs'],
], {
  code: '=IF(B2>=85;5;\n IF(B2>=65;4;\n  IF(B2>=50;3;2)))',
  read: [
    `# Неге?

Ұпайды бағаға айналдыру керек: 85-тен бастап 5, 65-тен 4, 50-ден 3, одан аз болса 2. Нұсқа төртеу, ал бір IF тек екеуін береді. Сондықтан IF-тің ішіне тағы IF жазамыз: **ішкі IF** (вложенный IF, nested IF).

# Қалай?

Жаңа IF алдыңғы IF-тің **«егер жалған»** бөлігіне жазылады (1-сурет):

\`=IF(B2>=85;5;IF(B2>=65;4;IF(B2>=50;3;2)))\`

Кесте шарттарды ретімен тексереді және бірінші рас шартта тоқтайды. Сондықтан шекараларды **үлкеннен кішіге** қарай жаз. Төрт нұсқаға үш IF жеткілікті: соңғы «2» — ешбір шарт орындалмағандағы мән.

Жақшаларды сана: үш IF ашылса, соңында үш жақша жабылады. Ұзын формуланы кестеде бірнеше жолға бөліп жазуға болады (Alt+Enter), сонда оны оқу жеңіл.

# Мысал

B2 = 70: 70 ≥ 85 жалған, 70 ≥ 65 рас — баға 4. B2 = 92: бірінші шарт рас — 5. B2 = 50: 50 ≥ 85 жалған, 50 ≥ 65 жалған, 50 ≥ 50 рас — 3. B2 = 40: үш шарт та жалған — 2.

# Жиі қате

Шарттарды кішіден бастау (2-сурет): \`=IF(B2>=50;3;IF(B2>=65;4;…))\`. 92 ұпай үшін бірінші шарт 92 ≥ 50 рас, сондықтан кесте 3 береді де, қалған шарттарды тексермейді. Тағы бір қате — шекарада > мен >= шатастыру: «65-тен бастап» деген >= 65 болады.`,
    `# Зачем?

Баллы нужно перевести в оценки: от 85 — 5, от 65 — 4, от 50 — 3, меньше — 2. Вариантов четыре, а один IF даёт только два. Поэтому внутрь IF пишем ещё IF: **вложенный IF** (nested IF).

# Как?

Новый IF пишется в часть **«если ложь»** предыдущего (рисунок 1):

\`=IF(B2>=85;5;IF(B2>=65;4;IF(B2>=50;3;2)))\`

Таблица проверяет условия по порядку и останавливается на первом истинном. Поэтому границы пиши **от большей к меньшей**. Для четырёх вариантов хватает трёх IF: последнее «2» — значение, когда ни одно условие не выполнено.

Считай скобки: если открыто три IF, в конце закрываются три скобки. Длинную формулу можно разбить в таблице на несколько строк (Alt+Enter) — так её легче читать.

# Пример

B2 = 70: 70 ≥ 85 — ложь, 70 ≥ 65 — истина, оценка 4. B2 = 92: первое условие истинно — 5. B2 = 50: 50 ≥ 85 — ложь, 50 ≥ 65 — ложь, 50 ≥ 50 — истина, 3. B2 = 40: все три условия ложны — 2.

# Частая ошибка

Начинать условия с меньшего (рисунок 2): \`=IF(B2>=50;3;IF(B2>=65;4;…))\`. Для 92 баллов первое условие 92 ≥ 50 истинно, поэтому таблица выдаст 3 и не станет проверять остальные. Ещё ошибка — путать > и >= на границе: «от 65» — это >= 65.`,
    `# Why?

Scores have to become marks: 85 and up gives 5, from 65 gives 4, from 50 gives 3, and less gives 2. There are four answers, but one IF gives only two. So we write another IF inside the IF: a **nested IF**.

# How?

The new IF goes into the **“if false”** part of the one before (figure 1):

\`=IF(B2>=85;5;IF(B2>=65;4;IF(B2>=50;3;2)))\`

The sheet checks the conditions in order and stops at the first true one. So write the limits **from the largest to the smallest**. Three IFs are enough for four answers: the last “2” is the value when no condition holds.

Count the brackets: three IFs opened means three brackets closed at the end. A long formula can be split over several lines in the sheet (Alt+Enter) so that it is easier to read.

# Example

B2 = 70: 70 ≥ 85 is false, 70 ≥ 65 is true, so the mark is 4. B2 = 92: the first condition is true, 5. B2 = 50: 50 ≥ 85 false, 50 ≥ 65 false, 50 ≥ 50 true, so 3. B2 = 40: all three are false, so 2.

# Common mistake

Starting with the smallest limit (figure 2): \`=IF(B2>=50;3;IF(B2>=65;4;…))\`. For 92 points the first condition, 92 ≥ 50, is true, so the sheet gives 3 and never checks the rest. Another mistake is mixing up > and >= on a limit: “from 65” means >= 65.`,
  ],
  figs: [
    { art: 'nestedif', cap: ['Ішкі IF: шарттар ретімен', 'Вложенный IF: условия по порядку', 'Nested IF: conditions in order'] },
    { art: 'if-order', cap: ['Жиі қате: шарттар кішіден басталған', 'Частая ошибка: условия начаты с меньшего', 'Common mistake: limits starting from the smallest'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: ұпайдан баға', 'Симуляция: из баллов в оценку', 'Simulation: from scores to marks'], [
    ['«Қадам» бас: әр ұпай үшін шарттар ретімен тексеріледі.', 'Нажми «Шаг»: для каждого балла условия проверяются по порядку.', 'Press “Step”: for each score the conditions are checked in order.'],
    ['«Кішіден бастап» таңда: 92 ұпай неге 3 болды?', 'Выбери «С меньшего»: почему 92 балла дали 3?', 'Choose “Smallest first”: why did 92 points give 3?'],
    ['Шекараны өзгерт: 65-ті 70 ет, 67 ұпай нешеге айналды?', 'Измени границу 65 на 70: какой стала оценка за 67?', 'Change the limit from 65 to 70: what does 67 become?'],
  ]),
  widget: { kind: 'iffn', values: [92, 78, 55, 40, 67, 85, 50, 64], sets: [
    { name: ['Үлкеннен бастап', 'С большего', 'Largest first'], rules: [['>=', 85, '5'], ['>=', 65, '4'], ['>=', 50, '3']], else: '2' },
    { name: ['Кішіден бастап (қате)', 'С меньшего (ошибка)', 'Smallest first (wrong)'], rules: [['>=', 50, '3'], ['>=', 65, '4'], ['>=', 85, '5']], else: '2' },
  ] },
};

export const kmj37 = {
  codes: ['8.2.2.4'],
  aim: ['Барлық оқушылар: күрделі есепті бағандарға бөліп, IF-пен қосымша ақыны есептейді. Көпшілігі: салық пен қолға тиетін соманы табады, ішкі IF-пен ұпайды бағаға айналдырады. Кейбірі: шарттардың ретін түсіндіріп, шекарадағы мәндерді тексереді.',
    'Все ученики: разбивают сложную задачу на столбцы и считают надбавку функцией IF. Большинство: находят налог и сумму на руки, вложенным IF переводят баллы в оценки. Некоторые: объясняют порядок условий и проверяют значения на границе.',
    'All students: split a complex problem into columns and work out the bonus with IF. Most: find the tax and the net pay, and turn scores into marks with a nested IF. Some: explain the order of the conditions and check the values on a limit.'] as T,
  diff: ['L1: деңгейлі есептің L1-і (бір IF), симуляцияның дайын шекаралары. L2: айлық кестесі, L2 (қолға тиетін сома). L3: ұпайдан баға кестесі, ★ ішкі IF есебі, L3 (шекарадағы ұпай).',
    'L1: уровень L1 (один IF), готовые границы симуляции. L2: ведомость, L2 (сумма на руки). L3: таблица оценок, ★ задача на вложенный IF, L3 (балл на границе).',
    'L1: level L1 (one IF), the ready limits of the simulation. L2: the pay sheet, L2 (net pay). L3: the marks sheet, the ★ nested IF problem, L3 (a score on the limit).'] as T,
  assess: ['1-практика: 7 критерий, 10 ұпай. 2-практика: 7 критерий, 11 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. ★ есеп: 2 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%.',
    'Практика 1: 7 критериев, 10 баллов. Практика 2: 7 критериев, 11 баллов. Уровневая задача: 1 + 2 + 3 балла. ★ задача: 2 балла. Тест: 2 вопроса. При повторной отправке не больше 80%.',
    'Practice 1: 7 criteria, 10 points. Practice 2: 7 criteria, 11 points. Levelled problem: 1 + 2 + 3 points. ★ problem: 2 points. Test: 2 questions. A resend gets at most 80%.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, екі сұрақты шығарады: «Айлық кестесінде қандай бағандар болады?»', 'Показывает план урока и два вопроса: «Какие столбцы будут в ведомости?»', 'Shows the lesson plan and two questions: “Which columns does a pay sheet need?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда «үлкеннен» және «кішіден» бастайтын IF-ті салыстырады.', 'Объясняет две страницы учебника. В симуляции сравнивает IF «с большего» и «с меньшего».', 'Explains the two textbook pages. Compares “largest first” and “smallest first” IF in the simulation.'],
    ['Еңбекақы мысалын тақтада бірге шығарады.', 'Вместе решает на доске пример с зарплатой.', 'Solves the pay example on the board together.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға «алдымен 2-жол, сосын көшір» дейді.', 'Следит за работой на пульте, затрудняющимся говорит «сначала строка 2, потом копируй».', 'Watches the remote and tells those who struggle: “row 2 first, then copy”.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «92 ұпай неге 3 болып шықты?»', 'Устный вопрос: «Почему 92 балла дали 3?»', 'Oral question: “Why did 92 points give 3?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, деңгейлі есеп, ★ есеп.', 'Проверяет сервер: критерии таблицы, уровневая задача, ★ задача.', 'The server marks: the sheet criteria, the levelled problem and the ★ problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
