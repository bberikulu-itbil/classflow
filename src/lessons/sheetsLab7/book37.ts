// Informatics 7, lesson 3.7 (IF, modeling): the textbook pages (guide v0.10), the IF simulation and the ҚМЖ fields.
import { info, type T } from '../sheetsLab/dsl';

export const page1 = info('explain', ['IF функциясы: кесте шешім қабылдайды', 'Функция IF: таблица принимает решение', 'The IF function: the sheet decides'], [
  ['=IF(шарт; егер рас; егер жалған)', '=IF(условие; если истина; если ложь)', '=IF(condition; if true; if false)'],
  ['Шарт — салыстыру: >, <, >=, <=, =', 'Условие — сравнение: >, <, >=, <=, =', 'A condition is a comparison: >, <, >=, <=, ='],
  ['Мәтін тырнақшада: "Pass"', 'Текст в кавычках: "Pass"', 'Text goes in quotes: "Pass"'],
], {
  code: '=IF(C2>=75; "Pass"; "Fail")',
  read: [
    `# Неге?

Мұғалім 30 оқушының емтихан нәтижесін қарап, әрқайсысына «өтті» не «өтпеді» деп жазады. Қолмен жазғанда қателесу оңай, ал балл өзгерсе, бәрін қайта тексеру керек. Кесте мұны өзі шеше алады: ол үшін **IF** (ЕСЛИ) функциясы бар. Кестеде шындықтағы процесті осылай қайталау **модельдеу** деп аталады.

# Қалай?

IF функциясының үш бөлігі бар (2-сурет):

- **шарт** — рас (TRUE) не жалған (FALSE) болатын салыстыру: \`C2>=75\`;
- **егер рас** — шарт орындалса көрсетілетін мән: \`"Pass"\`;
- **егер жалған** — шарт орындалмаса көрсетілетін мән: \`"Fail"\`.

Бөліктер нүктелі үтірмен (;) бөлінеді. Салыстыру белгілері: > (үлкен), < (кіші), >= (үлкен не тең), <= (кіші не тең), = (тең). Кесте шартты тексеріп, екі жолдың бірін таңдайды (1-сурет).

# Мысал

Алмастың орташа баллы 80, Айгерімнікі 65. D2 ұяшығына \`=IF(C2>=75;"Pass";"Fail")\` жазамыз: 80 ≥ 75 рас, сондықтан «Pass». Формуланы төмен көшіреміз: D3-те 65 ≥ 75 жалған, сондықтан «Fail». Балл 75 болса, «Pass» шығады, өйткені >= белгісі 75-ті де қамтиды.

# Жиі қате

Мәтінді тырнақшасыз жазу: \`=IF(C2>=75;Pass;Fail)\` — кесте Pass-ты функция не ұяшық аты деп ойлап, қате береді. Екінші қате — > мен >= айырмасын ескермеу.`,
    `# Зачем?

Учитель смотрит результаты экзамена 30 учеников и каждому пишет «сдал» или «не сдал». Вручную легко ошибиться, а если балл изменится, всё придётся проверять заново. Таблица может решить это сама: для этого есть функция **IF** (ЕСЛИ). Такое повторение реального процесса в таблице называется **моделированием**.

# Как?

У функции IF три части (рисунок 2):

- **условие** — сравнение, которое истинно (TRUE) или ложно (FALSE): \`C2>=75\`;
- **если истина** — значение, когда условие выполнено: \`"Pass"\`;
- **если ложь** — значение, когда условие не выполнено: \`"Fail"\`.

Части разделяются точкой с запятой (;). Знаки сравнения: > (больше), < (меньше), >= (больше или равно), <= (меньше или равно), = (равно). Таблица проверяет условие и выбирает одну из двух дорог (рисунок 1).

# Пример

Средний балл Алмаса 80, Айгерим — 65. В D2 пишем \`=IF(C2>=75;"Pass";"Fail")\`: 80 ≥ 75 — истина, значит «Pass». Копируем формулу вниз: в D3 65 ≥ 75 — ложь, значит «Fail». Если балл 75, выйдет «Pass», ведь знак >= включает и 75.

# Частая ошибка

Писать текст без кавычек: \`=IF(C2>=75;Pass;Fail)\` — таблица примет Pass за имя функции или ячейки и выдаст ошибку. Вторая ошибка — не учитывать разницу между > и >=.`,
    `# Why?

A teacher looks through the exam results of 30 pupils and writes “passed” or “failed” for each one. By hand it is easy to make a mistake, and if a score changes, everything has to be checked again. The sheet can decide this by itself with the **IF** function. Repeating a real process in a sheet like this is called **modelling**.

# How?

The IF function has three parts (figure 2):

- the **condition**: a comparison that is true (TRUE) or false (FALSE): \`C2>=75\`;
- **if true**: the value shown when the condition holds: \`"Pass"\`;
- **if false**: the value shown when it does not: \`"Fail"\`.

The parts are separated with semicolons (;). The comparison signs are > (greater), < (less), >= (greater or equal), <= (less or equal) and = (equal). The sheet tests the condition and takes one of two roads (figure 1).

# Example

Almas’s average is 80 and Aigerim’s is 65. In D2 we type \`=IF(C2>=75;"Pass";"Fail")\`: 80 ≥ 75 is true, so “Pass”. We copy the formula down: in D3, 65 ≥ 75 is false, so “Fail”. A score of 75 gives “Pass”, because >= takes in 75 as well.

# Common mistake

Writing text without quotes: \`=IF(C2>=75;Pass;Fail)\`. The sheet takes Pass for the name of a function or a cell and shows an error. The second mistake is ignoring the difference between > and >=.`,
  ],
  figs: [
    { art: 'ifflow', cap: ['IF шартты тексеріп, екі жолдың бірін таңдайды', 'IF проверяет условие и выбирает одну из двух дорог', 'IF tests the condition and takes one of two roads'] },
    { art: 'if-args', cap: ['IF-тің үш бөлігі', 'Три части IF', 'The three parts of IF'] },
  ],
});

