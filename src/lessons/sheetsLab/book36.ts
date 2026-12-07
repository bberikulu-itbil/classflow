// Informatics 8, lesson 3.6 (applied problems): the textbook pages (guide v0.10), the percent simulation and the ҚМЖ fields.
import { info, type T } from './dsl';

export const page1 = info('explain', ['Өмірлік есептің кестелік моделі', 'Табличная модель жизненной задачи', 'A table model of a real-life problem'], [
  ['Модель = деректер + тұрақты шама + формула', 'Модель = данные + константа + формулы', 'Model = data + constant + formulas'],
  ['Тұрақты шама жеке ұяшықта', 'Константа — в отдельной ячейке', 'A constant lives in its own cell'],
  ['Бір ұяшықты өзгерт — бәрі қайта есептеледі', 'Меняешь одну ячейку — всё пересчитывается', 'Change one cell and everything is worked out again'],
], {
  read: [
    `# Неге?

Сынып саяхатқа шығады: автобус, музей билеті, түскі ас. Мұғалім сұрайды: «Бір оқушы қанша төлейді? Ал жеңілдік 10% емес, 20% болса ше?» Әр сұраққа қағазда қайта есептеу ұзақ. **Қолданбалы есеп** (прикладная задача, applied problem) — өмірден алынған есеп: сатып алу, бюджет, жол ақысы, жеңілдік. Оны кестеде бір рет құрып, кейін тек деректерді өзгертеміз.

# Қалай?

Кестелік **модель** (модель, model) үш бөліктен тұрады (1-сурет):

- **деректер** — есептің шартындағы сандар: баға, саны;
- **тұрақты шама** (константа, constant) — бәріне ортақ бір мән: жеңілдік пайызы, оқушылар саны. Ол жеке ұяшықта тұрады;
- **формулалар** — деректер мен тұрақты шамаға сілтеме жасайды: \`=B2*(1-B6)\`.

Формулада санның өзін емес, ұяшықтың адресін жаз. Сонда тұрақты шаманы өзгерткенде барлық нәтиже өздігінен қайта есептеледі (2-сурет). Бұл модельдің басты артықшылығы: «не болады, егер…?» сұрағына бірден жауап аласың.

# Мысал

Билет 800, түскі ас 1500, автобус 1200 теңге, жеңілдік B6 = 10%. Билеттің құны: 800 × 0,9 = 720. Барлығы 720 + 1350 + 1080 = 3150. B6-ны 20% етсек, кесте бірден 640, 1200, 960 және 2800 көрсетеді.

# Жиі қате

Жеңілдікті әр формулаға санмен жазу: \`=B2*0.9\`. Жеңілдік өзгерсе, әр формуланы қолмен түзету керек, біреуі ұмытылса, жауап қате болады. Көшіргенде тұрақты шаманың адресі жылжымауы үшін $B$6 деп бекіт.`,
    `# Зачем?

Класс едет на экскурсию: автобус, билет в музей, обед. Учитель спрашивает: «Сколько платит один ученик? А если скидка не 10%, а 20%?» Пересчитывать каждый раз на бумаге долго. **Прикладная задача** (applied problem) — задача из жизни: покупка, бюджет, проезд, скидка. Её один раз строят в таблице, а потом меняют только данные.

# Как?

Табличная **модель** (model) состоит из трёх частей (рисунок 1):

- **данные** — числа из условия: цена, количество;
- **константа** (constant) — одно общее значение: процент скидки, число учеников. Она стоит в отдельной ячейке;
- **формулы** — ссылаются на данные и константу: \`=B2*(1-B6)\`.

В формуле пиши не само число, а адрес ячейки. Тогда при изменении константы все результаты пересчитаются сами (рисунок 2). Это главное достоинство модели: ответ на вопрос «что будет, если…?» получаешь сразу.

# Пример

Билет 800, обед 1500, автобус 1200 тенге, скидка B6 = 10%. Стоимость билета: 800 × 0,9 = 720. Всего 720 + 1350 + 1080 = 3150. Если сделать B6 = 20%, таблица сразу покажет 640, 1200, 960 и 2800.

# Частая ошибка

Вписывать скидку числом в каждую формулу: \`=B2*0.9\`. Если скидка изменится, каждую формулу придётся править вручную, а если забыть одну, ответ будет неверным. Чтобы адрес константы не сдвигался при копировании, закрепи его: $B$6.`,
    `# Why?

The class is going on a trip: a bus, museum tickets and lunch. The teacher asks: “How much does one pupil pay? And what if the discount is 20%, not 10%?” Working it out again on paper each time is slow. An **applied problem** is a problem from life: shopping, a budget, travel, a discount. We build it in a sheet once and then change only the data.

# How?

A table **model** has three parts (figure 1):

- the **data**: the numbers from the task, such as prices and quantities;
- a **constant**: one value shared by everything, such as the discount or the number of pupils. It sits in its own cell;
- the **formulas**: they refer to the data and the constant: \`=B2*(1-B6)\`.

Write the address of a cell in a formula, not the number itself. Then when the constant changes, every result is worked out again by itself (figure 2). This is the main strength of a model: “what if…?” gets an answer at once.

# Example

A ticket costs 800, lunch 1500 and the bus 1200 tenge, and the discount in B6 is 10%. The ticket then costs 800 × 0.9 = 720. The total is 720 + 1350 + 1080 = 3150. Make B6 20% and the sheet shows 640, 1200, 960 and 2800 at once.

# Common mistake

Typing the discount as a number into every formula: \`=B2*0.9\`. If the discount changes, every formula must be fixed by hand, and one forgotten formula gives a wrong answer. Fix the constant’s address with $B$6 so that it does not move when copied.`,
  ],
  figs: [
    { art: 'model-parts', cap: ['Модельдің үш бөлігі: деректер, тұрақты шама, формулалар', 'Три части модели: данные, константа, формулы', 'The three parts of a model: data, constant, formulas'] },
    { art: 'what-if', cap: ['«Не болады, егер…?» — бір ұяшықты өзгерту', '«Что будет, если…?» — меняем одну ячейку', '“What if…?”: changing one cell'] },
  ],
});

