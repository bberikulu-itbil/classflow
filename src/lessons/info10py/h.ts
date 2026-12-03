// 3.10 Алгоритмдерді салыстыру: уақыт күрделілігі O(n³), O(n²), O(n) — ең үлкен ішкі массив қосындысы мысалында.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P10: LabLesson = {
  id: 'info10-py-10',
  title: ['3.10 Алгоритмдерді салыстыру', '3.10 Сравнение алгоритмов', '3.10 Comparing algorithms'],
  summary: ['Бір есепті әртүрлі жылдамдықпен шешетін алгоритмдер. Ең үлкен ішкі массив қосындысы: үш цикл O(n³), екі цикл O(n²), бір өту O(n). Қадамдарды санау және уақытты бағалау.',
    'Алгоритмы, решающие одну задачу с разной скоростью. Максимальная сумма подмассива: три цикла O(n³), два цикла O(n²), один проход O(n). Подсчёт шагов и оценка времени.',
    'Algorithms that solve one problem at different speeds. The maximum subarray sum: three loops O(n³), two loops O(n²), one pass O(n). Counting steps and estimating time.'],
  objectives: [
    ['Алгоритмнің уақыт күрделілігін кірістірілген циклдер бойынша анықтау', 'Определять временную сложность алгоритма по вложенным циклам', 'Find an algorithm’s time complexity from its nested loops'],
    ['Ең үлкен ішкі массив қосындысын O(n) алгоритмімен табу', 'Находить максимальную сумму подмассива алгоритмом O(n)', 'Find the maximum subarray sum with an O(n) algorithm'],
    ['Берілген n үшін алгоритмнің уақытын бағалап, жарамдысын таңдау', 'Оценивать время алгоритма для данного n и выбирать подходящий', 'Estimate an algorithm’s time for a given n and choose one that fits'],
  ],
  terms: [
    ['time complexity', 'Уақыт күрделілігі — қадам санының n-ге қалай тәуелді өсетіні', 'Временная сложность — как число шагов растёт с n', 'How the number of steps grows with n'],
    ['O(n), O(n²), O(n³)', 'Бір, екі, үш кірістірілген цикл: n есе, n² есе, n³ есе қадам', 'Один, два, три вложенных цикла: n, n², n³ шагов', 'One, two, three nested loops: n, n², n³ steps'],
    ['subarray', 'Ішкі массив — қатар тұрған элементтер тізбегі', 'Подмассив — последовательность соседних элементов', 'A run of neighbouring items'],
    ['efficient', 'Тиімді — үлкен n-де де тез жұмыс істейтін', 'Эффективный — быстрый и при большом n', 'Still fast when n is large'],
  ],
  plan: plan10('3.10', ['Екі қабат циклмен, тізіммен, max функциясымен жұмыс істейді; bubble және merge sort-тың салыстыру санын біледі (3.9).', 'Работают с вложенными циклами, списками и max; знают число сравнений bubble и merge sort (3.9).', 'They work with nested loops, lists and max, and know how many comparisons bubble and merge sort make (3.9).'], {
    aim: ['Барлық оқушылар: ең үлкен ішкі массив қосындысын табатын бағдарлама жазады. Көпшілігі: үш алгоритмнің қадам санын формуламен есептеп, күрделілігін атайды. Кейбірі: 300 000 санға 6 секундқа сыятын O(n) шешімін жазады (★).',
      'Все ученики: пишут программу, находящую максимальную сумму подмассива. Большинство: считают число шагов трёх алгоритмов по формуле и называют сложность. Некоторые: пишут решение O(n), укладывающееся в 6 секунд для 300 000 чисел (★).',
      'All students write a program that finds the maximum subarray sum. Most count the steps of the three algorithms with a formula and name their complexity. Some write an O(n) solution that fits 300 000 numbers into 6 seconds (★).'],
    diff: ['L1: ең үлкен ішкі массив қосындысы (кез келген дұрыс алгоритм). L2: үш алгоритмнің қадам саны (n = 10⁶ — тек формуламен). L3 (★): 300 000 сан, тек O(n) үлгереді. Симуляцияда n-ді өзгертіп, уақытты көруге болады.',
      'L1: максимальная сумма подмассива (любой верный алгоритм). L2: число шагов трёх алгоритмов (n = 10⁶ — только формулой). L3 (★): 300 000 чисел, успевает только O(n). В симуляции можно менять n и видеть время.',
      'L1: the maximum subarray sum (any correct algorithm). L2: the step counts of the three algorithms (n = 10⁶ only by formula). L3 (★): 300 000 numbers; only O(n) is fast enough. The simulation lets you change n and see the time.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «жылдам алгоритм жазу неге маңызды?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «почему важно писать быстрые алгоритмы?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “why does it matter to write fast algorithms?” (the textbook Literacy question).'],
    d: [['Сұрыптаудағы салыстыру саны туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о числе сравнений при сортировке', 'Answers two questions on comparisons in sorting'],
      ['Беттерді оқиды; симуляцияда n-ді 10-нан 10⁷-ге дейін өзгертіп, қай алгоритм «қызарғанын» жазады', 'Читает страницы; в симуляции меняет n от 10 до 10⁷ и записывает, какой алгоритм «покраснел»', 'Reads the pages; changes n from 10 to 10⁷ in the simulation and notes which algorithm turns red'],
      ['Уақыт өлшейтін мысалды іске қосады, мұғаліммен 3-алгоритмді қадамдап өтеді', 'Запускает пример с замером времени, с учителем проходит алгоритм 3 по шагам', 'Runs the timing example; steps through algorithm 3 with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; «бір цикл қоссақ, неше есе баяулайды?» деп сұрайды', 'Объясняет страницы; спрашивает: «добавим цикл — во сколько раз медленнее?»', 'Explains the pages; asks “add one loop: how many times slower?”'],
      ['Мысалды n = 500, 1000, 2000 үшін іске қосып, уақыттың өсуін тақтаға жазады', 'Запускает пример для n = 500, 1000, 2000 и пишет рост времени на доске', 'Runs the example for n = 500, 1000, 2000 and writes how the time grows'],
      ['Пульттен бақылайды; L3-те «Уақыт бітті» алған оқушыға s мен best идеясын еске салады', 'Следит на пульте; ученику с «Время вышло» в L3 напоминает идею s и best', 'Watches the remote; reminds a student who timed out in L3 of the s and best idea'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.10 Алгоритмдерді салыстыру', '3.10 Сравнение алгоритмов', '3.10 Comparing algorithms'], 'py-three-loops'),
    tag(quiz(['Қайталау: bubble sort', 'Повторение: bubble sort', 'Review: bubble sort'], ['Көпіршікті сұрыптау 100 санға неше салыстыру жасайды?', 'Сколько сравнений делает пузырёк для 100 чисел?', 'How many comparisons does bubble sort make for 100 numbers?'],
      [same('100'), same('664'), same('4950'), same('10000')], 2,
      ['n(n − 1)/2 = 100 · 99 / 2 = 4950. 664 — merge sort-қа жуық.', 'n(n − 1)/2 = 100 · 99 / 2 = 4950. 664 — примерно у слияния.', 'n(n − 1)/2 = 100 · 99 / 2 = 4950. 664 is about what merge sort makes.']), 'warmup',
      ['5 минут. Айтыңыз: «Бір есепті шешудің бірнеше жолы бар. Бүгін оларды жылдамдығы бойынша салыстыруды үйренеміз.»', '5 минут. Скажите: «Одну задачу можно решить несколькими способами. Сегодня учимся сравнивать их по скорости.»', '5 minutes. Say: “One problem can be solved in several ways. Today we learn to compare them by speed.”']),
    tag(quiz(['Ойлан: екі цикл', 'Подумай: два цикла', 'Think: two loops'], ['for a in range(n):\n    for b in range(n):\n        count += 1\nn = 1000 болса, count неге тең?', 'for a in range(n):\n    for b in range(n):\n        count += 1\nЧему равен count при n = 1000?', 'for a in range(n):\n    for b in range(n):\n        count += 1\nWhat is count when n = 1000?'],
      [same('1 000'), same('2 000'), same('1 000 000'), same('1 000 000 000')], 2,
      ['Сыртқы циклдің әр қадамында ішкі цикл 1000 рет орындалады: 1000 · 1000.', 'На каждом шаге внешнего цикла внутренний выполняется 1000 раз: 1000 · 1000.', 'For each step of the outer loop the inner one runs 1000 times: 1000 · 1000.']), 'warmup'),

    tag(page('explain', ['Есеп және 1-алгоритм', 'Задача и алгоритм 1', 'The problem and algorithm 1'], [
      ['Қатар тұрған сандардың ең үлкен қосындысын тап', 'Найди наибольшую сумму подряд идущих чисел', 'Find the largest sum of numbers in a row'],
      ['Бос ішкі массивке рұқсат: жауап ≥ 0', 'Пустой подмассив разрешён: ответ ≥ 0', 'An empty subarray is allowed, so the answer is ≥ 0'],
      ['1-алгоритм: барлық басы a мен соңы b-ны тексеру', 'Алгоритм 1: перебрать все начала a и концы b', 'Algorithm 1: try every start a and end b'],
      ['Үш кірістірілген цикл — O(n³)', 'Три вложенных цикла — O(n³)', 'Three nested loops: O(n³)'],
    ], {
      code: "arr = [-1, 2, 4, -3, 5, 2, -5, 2]\nn = len(arr)\nbest = 0\nfor a in range(n):\n    for b in range(a, n):\n        s = 0\n        for k in range(a, b + 1):\n            s += arr[k]\n        best = max(best, s)\nprint(best)   # 10",
      read: [`# Неге?

Бір есепті шешетін бірнеше алгоритм болуы мүмкін, ал олардың жылдамдығы мүлде әртүрлі. Оқулықтағы классикалық мысал — **ең үлкен ішкі массив қосындысы**.

# Қалай?

n саннан тұратын массивте **қатар тұрған** сандардың (ішкі массивтің) ең үлкен қосындысын табу керек. Сандар теріс те болуы мүмкін. Мысалы, [-1, 2, 4, -3, 5, 2, -5, 2] массивінде ең жақсысы — 2, 4, −3, 5, 2: қосындысы **10** (1-сурет). **Бос** ішкі массивке де рұқсат етілген, сондықтан жауап ешқашан 0-ден кем емес.

**1-алгоритм** — ең тікелей жол: ішкі массивтің әр басы \`a\` мен әр соңы \`b\` үшін қосындыны \`k\` циклімен қайта санап, ең үлкенін \`best\`-те сақтаймыз.

# Мысал

n = 8 болғанда a мен b жұптары 36, ал ішкі цикл барлығы 120 рет орындалады. n = 1000 болса, шамамен 167 миллион рет. **Үш** кірістірілген цикл болғандықтан, қадамдар n³-қа пропорционал өседі: алгоритмнің **уақыт күрделілігі O(n³)**.

# Жиі қате

Оқулықтағы кодта \`range(a, b)\` жазылған: ол соңғы элементті ешқашан қоспайды және жұмыс уақыты бірдей болса да, бір санды «көрмейді». Мұнда b-ны да қамтитын \`range(a, b + 1)\` қолданамыз.`,
        `# Зачем?

Для одной задачи может быть несколько алгоритмов, а их скорость совсем разная. Классический пример из учебника — **максимальная сумма подмассива**.

# Как?

В массиве из n чисел нужно найти наибольшую сумму **подряд идущих** чисел (подмассива). Числа могут быть отрицательными. Например, в [-1, 2, 4, -3, 5, 2, -5, 2] лучший — 2, 4, −3, 5, 2: сумма **10** (рисунок 1). **Пустой** подмассив тоже разрешён, поэтому ответ никогда не меньше 0.

**Алгоритм 1** — самый прямой путь: для каждого начала \`a\` и конца \`b\` подмассива заново считаем сумму циклом по \`k\` и храним наибольшую в \`best\`.

# Пример

При n = 8 пар a и b — 36, а внутренний цикл выполняется всего 120 раз. При n = 1000 — около 167 миллионов раз. Так как циклов **три** и они вложены, число шагов растёт пропорционально n³: **временная сложность** алгоритма — **O(n³)**.

# Частая ошибка

В коде учебника написано \`range(a, b)\`: он никогда не берёт последний элемент и при том же времени работы «не видит» одно число. Здесь используем \`range(a, b + 1)\`, включающий и b.`,
        `# Why?

One problem can have several algorithms, and their speed can be completely different. The classic example from the textbook is the **maximum subarray sum**.

# How?

In an array of n numbers, find the largest sum of numbers **in a row** (a subarray). The numbers can be negative. For example, in [-1, 2, 4, -3, 5, 2, -5, 2] the best one is 2, 4, −3, 5, 2 with the sum **10** (figure 1). An **empty** subarray is allowed too, so the answer is never below 0.

**Algorithm 1** is the most direct way: for every start \`a\` and every end \`b\` of a subarray, count the sum again with a loop over \`k\` and keep the largest in \`best\`.

# Example

With n = 8 there are 36 pairs of a and b, and the inner loop runs 120 times in all. With n = 1000 it runs about 167 million times. Because there are **three** nested loops, the number of steps grows like n³: the algorithm's **time complexity is O(n³)**.

# Common mistake

The textbook code says \`range(a, b)\`: it never adds the last item and, while running just as long, “misses” one number. Here we use \`range(a, b + 1)\`, which includes b.`],
      figs: [{ art: 'py-subarray', cap: ['Ең үлкен ішкі массив: қосындысы 10', 'Наибольший подмассив: сумма 10', 'The best subarray: sum 10'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «Барлық сан оң болса, жауап қандай?» (Жауабы: бүкіл массивтің қосындысы.)', '10 минут: три страницы и симуляция. Спросите: «Каким будет ответ, если все числа положительные?» (Ответ: сумма всего массива.)', '10 minutes: three pages and the simulation. Ask: “What is the answer if every number is positive?” (Answer: the sum of the whole array.)'],
    }), 'explain'),
    tag(page('explain', ['2- және 3-алгоритм', 'Алгоритмы 2 и 3', 'Algorithms 2 and 3'], [
      ['2-алгоритм: b жылжығанда s-ке тек arr[b] қос — O(n²)', 'Алгоритм 2: при сдвиге b добавляй к s только arr[b] — O(n²)', 'Algorithm 2: when b moves, add only arr[b] to s — O(n²)'],
      ['3-алгоритм: s — осы жерде аяқталатын ең жақсы қосынды', 'Алгоритм 3: s — лучшая сумма, заканчивающаяся здесь', 'Algorithm 3: s is the best sum ending here'],
      ['s = max(x, s + x): жалғастыр не қайта баста', 's = max(x, s + x): продолжи или начни заново', 's = max(x, s + x): continue or start again'],
      ['Бір өту — O(n), мұнан жылдам болмайды', 'Один проход — O(n), быстрее не бывает', 'One pass, O(n): nothing can be faster'],
    ], {
      code: "# Algorithm 2: O(n^2)\nbest = 0\nfor a in range(n):\n    s = 0\n    for b in range(a, n):\n        s += arr[b]\n        best = max(best, s)\n\n# Algorithm 3: O(n)\ns = best = 0\nfor x in arr:\n    s = max(x, s + x)\n    best = max(best, s)",
      read: [`# Неге?

1-алгоритм бір қосындыны қайта-қайта санайды: a = 1 болғанда [2], [2, 4], [2, 4, −3]… әрқайсысын нөлден қосады. Бұл артық жұмыс.

# Қалай?

**2-алгоритм.** Басы a бекітулі тұрғанда b бір қадам оңға жылжыса, жаңа қосынды = ескі қосынды + \`arr[b]\`. Сондықтан \`k\` циклі керек емес: екі цикл қалады, күрделілік **O(n²)** (1-сурет).

**3-алгоритм** (Кадане алгоритмі). Массивті бір рет аралаймыз. \`s\` — **дәл осы элементте аяқталатын** ішкі массивтің ең үлкен қосындысы. Жаңа x келгенде екі жол бар: бұрынғы ішкі массивті **жалғастыру** (s + x) немесе осы x-тен **қайта бастау** (x). Ең жақсысын аламыз: \`s = max(x, s + x)\`. Ал \`best\` — осы уақытқа дейін көрген ең үлкен s (2-сурет).

# Мысал

[-1, 2, 4, -3, 5, 2, -5, 2]: s мәндері −1, 2, 6, 3, 8, 10, 5, 7; best = **10**. Тек бір цикл — күрделілік **O(n)**. Бұдан жылдам алгоритм болмайды: кез келген алгоритм әр санды кемінде бір рет оқуы керек.

# Жиі қате

\`best\`-ті \`arr[0]\`-ден бастау. Біздің есепте бос ішкі массивке рұқсат бар, сондықтан \`best = 0\`. Барлық сан теріс болса, жауап — 0.`,
        `# Зачем?

Алгоритм 1 пересчитывает одну и ту же сумму снова и снова: при a = 1 он складывает [2], [2, 4], [2, 4, −3]… каждый раз с нуля. Это лишняя работа.

# Как?

**Алгоритм 2.** Пока начало a закреплено, сдвиг b на шаг вправо даёт новую сумму = старая сумма + \`arr[b]\`. Поэтому цикл по \`k\` не нужен: остаются два цикла, сложность **O(n²)** (рисунок 1).

**Алгоритм 3** (алгоритм Кадане). Проходим массив один раз. \`s\` — наибольшая сумма подмассива, **заканчивающегося именно на этом элементе**. Когда приходит новое x, есть два пути: **продолжить** прежний подмассив (s + x) или **начать заново** с x (x). Берём лучший: \`s = max(x, s + x)\`. А \`best\` — наибольшее s, увиденное до сих пор (рисунок 2).

# Пример

[-1, 2, 4, -3, 5, 2, -5, 2]: значения s — −1, 2, 6, 3, 8, 10, 5, 7; best = **10**. Всего один цикл — сложность **O(n)**. Быстрее алгоритма не бывает: любой алгоритм должен хотя бы раз прочитать каждое число.

# Частая ошибка

Начинать \`best\` с \`arr[0]\`. В нашей задаче пустой подмассив разрешён, поэтому \`best = 0\`. Если все числа отрицательные, ответ — 0.`,
        `# Why?

Algorithm 1 counts the same sum again and again: for a = 1 it adds [2], [2, 4], [2, 4, −3]… each time from zero. That is wasted work.

# How?

**Algorithm 2.** While the start a stays fixed, moving b one step right gives the new sum = old sum + \`arr[b]\`. So the loop over \`k\` is not needed: two loops remain, and the complexity is **O(n²)** (figure 1).

**Algorithm 3** (Kadane's algorithm). We go through the array once. \`s\` is the largest sum of a subarray **that ends exactly at this item**. When a new x comes there are two ways: **continue** the old subarray (s + x) or **start again** from x (x). We take the better one: \`s = max(x, s + x)\`. And \`best\` is the largest s seen so far (figure 2).

# Example

[-1, 2, 4, -3, 5, 2, -5, 2]: the values of s are −1, 2, 6, 3, 8, 10, 5, 7; best = **10**. There is just one loop, so the complexity is **O(n)**. No algorithm can be faster: any algorithm has to read every number at least once.

# Common mistake

Starting \`best\` from \`arr[0]\`. In our problem the empty subarray is allowed, so \`best = 0\`. If every number is negative, the answer is 0.`],
      figs: [{ art: 'py-three-loops', cap: ['Бір цикл аз — n есе аз қадам', 'На один цикл меньше — в n раз меньше шагов', 'One loop fewer, n times fewer steps'] },
        { art: 'py-kadane', cap: ['3-алгоритм қадамдап', 'Алгоритм 3 по шагам', 'Algorithm 3 step by step'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: n өскенде', 'Симуляция: когда n растёт', 'Simulation: as n grows'], [
      ['n-ді 10-нан 10⁷-ге дейін жылжыт. O(n³) қай n-де «қызарады»?', 'Двигай n от 10 до 10⁷. При каком n O(n³) «краснеет»?', 'Move n from 10 to 10⁷. At which n does O(n³) turn red?'],
      ['n-ді 10 есе өсір: O(n²)-тің уақыты неше есе өсті?', 'Увеличь n в 10 раз: во сколько раз выросло время O(n²)?', 'Make n 10 times bigger: how many times did the O(n²) time grow?'],
      ['Төменде 3-алгоритмді өз массивіңмен қадамдап өт.', 'Внизу пройди алгоритм 3 по шагам на своём массиве.', 'Below, step through algorithm 3 on your own array.'],
    ], { kind: 'pybigo', arr: '-1, 2, 4, -3, 5, 2, -5, 2' }, { notes: ['Уақыт — бағалау: Python секундына шамамен 10 млн қарапайым қадам жасайды деп алынған. Оқулықтағы кесте C++ үшін, сондықтан сандар өзгеше, бірақ өсу заңдылығы бірдей.', 'Время — оценка: считаем, что Python делает около 10 млн простых шагов в секунду. Таблица учебника для C++, поэтому числа другие, но закон роста тот же.', 'The time is an estimate assuming Python does about 10 million simple steps a second. The textbook table is for C++, so the numbers differ, but the growth is the same.'] }), 'explain'),
    tag(page('explain', ['Тиімділікті салыстыру', 'Сравнение эффективности', 'Comparing efficiency'], [
      ['Кіші n-де бәрі жылдам', 'При малом n быстры все', 'For small n all are fast'],
      ['n 10 есе өссе: O(n) — 10 есе, O(n²) — 100 есе, O(n³) — 1000 есе', 'n в 10 раз больше: O(n) — в 10, O(n²) — в 100, O(n³) — в 1000 раз', 'n ten times bigger: O(n) 10×, O(n²) 100×, O(n³) 1000×'],
      ['Шекті n-ге қарап алгоритм таңда', 'Выбирай алгоритм по предельному n', 'Choose the algorithm from the largest n'],
      ['Python ≈ 10⁷ қадам/с — тест 6 секунд күтеді', 'Python ≈ 10⁷ шагов/с — тест ждёт 6 секунд', 'Python ≈ 10⁷ steps/s; a test waits 6 seconds'],
    ], {
      code: "import time\narr = [(i * 37) % 101 - 49 for i in range(2000)]\nt = time.perf_counter()\n# ... algorithm 2 or 3 here ...\nprint(round(time.perf_counter() - t, 3), 's')",
      read: [`# Неге?

Алгоритмнің қаншалықты тиімді екенін практикада көру қызық. Оқулықтағы кесте C++ үшін өлшенген: 1-алгоритм n = 10⁴-те 10 секундтан асады, 2-алгоритм n = 10⁵-те 5,3 секунд жұмыс істейді, ал 3-алгоритм n = 10⁷-де де лезде бітеді.

# Қалай?

Уақытты **қадам санынан** бағалауға болады (1-сурет). Python секундына шамамен **10 миллион** қарапайым қадам жасайды (C++ одан ондаған есе жылдам). Қадам санын осыған бөлсек, уақыт шығады:

- O(n³), n = 1000: ≈ 1,7 · 10⁸ қадам → **17 секунд**;
- O(n²), n = 100 000: 10¹⁰ қадам → **17 минут**;
- O(n), n = 100 000: 10⁵ қадам → **0,01 секунд**.

Маңызды заңдылық: n **10 есе** өссе, O(n) алгоритмнің уақыты 10 есе, O(n²) — **100 есе**, O(n³) — **1000 есе** өседі.

# Мысал

Олимпиада есебінде «n ≤ 200 000» деп жазылса: n² = 4 · 10¹⁰ — үлгермейді; n · log n ≈ 3,5 · 10⁶ және n — үлгереді. Яғни шартқа қарап, алгоритмді код жазбай тұрып таңдауға болады.

# Жиі қате

Тек кіші мысалда тексеріп, «жұмыс істейді» деп шешу. ClassFlow-тағы тесттер бір тестке **6 секунд** береді: L3 тапсырмасында O(n²) шешімі дұрыс жауап берсе де, «Уақыт бітті» алады.`,
        `# Зачем?

Интересно увидеть на практике, насколько алгоритм эффективен. Таблица учебника измерена на C++: алгоритм 1 при n = 10⁴ работает больше 10 секунд, алгоритм 2 при n = 10⁵ — 5,3 секунды, а алгоритм 3 даже при n = 10⁷ заканчивает мгновенно.

# Как?

Время можно оценить по **числу шагов** (рисунок 1). Python делает примерно **10 миллионов** простых шагов в секунду (C++ в десятки раз быстрее). Делим число шагов на это — получаем время:

- O(n³), n = 1000: ≈ 1,7 · 10⁸ шагов → **17 секунд**;
- O(n²), n = 100 000: 10¹⁰ шагов → **17 минут**;
- O(n), n = 100 000: 10⁵ шагов → **0,01 секунды**.

Важная закономерность: если n вырастет в **10 раз**, время O(n) вырастет в 10 раз, O(n²) — в **100 раз**, O(n³) — в **1000 раз**.

# Пример

Если в олимпиадной задаче написано «n ≤ 200 000»: n² = 4 · 10¹⁰ — не успеет; n · log n ≈ 3,5 · 10⁶ и n — успеют. То есть алгоритм можно выбрать по условию ещё до написания кода.

# Частая ошибка

Проверить только на маленьком примере и решить, что «работает». Тесты ClassFlow дают **6 секунд** на тест: в задаче L3 решение O(n²) получит «Время вышло», даже если отвечает правильно.`,
        `# Why?

It is interesting to see how efficient an algorithm is in practice. The textbook table was measured in C++: algorithm 1 takes over 10 seconds at n = 10⁴, algorithm 2 takes 5.3 seconds at n = 10⁵, and algorithm 3 finishes instantly even at n = 10⁷.

# How?

Time can be estimated from the **number of steps** (figure 1). Python does roughly **10 million** simple steps a second (C++ is tens of times faster). Divide the step count by that and you get the time:

- O(n³), n = 1000: ≈ 1.7 · 10⁸ steps → **17 seconds**;
- O(n²), n = 100 000: 10¹⁰ steps → **17 minutes**;
- O(n), n = 100 000: 10⁵ steps → **0.01 seconds**.

The key rule: when n grows **10 times**, the time of an O(n) algorithm grows 10 times, O(n²) **100 times**, and O(n³) **1000 times**.

# Example

If an olympiad task says “n ≤ 200 000”: n² = 4 · 10¹⁰ will not make it; n · log n ≈ 3.5 · 10⁶ and n will. So you can choose the algorithm from the statement before writing any code.

# Common mistake

Testing only on a small example and deciding “it works”. ClassFlow tests give **6 seconds** per test: in task L3 an O(n²) solution times out even though its answers are right.`],
      figs: [{ art: 'py-growth', cap: ['Python-дағы шамалы уақыт', 'Примерное время в Python', 'Rough time in Python'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: уақытты өлше', 'Запусти сам: замерь время', 'Run it yourself: measure the time'], [
      ['n = 500, 1000, 2000 жазып, 2-алгоритмнің уақытын салыстыр.', 'Введи n = 500, 1000, 2000 и сравни время алгоритма 2.', 'Enter n = 500, 1000, 2000 and compare the time of algorithm 2.'],
      ['n екі есе өскенде уақыт шамамен неше есе өсті?', 'Во сколько раз выросло время, когда n выросло вдвое?', 'How many times did the time grow when n doubled?'],
      ['3-алгоритмнің уақыты неге әрдайым дерлік 0?', 'Почему время алгоритма 3 почти всегда 0?', 'Why is algorithm 3 almost always 0?'],
    ], "import time\nn = int(input())\narr = [(i * 37) % 101 - 49 for i in range(n)]\n\nt = time.perf_counter()\nbest = 0\nfor a in range(n):\n    s = 0\n    for b in range(a, n):\n        s += arr[b]\n        best = max(best, s)\nprint('algorithm 2:', best, round(time.perf_counter() - t, 3), 's')\n\nt = time.perf_counter()\ns = best = 0\nfor x in arr:\n    s = max(x, s + x)\n    best = max(best, s)\nprint('algorithm 3:', best, round(time.perf_counter() - t, 3), 's')", '1000',
      ['8 минут (мысал). n = 4000-нан асырмаңыз: 2-алгоритм 6 секундтан асып кетуі мүмкін. n екі есе өссе, 2-алгоритмнің уақыты шамамен 4 есе өседі.', '8 минут (пример). Не берите n больше 4000: алгоритм 2 может превысить 6 секунд. При удвоении n время алгоритма 2 растёт примерно вчетверо.', '8 minutes (example). Keep n at most 4000: algorithm 2 may go past 6 seconds. Doubling n makes algorithm 2 about four times slower.']), 'example'),
    tag(walk(['Шешілген мысал: 3-алгоритм', 'Разобранный пример: алгоритм 3', 'Worked example: algorithm 3'],
      ['[-2, 1, -3, 4, -1, 2, 1, -5, 4] массивінде ең үлкен ішкі массив қосындысын бір өтумен тап.', 'Найди за один проход максимальную сумму подмассива в [-2, 1, -3, 4, -1, 2, 1, -5, 4].', 'Find the maximum subarray sum of [-2, 1, -3, 4, -1, 2, 1, -5, 4] in one pass.'], [
      ['Бастапқыда s = 0, best = 0.', 'Вначале s = 0, best = 0.', 'At the start s = 0, best = 0.'],
      ['-2: s = max(-2, -2) = -2; 1: s = max(1, -1) = 1 — қайта бастадық; -3: s = -2.', '-2: s = max(-2, -2) = -2; 1: s = max(1, -1) = 1 — начали заново; -3: s = -2.', '-2: s = max(-2, -2) = -2; 1: s = max(1, -1) = 1, a fresh start; -3: s = -2.'],
      ['4: s = 4 (қайта бастау); -1: 3; 2: 5; 1: 6 → best = 6; -5: 1; 4: 5.', '4: s = 4 (заново); -1: 3; 2: 5; 1: 6 → best = 6; -5: 1; 4: 5.', '4: s = 4 (fresh start); -1: 3; 2: 5; 1: 6 → best = 6; -5: 1; 4: 5.'],
      ['Тексеру: 4 − 1 + 2 + 1 = 6. Жауап: 6.', 'Проверка: 4 − 1 + 2 + 1 = 6. Ответ: 6.', 'Check: 4 − 1 + 2 + 1 = 6. The answer is 6.'],
    ], same("arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\ns = best = 0\nfor x in arr:\n    s = max(x, s + x)\n    best = max(best, s)\nprint(best)   # 6")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Жауабын жаз.', 'Напиши ответ.', 'Type the answer.'], [
      { title: ['Екі цикл', 'Два цикла', 'Two loops'], prompt: ['for a in range(n):\n    for b in range(n):\n        s += 1\nn = 100 болса, s += 1 неше рет орындалады?', 'for a in range(n):\n    for b in range(n):\n        s += 1\nСколько раз выполнится s += 1 при n = 100?', 'for a in range(n):\n    for b in range(n):\n        s += 1\nHow many times does s += 1 run when n = 100?'], accept: ['10000', '10 000'],
        why: ['100 · 100 = 10 000.', '100 · 100 = 10 000.', '100 · 100 = 10 000.'] },
      { title: ['Өсу', 'Рост', 'Growth'], prompt: ['O(n²) алгоритм n = 1000-да 1 секунд жұмыс істейді. n = 10 000 болса, шамамен неше секунд?', 'Алгоритм O(n²) работает 1 секунду при n = 1000. Сколько примерно секунд при n = 10 000?', 'An O(n²) algorithm takes 1 second for n = 1000. About how many seconds for n = 10 000?'], accept: ['100'],
        why: ['n 10 есе өсті → уақыт 10² = 100 есе.', 'n выросло в 10 раз → время в 10² = 100 раз.', 'n grew 10 times → time grows 10² = 100 times.'] },
      { title: ['★ Ішкі массив', '★ Подмассив', '★ Subarray'], prompt: ['[3, -4, 5, -1, 6, -10, 2] массивіндегі ең үлкен ішкі массив қосындысы?', 'Максимальная сумма подмассива в [3, -4, 5, -1, 6, -10, 2]?', 'The maximum subarray sum of [3, -4, 5, -1, 6, -10, 2]?'], accept: ['10'],
        why: ['5 − 1 + 6 = 10. 3-тен бастасақ, 3 − 4 = −1 — қайта бастаған тиімді.', '5 − 1 + 6 = 10. Если начать с 3, то 3 − 4 = −1 — выгоднее начать заново.', '5 − 1 + 6 = 10. Starting from 3 gives 3 − 4 = −1, so starting again is better.'] },
    ], { notes: ['Жауаптар: 10 000, 100, 10.', 'Ответы: 10 000, 100, 10.', 'Answers: 10 000, 100, 10.'] }), 'practice'),
    tag(pyTask(['L1. Ең үлкен ішкі массив', 'L1. Наибольший подмассив', 'L1. The best subarray'], ['Бірінші жолда n, екіншісінде n бүтін сан. Қатар тұрған сандардың ең үлкен қосындысын шығар (бос ішкі массивке рұқсат, жауап ≥ 0).\nМысал: 8 / -1 2 4 -3 5 2 -5 2 → 10', 'В первой строке n, во второй n целых чисел. Выведи наибольшую сумму подряд идущих чисел (пустой подмассив разрешён, ответ ≥ 0).\nПример: 8 / -1 2 4 -3 5 2 -5 2 → 10', 'The first line is n, the second n whole numbers. Print the largest sum of numbers in a row (an empty subarray is allowed, so the answer is ≥ 0).\nExample: 8 / -1 2 4 -3 5 2 -5 2 → 10'], {
      starter: 'n = int(input())\narr = list(map(int, input().split()))\n', points: 2,
      tests: [{ input: '8\n-1 2 4 -3 5 2 -5 2', out: '10' }, { input: '3\n-1 -2 -3', out: '0' }, { input: '5\n1 2 3 4 5', out: '15', hidden: true }, { input: '6\n2 -10 3 -1 4 -20', out: '6', hidden: true }, { input: '1\n7', out: '7', hidden: true }],
      ref: 'n = int(input())\narr = list(map(int, input().split()))\ns = best = 0\nfor x in arr:\n    s = max(x, s + x)\n    best = max(best, s)\nprint(best)',
      hints: [['Кез келген дұрыс алгоритм жарайды: тіпті 1-алгоритм де.', 'Подойдёт любой верный алгоритм, даже алгоритм 1.', 'Any correct algorithm will do, even algorithm 1.'], ['best = 0-ден бастасаң, теріс сандарда жауап 0 болады.', 'Если начать best = 0, на отрицательных числах ответ будет 0.', 'Starting from best = 0 makes the answer 0 for negative numbers.']],
    }), 'practice'),
    tag(pyTask(['L2. Қадамдарды сана', 'L2. Посчитай шаги', 'L2. Count the steps'], ['n берілген. Оқулықтағы үш алгоритмнің ең ішкі жолы неше рет орындалатынын үш жолға шығар:\n1-алгоритм (for a, for b, for k in range(a, b)) — (n + 1) · n · (n − 1) / 6;\n2-алгоритм — n · n;\n3-алгоритм — n.\nn 10⁶-ға дейін: цикл емес, формула қолдан.\nМысал: 8 → 84 / 64 / 8', 'Дано n. Выведи в три строки, сколько раз выполняется самая внутренняя строка трёх алгоритмов из учебника:\nалгоритм 1 (for a, for b, for k in range(a, b)) — (n + 1) · n · (n − 1) / 6;\nалгоритм 2 — n · n;\nалгоритм 3 — n.\nn до 10⁶: используй формулу, а не цикл.\nПример: 8 → 84 / 64 / 8', 'Given n, print on three lines how many times the innermost line of the three textbook algorithms runs:\nalgorithm 1 (for a, for b, for k in range(a, b)) — (n + 1) · n · (n − 1) / 6;\nalgorithm 2 — n · n;\nalgorithm 3 — n.\nn goes up to 10⁶: use the formula, not a loop.\nExample: 8 → 84 / 64 / 8'], {
      starter: 'n = int(input())\n', points: 3,
      tests: [{ input: '8', out: '84\n64\n8' }, { input: '1', out: '0\n1\n1' }, { input: '1000', out: '166666500\n1000000\n1000', hidden: true }, { input: '1000000', out: '166666666666500000\n1000000000000\n1000000', hidden: true }],
      ref: 'n = int(input())\nprint((n + 1) * n * (n - 1) // 6)\nprint(n * n)\nprint(n)',
      hints: [['/ бөлу float береді: 84.0. Бүтін бөлу // керек.', 'Деление / даёт float: 84.0. Нужно целочисленное //.', 'The / division gives a float: 84.0. Use whole-number division //.'], ['Үлкен n-де float дәлдігін жоғалтады — // дәл.', 'При большом n float теряет точность — // точен.', 'For a big n a float loses precision; // stays exact.']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Көп сан', 'L3 ★. Много чисел', 'L3 ★. Many numbers'], ['n берілген (n ≤ 300 000). Массив формуламен жасалады: arr[i] = (i * 37) % 101 - 49, i = 0, 1, …, n − 1. Ең үлкен ішкі массив қосындысын шығар. Әр тестке 6 секунд: тек O(n) үлгереді.\nМысал: 10 → 59', 'Дано n (n ≤ 300 000). Массив задан формулой: arr[i] = (i * 37) % 101 - 49, i = 0, 1, …, n − 1. Выведи максимальную сумму подмассива. На тест 6 секунд: успеет только O(n).\nПример: 10 → 59', 'Given n (n ≤ 300 000), the array is made by a formula: arr[i] = (i * 37) % 101 - 49 for i = 0, 1, …, n − 1. Print the maximum subarray sum. Each test gets 6 seconds: only O(n) is fast enough.\nExample: 10 → 59'], {
      starter: 'n = int(input())\narr = [(i * 37) % 101 - 49 for i in range(n)]\n', points: 4,
      tests: [{ input: '10', out: '59' }, { input: '1000', out: '1092' }, { input: '200000', out: '200069', hidden: true }, { input: '300000', out: '300059', hidden: true }],
      ref: 'n = int(input())\narr = [(i * 37) % 101 - 49 for i in range(n)]\ns = best = 0\nfor x in arr:\n    s = max(x, s + x)\n    best = max(best, s)\nprint(best)',
      hints: [['Екі цикл 300 000 санға 4,5 · 10¹⁰ қадам жасайды — үлгермейді.', 'Два цикла для 300 000 чисел — 4,5 · 10¹⁰ шагов — не успеют.', 'Two loops make 4.5 · 10¹⁰ steps for 300 000 numbers — too slow.'], ['3-алгоритм: s = max(x, s + x); best = max(best, s).', 'Алгоритм 3: s = max(x, s + x); best = max(best, s).', 'Algorithm 3: s = max(x, s + x); best = max(best, s).']],
    }), 'practice'),

    tag(quiz(['Тест: күрделілік', 'Тест: сложность', 'Test: complexity'], ['Бір-бірінің ішіндегі үш цикл, әрқайсысы n рет. Күрделілігі?', 'Три вложенных цикла, каждый по n раз. Сложность?', 'Three nested loops, each n times. The complexity?'],
      [same('O(n)'), same('O(3n)'), same('O(n²)'), same('O(n³)')], 3,
      ['n · n · n = n³. O(3n) — үш цикл бірінен соң бірі тұрғанда ғана (бұл да O(n)).', 'n · n · n = n³. O(3n) — только если три цикла идут друг за другом (это тоже O(n)).', 'n · n · n = n³. O(3n) would be three loops one after another (which is still O(n)).']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: таңдау', 'Тест: выбор', 'Test: choosing'], ['n ≤ 1 000 000, уақыт 1 секунд. Python-да қай алгоритм үлгереді?', 'n ≤ 1 000 000, время 1 секунда. Какой алгоритм на Python успеет?', 'n ≤ 1 000 000 and 1 second. Which algorithm in Python will make it?'],
      [same('O(n³)'), same('O(n²)'), same('O(n)'), ['Бәрі', 'Все', 'All of them']], 2,
      ['10⁶ қадам ≈ 0,1 с. O(n²) — 10¹² қадам, сағаттар.', '10⁶ шагов ≈ 0,1 с. O(n²) — 10¹² шагов, часы.', '10⁶ steps ≈ 0.1 s. O(n²) is 10¹² steps: hours.']), 'check'),
    tag(quiz(['Тест: бос ішкі массив', 'Тест: пустой подмассив', 'Test: an empty subarray'], ['Бос ішкі массивке рұқсат бар. [-5, -2, -8] үшін жауап?', 'Пустой подмассив разрешён. Ответ для [-5, -2, -8]?', 'An empty subarray is allowed. The answer for [-5, -2, -8]?'],
      [same('-2'), same('-15'), same('0'), same('-5')], 2,
      ['Кез келген сан қосындыны азайтады, сондықтан ештеңе алмаған дұрыс: 0.', 'Любое число уменьшает сумму, поэтому лучше не брать ничего: 0.', 'Every number makes the sum smaller, so it is best to take nothing: 0.']), 'check'),
    reflect(),
  ],
};