export const page2 = info('explain', ['Кіріктірілген IF: бірнеше шарт', 'Вложенный IF: несколько условий', 'Nested IF: several conditions'], [
  ['Үшінші бөлікке тағы бір IF', 'В третью часть — ещё один IF', 'Another IF goes into the third part'],
  ['Шарттар ретімен тексеріледі', 'Условия проверяются по порядку', 'The conditions are checked in order'],
  ['Әр IF-тің жақшасын жап', 'Закрывай скобку каждого IF', 'Close the bracket of every IF'],
], {
  code: '=IF(A1>85; "5"; IF(A1>65; "4"; "3"))',
  read: [
    `# Неге?

IF екі нұсқаның бірін береді. Ал баға үшеу болса ше: 5, 4 және 3? Бір IF жетпейді. Сонда IF-тің ішіне тағы бір IF жазамыз. Мұны **кіріктірілген IF** (вложенный IF, nested IF) дейді.

# Қалай?

Екінші IF бірінші IF-тің «егер жалған» бөлігіне жазылады (1-сурет):

\`=IF(A1>85; "5"; IF(A1>65; "4"; "3"))\`

Кесте оны былай оқиды:

- A1 85-тен үлкен бе? Иә болса — «5», қалғаны тексерілмейді;
- жоқ болса, A1 65-тен үлкен бе? Иә болса — «4»;
- бұл да жалған болса — «3».

Шарттар **ретімен** тексеріледі, бірінші рас шарт жауапты береді. Сондықтан шекараны үлкеннен кішіге қарай жаз. Әр IF-тің жақшасы бар: екі IF болса, соңында екі жабылатын жақша тұрады.

# Мысал

A1 = 70: 70 > 85 жалған, 70 > 65 рас — нәтиже «4». A1 = 90: бірінші шарт рас — «5». A1 = 65: 65 > 85 жалған, 65 > 65 те жалған (65 өзінен үлкен емес) — нәтиже «3». Шекарадағы мәндерді әрқашан бөлек тексер.

# Жиі қате

Тырнақшаны ұмыту және > мен >= белгілерін шатастыру (2-сурет): \`=IF(C2>75;"Pass";"Fail")\` 75 баллды «Fail» деп көрсетеді. Тағы бір қате — жақшаны жаппай қалдыру: кесте формуланы қабылдамайды.`,
    `# Зачем?

IF даёт один из двух вариантов. А если оценок три: 5, 4 и 3? Одного IF не хватит. Тогда внутрь IF пишем ещё один IF. Это называется **вложенный IF** (nested IF).

# Как?

Второй IF пишется в часть «если ложь» первого IF (рисунок 1):

\`=IF(A1>85; "5"; IF(A1>65; "4"; "3"))\`

Таблица читает его так:

- A1 больше 85? Если да — «5», остальное не проверяется;
- если нет, A1 больше 65? Если да — «4»;
- если и это ложь — «3».

Условия проверяются **по порядку**, ответ даёт первое истинное условие. Поэтому границы пиши от большей к меньшей. У каждого IF своя скобка: если IF два, в конце стоят две закрывающие скобки.

# Пример

A1 = 70: 70 > 85 — ложь, 70 > 65 — истина, результат «4». A1 = 90: первое условие истинно — «5». A1 = 65: 65 > 85 — ложь, 65 > 65 тоже ложь (65 не больше самого себя) — результат «3». Значения на границе всегда проверяй отдельно.

# Частая ошибка

Забыть кавычки и перепутать > и >= (рисунок 2): \`=IF(C2>75;"Pass";"Fail")\` покажет 75 баллов как «Fail». Ещё одна ошибка — не закрыть скобку: таблица не примет формулу.`,
    `# Why?

IF gives one of two answers. What if there are three marks: 5, 4 and 3? One IF is not enough. So we write another IF inside the IF. This is called a **nested IF**.

# How?

The second IF goes into the “if false” part of the first one (figure 1):

\`=IF(A1>85; "5"; IF(A1>65; "4"; "3"))\`

The sheet reads it like this:

- is A1 greater than 85? If yes, “5”, and nothing else is checked;
- if not, is A1 greater than 65? If yes, “4”;
- if that is false too, “3”.

The conditions are checked **in order** and the first true one gives the answer. So write the limits from the largest to the smallest. Each IF has its own bracket: with two IFs there are two closing brackets at the end.

# Example

A1 = 70: 70 > 85 is false, 70 > 65 is true, so the result is “4”. A1 = 90: the first condition is true, “5”. A1 = 65: 65 > 85 is false, and 65 > 65 is false too (65 is not greater than itself), so “3”. Always check the values on a limit separately.

# Common mistake

Forgetting the quotes and mixing up > and >= (figure 2): \`=IF(C2>75;"Pass";"Fail")\` shows a score of 75 as “Fail”. Another mistake is leaving a bracket open: the sheet will not accept the formula.`,
  ],
  figs: [
    { art: 'nestedif', cap: ['Кіріктірілген IF: шарттар ретімен', 'Вложенный IF: условия по порядку', 'Nested IF: conditions in order'] },
    { art: 'if-mistakes', cap: ['Жиі қателер: тырнақша және шекара', 'Частые ошибки: кавычки и граница', 'Common mistakes: quotes and the limit'] },
  ],
});