export const page2 = info('explain', ['Пайыз формулалары', 'Формулы процентов', 'Percent formulas'], [
  ['Пайызы: =B2*C2/100', 'Процент: =B2*C2/100', 'A percent of: =B2*C2/100'],
  ['Өсім: =B2*(1+C2/100), жеңілдік: =B2*(1-C2/100)', 'Рост: =B2*(1+C2/100), скидка: =B2*(1-C2/100)', 'Increase: =B2*(1+C2/100), discount: =B2*(1-C2/100)'],
  ['Пайызды 100-ге бөлуді ұмытпа', 'Не забудь разделить процент на 100', 'Do not forget to divide the percent by 100'],
], {
  code: '=B2*C2/100\n=B2*(1+C2/100)\n=B2*(1-C2/100)',
  read: [
    `# Неге?

Қолданбалы есептердің көбінде пайыз бар: жеңілдік, салық, баға өсімі, жинақтың өсуі. Үш формуланы білсең, олардың бәрін шығара аласың.

# Қалай?

Сан B2-де, пайыз C2-де тұрсын (1-сурет):

- санның **пайызы**: \`=B2*C2/100\` — 2000-ның 15%-ы 300;
- **өсім** (баға қымбаттады): \`=B2*(1+C2/100)\` — 2000 + 15% = 2300;
- **жеңілдік** (баға арзандады): \`=B2*(1-C2/100)\` — 2000 − 15% = 1700.

Пайызды C2-ге 15 деп жазсаң, формулада 100-ге бөлесің. Ал ұяшықтың пішімі Percent болса (15%), онда ұяшықтағы мән 0,15 болады да, 100-ге бөлудің керегі жоқ: \`=B2*(1+C2)\`. Біреуін таңдап, бүкіл кестеде соны ұстан.

Бір адамға шаққанда жалпы соманы адам санына бөлеміз: \`=D6/B3\`. Нәтижені **ROUND** функциясымен дөңгелектеуге болады: \`=ROUND(D6/B3;0)\`.

# Мысал

Жол 450 км, көлік 100 км-ге 8 л бензин жұмсайды, 1 литр 190 теңге. Бензин: 450 × 8 / 100 = 36 л. Құны: 36 × 190 = 6840 теңге. Үш адамға бөлсе, әрқайсысы 2280 теңге төлейді.

# Жиі қате

Пайызды 100-ге бөлмеу (2-сурет): C2 = 15 болса, \`=B2*(1+C2)\` 2000 × 16 = 32000 береді. Тағы бір қате — пайыздың орнына санды қосу: \`=B2+15\` 15 теңге қосады, 15% емес. Жауапты шамамен тексер: 15% өсім 2000-ды 32000-ға айналдыра алмайды.`,
    `# Зачем?

В большинстве прикладных задач есть проценты: скидка, налог, рост цены, рост вклада. Зная три формулы, ты решишь их все.

# Как?

Пусть число стоит в B2, а процент в C2 (рисунок 1):

- **процент** от числа: \`=B2*C2/100\` — 15% от 2000 равно 300;
- **рост** (цена выросла): \`=B2*(1+C2/100)\` — 2000 + 15% = 2300;
- **скидка** (цена снизилась): \`=B2*(1-C2/100)\` — 2000 − 15% = 1700.

Если в C2 записано 15, в формуле делишь на 100. А если у ячейки формат Percent (15%), в ней хранится 0,15 и делить на 100 не нужно: \`=B2*(1+C2)\`. Выбери один способ и держись его во всей таблице.

Чтобы найти сумму на одного, общую сумму делим на число людей: \`=D6/B3\`. Результат можно округлить функцией **ROUND**: \`=ROUND(D6/B3;0)\`.

# Пример

Дорога 450 км, машина тратит 8 л бензина на 100 км, литр стоит 190 тенге. Бензин: 450 × 8 / 100 = 36 л. Стоимость: 36 × 190 = 6840 тенге. Если разделить на троих, каждый платит 2280 тенге.

# Частая ошибка

Не делить процент на 100 (рисунок 2): при C2 = 15 формула \`=B2*(1+C2)\` даёт 2000 × 16 = 32000. Ещё одна ошибка — прибавлять число вместо процента: \`=B2+15\` прибавит 15 тенге, а не 15%. Проверяй ответ прикидкой: рост на 15% не превратит 2000 в 32000.`,
    `# Why?

Most applied problems have percentages in them: a discount, a tax, a price rise, savings that grow. Know three formulas and you can solve them all.

# How?

Let the number be in B2 and the percent in C2 (figure 1):

- a **percent of** a number: \`=B2*C2/100\`, so 15% of 2000 is 300;
- an **increase** (the price went up): \`=B2*(1+C2/100)\`, so 2000 + 15% = 2300;
- a **discount** (the price went down): \`=B2*(1-C2/100)\`, so 2000 − 15% = 1700.

If C2 holds 15, the formula divides by 100. If the cell is formatted as Percent (15%), it holds 0.15 and there is no need to divide: \`=B2*(1+C2)\`. Choose one way and keep to it in the whole sheet.

To find the cost per person, divide the total by the number of people: \`=D6/B3\`. The **ROUND** function can round the result: \`=ROUND(D6/B3;0)\`.

# Example

The road is 450 km, the car uses 8 L of petrol per 100 km, and a litre costs 190 tenge. Petrol: 450 × 8 / 100 = 36 L. Cost: 36 × 190 = 6840 tenge. Shared by three people, each pays 2280 tenge.

# Common mistake

Not dividing the percent by 100 (figure 2): with C2 = 15, \`=B2*(1+C2)\` gives 2000 × 16 = 32000. Another mistake is adding a number instead of a percent: \`=B2+15\` adds 15 tenge, not 15%. Check the answer roughly: a 15% rise cannot turn 2000 into 32000.`,
  ],
  figs: [
    { art: 'pct-three', cap: ['Үш формула: пайызы, өсім, жеңілдік', 'Три формулы: процент, рост, скидка', 'Three formulas: percent of, increase, discount'] },
    { art: 'pct-mistake', cap: ['Жиі қате: пайыз 100-ге бөлінбеген', 'Частая ошибка: процент не разделён на 100', 'Common mistake: the percent is not divided by 100'] },
  ],
});