const NAMES: T[] = [['Алмас', 'Алмас', 'Almas'], ['Айгерім', 'Айгерим', 'Aigerim'], ['Нұрлан', 'Нурлан', 'Nurlan'], ['Дана', 'Дана', 'Dana'], ['Ербол', 'Ербол', 'Erbol'], ['Мөлдір', 'Молдир', 'Moldir']];
export const sim = {
  ...info('example', ['Симуляция: IF жолдарды қалай тексереді', 'Симуляция: как IF проверяет строки', 'Simulation: how IF checks the rows'], [
    ['«Қадам» бас: әр баллға шарт тексеріледі — TRUE не FALSE.', 'Нажми «Шаг»: для каждого балла проверяется условие — TRUE или FALSE.', 'Press “Step”: the condition is checked for each score, TRUE or FALSE.'],
    ['Шекараны өзгерт: 75-ті 80 ет, кім «Fail» болды?', 'Измени границу: 75 на 80 — кто стал «Fail»?', 'Change the limit from 75 to 80: who becomes “Fail”?'],
    ['«Кіріктірілген IF» таңда: шарттар ретімен тексеріледі.', 'Выбери «Вложенный IF»: условия проверяются по порядку.', 'Choose “Nested IF”: the conditions are checked in order.'],
  ]),
  widget: { kind: 'iffn', col: 'C', values: [80, 65, 85, 75, 90, 70], names: NAMES, sets: [
    { name: ['Бір IF', 'Один IF', 'One IF'], rules: [['>=', 75, 'Pass']], else: 'Fail' },
    { name: ['Кіріктірілген IF', 'Вложенный IF', 'Nested IF'], rules: [['>', 85, '5'], ['>', 65, '4']], else: '3' },
  ] },
};