export const sim = {
  ...info('example', ['Симуляция: пайыз қалай есептеледі', 'Симуляция: как считается процент', 'Simulation: how a percentage is worked out'], [
    ['Екі сұрақ: бөлік бүтіннің неше пайызы? Бүтіннің p%-ы қанша?', 'Два вопроса: сколько процентов часть от целого? Сколько составляет p% целого?', 'Two questions: what percent of the whole is the part? What is p% of the whole?'],
    ['Әр қадамда формула, сақталған мән және Percent пішімі көрсетіледі.', 'На каждом шаге видны формула, хранимое значение и формат Percent.', 'Each step shows the formula, the stored value and the Percent format.'],
    ['Ауыстырғышпен жиі қатені қара: ×100 және Percent пішімі бірге.', 'Переключателем посмотри частую ошибку: ×100 и формат Percent вместе.', 'Use the switch to see the common slip: ×100 together with the Percent format.'],
  ]),
  widget: { kind: 'pct', whole: 2000, part: 300, p: 15, mode: 'part' },
};

export const kmj36 = {
  codes: ['8.2.2.4'],
  aim: ['Барлық оқушылар: өмірлік есептің кестелік моделін құрып, құнды формуламен есептейді. Көпшілігі: жалпы шығынды, бір адамға шаққанды және пайызбен өсімді табады. Кейбірі: тұрақты шаманы жеке ұяшыққа шығарып, «не болады, егер…?» сұрағына жауап береді.',
    'Все ученики: строят табличную модель жизненной задачи и считают стоимость формулой. Большинство: находят общие расходы, сумму на одного и рост в процентах. Некоторые: выносят константу в отдельную ячейку и отвечают на вопрос «что будет, если…?».',
    'All students: build a table model of a real-life problem and work out a cost with a formula. Most: find the total, the cost per person and a percentage increase. Some: put the constant in its own cell and answer “what if…?”.'] as T,
  diff: ['L1: практиканың көмек қадамдары, деңгейлі есептің L1-і (санның пайызы). L2: бюджет кестесі, L2 (жеңілдік). L3: ★ бір оқушының шығыны, L3 (жол шығыны бір адамға).',
    'L1: подсказки практики, уровень L1 (процент от числа). L2: таблица бюджета, L2 (скидка). L3: ★ расходы на ученика, L3 (дорога на одного).',
    'L1: the hints of the practice, level L1 (a percent of a number). L2: the budget sheet, L2 (a discount). L3: the ★ cost per student, L3 (travel per person).'] as T,
  assess: ['Бюджет практикасы: 7 критерий, 11 ұпай. Деңгейлі есеп: 1 + 2 + 3 ұпай. ★ есеп: 2 ұпай. Тест: 2 сұрақ. Қайта жібергенде ең көбі 80%. Қалыптастырушы: ауызша сұрақ.',
    'Практика бюджета: 7 критериев, 11 баллов. Уровневая задача: 1 + 2 + 3 балла. ★ задача: 2 балла. Тест: 2 вопроса. При повторной отправке не больше 80%. Формативное: устный вопрос.',
    'Budget practice: 7 criteria, 11 points. Levelled problem: 1 + 2 + 3 points. ★ problem: 2 points. Test: 2 questions. A resend gets at most 80%. Formative: oral questions.'] as T,
  health: ['Экранға дейін 50–70 см. 20 минуттан кейін 1 минут көзге сергіту: алысқа қарау. Құрылғы үстел үстінде.',
    'До экрана 50–70 см. Через 20 минут — минута отдыха для глаз: посмотреть вдаль. Устройство на столе.',
    'Keep 50–70 cm from the screen. After 20 minutes, one minute of rest for the eyes: look into the distance. Devices stay on the desk.'] as T,
  t: [
    ['Сабақ жоспарын көрсетіп, екі сұрақты шығарады: «Саяхатқа шығу үшін нені есептеу керек?»', 'Показывает план урока и два вопроса: «Что нужно посчитать перед поездкой?»', 'Shows the lesson plan and two questions: “What must be worked out before a trip?”'],
    ['Екі оқулық бетін түсіндіреді. Симуляцияда санның пайызын және үлесті қадамдап көрсетеді.', 'Объясняет две страницы учебника. В симуляции по шагам показывает процент от числа и долю.', 'Explains the two textbook pages. Steps through a percent of a number and a share in the simulation.'],
    ['Көлік шығыны мысалын тақтада бірге шығарады.', 'Вместе решает на доске пример расхода на дорогу.', 'Solves the travel cost example on the board together.'],
    ['Жұмысты пульттен бақылайды, қиналған оқушыға «санның өзін емес, адресін жаз» дейді.', 'Следит за работой на пульте, затрудняющимся напоминает «пиши адрес, а не число».', 'Watches the remote and tells those who struggle to write the address, not the number.'],
    ['Тест нәтижесін талдап, рефлексия өткізеді.', 'Разбирает итоги теста, проводит рефлексию.', 'Goes through the test and runs the reflection.'],
  ] as T[],
  ev: [
    ['Тест (автоматты), дұрыс жауаптар үлесі.', 'Тест (автоматически), доля верных ответов.', 'Test (auto-checked), share of right answers.'],
    ['Ауызша сұрақ: «Жеңілдікті неге жеке ұяшыққа жазамыз?»', 'Устный вопрос: «Зачем скидку пишут в отдельную ячейку?»', 'Oral question: “Why does the discount go in its own cell?”'],
    ['Бірге орындау, сұрақ-жауап.', 'Совместное выполнение, вопрос-ответ.', 'Doing it together, questions and answers.'],
    ['Сервер тексереді: кесте критерийлері, деңгейлі есеп, ★ есеп.', 'Проверяет сервер: критерии таблицы, уровневая задача, ★ задача.', 'The server marks: the sheet criteria, the levelled problem and the ★ problem.'],
    ['Тест 2 ұпай, рефлексия.', 'Тест 2 балла, рефлексия.', 'Test 2 points, reflection.'],
  ] as T[],
};