export const kmj37 = {
  codes: ['7.2.2.3'],
  aim: ['Барлық оқушылар: IF функциясының үш бөлігін атап, «Pass/Fail» мәртебесін есептейді. Көпшілігі: SUM, AVERAGE, MIN, MAX функцияларымен деректерді талдайды. Кейбірі: кіріктірілген IF жазып, шекарадағы мәндерді тексереді.',
    'Все ученики: называют три части IF и считают статус «Pass/Fail». Большинство: анализируют данные функциями SUM, AVERAGE, MIN, MAX. Некоторые: пишут вложенный IF и проверяют значения на границе.',
    'All students: name the three parts of IF and work out a Pass/Fail status. Most: analyse data with SUM, AVERAGE, MIN and MAX. Some: write a nested IF and check the values on a limit.'] as T,
  diff: ['L1: 1-практиканың көмек қадамдары, деңгейлі есептің L1-і (бір IF). L2: жалақы статистикасы, L2 (кіріктірілген IF шекарада). L3: ★ Дананың шекарадағы баллы, L3 (Pass санау).',
    'L1: подсказки практики 1, уровень L1 (один IF). L2: статистика зарплат, L2 (вложенный IF на границе). L3: ★ граничный балл Даны, L3 (подсчёт Pass).',
    'L1: the hints of practice 1, level L1 (one IF). L2: salary statistics, L2 (nested IF on a limit). L3: the ★ limit score of Dana, L3 (counting Pass).'] as T,
  assess: ['1-практика: 6 критерий, 10 ұпай. 2-практика: 5 критерий, 9 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика 1: 6 критериев, 10 баллов. Практика 2: 5 критериев, 9 баллов. Уровневая задача: 1 + 2 + 3 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Practice 1: 6 criteria, 10 points. Practice 2: 5 criteria, 9 points. Levelled problem: 1 + 2 + 3 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, «Автоматты кесте ыңғайлы ма, әлде қолмен толтыру ма?» деп сұрайды.', 'Показывает план урока и спрашивает: «Что удобнее — автоматическая таблица или ручное заполнение?»', 'Shows the lesson plan and asks: “Which is easier, an automatic table or filling it in by hand?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда бір IF-ті, сосын кіріктірілген IF-ті ойнатып, шекараны өзгертеді.', 'Объясняет две страницы учебника. В симуляции проигрывает один IF, затем вложенный, меняет границу.', 'Explains the two textbook pages. Plays one IF, then the nested IF in the simulation and changes the limit.'],
    ['Кестеде «Pass/Fail» мәртебесін IF-пен есептеп, формуланы төмен көшіреді.', 'В таблице считает «Pass/Fail» функцией IF и копирует формулу вниз.', 'Works out Pass/Fail with IF in the sheet and copies the formula down.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға тырнақша мен ; белгісін еске салады.', 'Следит за работой на пульте, затрудняющимся напоминает о кавычках и «;».', 'Watches the remote and reminds those who struggle about quotes and “;”.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «A1 = 65 болса, =IF(A1>65;"4";"3") не береді?»', 'Устный вопрос: «Что даст =IF(A1>65;"4";"3") при A1 = 65?»', 'Oral question: “What does =IF(A1>65;"4";"3") give when A1 = 65?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, деңгейлі есеп, қысқа жауап.', 'Проверяет сервер: критерии таблицы, уровневая задача, короткий ответ.', 'The server marks: the sheet criteria, the levelled problem and the short answer.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
