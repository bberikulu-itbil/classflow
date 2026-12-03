// 3.9 Сұрыптау алгоритмдері 1: көпіршікті сұрыптау (bubble sort) және біріктіру арқылы сұрыптау (merge sort).
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P9: LabLesson = {
  id: 'info10-py-9',
  title: ['3.9 Сұрыптау алгоритмдері 1', '3.9 Алгоритмы сортировки 1', '3.9 Sorting algorithms 1'],
  summary: ['Сұрыптау не үшін керек; көпіршікті сұрыптау: көршілерді салыстырып, орын ауыстыру, өтулер; біріктіру арқылы сұрыптау: екіге бөлу, сұрыпталған екі тізімді біріктіру; салыстырулар санын бағалау.',
    'Зачем нужна сортировка; сортировка пузырьком: сравнение соседей, обмен, проходы; сортировка слиянием: деление пополам и слияние двух отсортированных списков; оценка числа сравнений.',
    'Why sorting matters; bubble sort: comparing neighbours, swapping, passes; merge sort: splitting in half and merging two sorted lists; estimating the number of comparisons.'],
  objectives: [
    ['Көпіршікті сұрыптауды Python-да жазып, әр өтуден кейінгі тізімді көрсету', 'Писать сортировку пузырьком на Python и показывать список после каждого прохода', 'Write bubble sort in Python and show the list after every pass'],
    ['Біріктіру арқылы сұрыптаудың бөлу және біріктіру қадамдарын түсіндіру', 'Объяснять шаги деления и слияния в сортировке слиянием', 'Explain the split and merge steps of merge sort'],
    ['Екі алгоритмді салыстырулар саны бойынша салыстыру', 'Сравнивать два алгоритма по числу сравнений', 'Compare the two algorithms by the number of comparisons'],
  ],
  terms: [
    ['sorting', 'Сұрыптау — деректерді өсу не кему ретіне келтіру', 'Сортировка — расположение данных по возрастанию или убыванию', 'Putting data in ascending or descending order'],
    ['bubble sort', 'Көпіршікті сұрыптау — көрші екі элементті салыстырып, қажет болса орнын ауыстырады', 'Сортировка пузырьком — сравнивает двух соседей и при необходимости меняет их местами', 'Compares two neighbours and swaps them if needed'],
    ['merge sort', 'Біріктіру арқылы сұрыптау — екіге бөліп сұрыптап, сосын біріктіреді', 'Сортировка слиянием — делит пополам, сортирует и сливает', 'Splits in half, sorts the halves, then merges them'],
    ['pass', 'Өту — тізімді басынан соңына дейін бір рет аралау', 'Проход — один раз пройти список от начала до конца', 'Going through the list once from start to end'],
  ],
  plan: plan10('3.9', ['Тізіммен, индекспен, екі қабат циклмен жұмыс істейді; функция жазады (3.4); sorted-ті біледі (3.5).', 'Работают со списками, индексами, вложенными циклами; пишут функции (3.4); знают sorted (3.5).', 'They work with lists, indices and nested loops, write functions (3.4) and know sorted (3.5).'], {
    aim: ['Барлық оқушылар: көпіршікті сұрыптауды жазып, әр өтуден кейінгі тізімді шығарады. Көпшілігі: алмастырулар санын есептеп, біріктіру қадамын қолмен орындайды. Кейбірі: біріктіру арқылы сұрыптауды рекурсиямен жазып, әр біріктіруді шығарады (★).',
      'Все ученики: пишут сортировку пузырьком и выводят список после каждого прохода. Большинство: считают число обменов и вручную выполняют шаг слияния. Некоторые: пишут сортировку слиянием с рекурсией и выводят каждое слияние (★).',
      'All students write bubble sort and print the list after every pass. Most count the swaps and do a merge step by hand. Some write merge sort with recursion and print every merge (★).'],
    diff: ['L1: оқулықтағы Practice 1 — әр өту. L2: алмастырулар саны. L3 (★): біріктірулер тізбегі (оқулықтағы «Step of a merge sort»). Симуляцияда екі алгоритмді өз тізіміңмен қадамдап көруге болады.',
      'L1: Practice 1 из учебника — каждый проход. L2: число обменов. L3 (★): цепочка слияний («Step of a merge sort» из учебника). В симуляции оба алгоритма можно пройти по шагам на своём списке.',
      'L1: the textbook Practice 1 — every pass. L2: the number of swaps. L3 (★): the chain of merges (the textbook “Step of a merge sort”). Both algorithms can be stepped through on your own list in the simulation.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «қай алгоритм жылдам және неге?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «какой алгоритм быстрее и почему?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “which algorithm is faster and why?” (the textbook Literacy question).'],
    d: [['sorted және тізімді қолмен сұрыптау туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о sorted и ручной сортировке', 'Answers two questions on sorted and sorting by hand'],
      ['Беттерді оқиды; симуляцияда bubble мен merge-ті өз тізімімен қадамдап, салыстыру санын жазып алады', 'Читает страницы; в симуляции проходит bubble и merge на своём списке и записывает число сравнений', 'Reads the pages; steps through bubble and merge on its own list and notes the comparisons'],
      ['Мысалды іске қосады, мұғаліммен кему ретімен сұрыптайды', 'Запускает пример, с учителем сортирует по убыванию', 'Runs the example; sorts in descending order with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; сыныптан 5 оқушыны шығарып, бойы бойынша «көпіршікпен» тұрғызады', 'Объясняет страницы; выводит 5 учеников и строит их по росту «пузырьком»', 'Explains the pages; lines up 5 students by height with “bubble sort”'],
      ['Мысалды тақтада іске қосып, > белгісін < белгісіне ауыстырады', 'Запускает пример на доске и меняет > на <', 'Runs the example on the board and changes > to <'],
      ['Пульттен бақылайды; IndexError алған оқушыға j + 1 шекарасын тексеруді ұсынады', 'Следит на пульте; ученику с IndexError предлагает проверить границу j + 1', 'Watches the remote; a student with IndexError is asked to check the j + 1 bound'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.9 Сұрыптау алгоритмдері 1', '3.9 Алгоритмы сортировки 1', '3.9 Sorting algorithms 1'], 'py-bubble'),
    tag(quiz(['Қайталау: sorted', 'Повторение: sorted', 'Review: sorted'], ['print(sorted([3, 1, 2], reverse=True)) не шығарады?', 'Что выведет print(sorted([3, 1, 2], reverse=True))?', 'What does print(sorted([3, 1, 2], reverse=True)) print?'],
      [same('[1, 2, 3]'), same('[3, 2, 1]'), same('[3, 1, 2]'), same('None')], 1,
      ['reverse=True — кему ретімен: [3, 2, 1].', 'reverse=True — по убыванию: [3, 2, 1].', 'reverse=True sorts from largest to smallest: [3, 2, 1].']), 'warmup',
      ['5 минут. Айтыңыз: «sorted бір жолмен сұрыптайды. Бүгін оның ішінде не болатынын — сұрыптау алгоритмдерін өзіміз жазамыз.»', '5 минут. Скажите: «sorted сортирует одной строкой. Сегодня сами напишем то, что внутри, — алгоритмы сортировки.»', '5 minutes. Say: “sorted sorts in one line. Today we write what is inside it ourselves: sorting algorithms.”']),
    tag(quiz(['Ойлан: қолмен сұрыптау', 'Подумай: сортировка вручную', 'Think: sorting by hand'], ['Компьютер бір сәтте тек ЕКІ санды салыстыра алады. [3, 1, 2]-ні сұрыптау үшін ең аз дегенде неше салыстыру керек?', 'Компьютер за раз сравнивает только ДВА числа. Сколько сравнений нужно как минимум, чтобы отсортировать [3, 1, 2]?', 'A computer compares only TWO numbers at a time. At least how many comparisons does sorting [3, 1, 2] need?'],
      [same('1'), same('2'), same('3'), same('6')], 2,
      ['3 сан 6 түрлі ретте тұра алады. Бір салыстыру мүмкіндіктерді ең көбі екі есе азайтады: 6 → 3 → 2 → 1, яғни 3 салыстыру.', '3 числа можно расставить 6 способами. Одно сравнение уменьшает варианты не больше чем вдвое: 6 → 3 → 2 → 1, то есть 3 сравнения.', '3 numbers can stand in 6 orders. One comparison at most halves the options: 6 → 3 → 2 → 1, so 3 comparisons.']), 'warmup'),

    tag(page('explain', ['Көпіршікті сұрыптау', 'Сортировка пузырьком', 'Bubble sort'], [
      ['Көрші екі санды салыстыр: сол жақтағысы үлкен болса — орнын ауыстыр', 'Сравни двух соседей: если левый больше — поменяй', 'Compare two neighbours; swap them if the left one is bigger'],
      ['Бір өтуден кейін ең үлкені соңында тұрады', 'После одного прохода наибольший стоит в конце', 'After one pass the largest is at the end'],
      ['n сан үшін n − 1 өту жеткілікті', 'Для n чисел хватает n − 1 прохода', 'n numbers need n − 1 passes'],
      ['a[j], a[j + 1] = a[j + 1], a[j] — бір жолмен алмастыру', 'a[j], a[j + 1] = a[j + 1], a[j] — обмен одной строкой', 'a[j], a[j + 1] = a[j + 1], a[j] swaps in one line'],
    ], {
      code: "def bubble_sort(a):\n    n = len(a)\n    for i in range(n - 1):            # passes\n        for j in range(n - 1 - i):    # neighbours\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n\nnums = [19, 2, 31, 45, 6, 11, 121, 27]\nbubble_sort(nums)\nprint(nums)   # [2, 6, 11, 19, 27, 31, 45, 121]",
      read: [`# Неге?

Сұрыпталған деректе іздеу оңай: сөздіктен сөзді, кестеден ең жақсы нәтижені бірден табамыз. \`sorted\` мұны бір жолмен жасайды, бірақ оның ішінде **алгоритм** жұмыс істейді. Ең қарапайымы — **көпіршікті сұрыптау** (bubble sort).

# Қалай?

Тізімді басынан соңына дейін аралап, **көрші** екі санды салыстырамыз: \`a[j] > a[j + 1]\` болса, орындарын ауыстырамыз (1-сурет). Python-да алмастыру бір жолмен жазылады: \`a[j], a[j + 1] = a[j + 1], a[j]\`.

Мұндай бір аралау — **өту** (pass). Бір өтуден кейін ең үлкен сан су астындағы көпіршіктей **соңына қалқып шығады**. Екінші өтуден кейін соңғы екеуі орнында тұрады, т.с.с. Сондықтан:

- сыртқы цикл: \`for i in range(n - 1)\` — n − 1 өту;
- ішкі цикл: \`for j in range(n - 1 - i)\` — соңғы i сан орнында тұр, оларды қайта қарамаймыз.

# Мысал

[5, 1, 4, 2, 8]: 5 > 1 → ауыстыр, 5 > 4 → ауыстыр, 5 > 2 → ауыстыр, 5 < 8 → қалдыр. Бірінші өтуден кейін: [1, 4, 2, 5, 8].

# Жиі қате

Ішкі циклді \`range(n)\` деп жазу: j = n − 1 болғанда \`a[j + 1]\` тізімнен шығып кетіп, **IndexError** береді. Оқулықтағы кодта \`list\` деген атау қолданылған — ол Python-ның дайын функциясын жасырады, сондықтан басқа атау (\`a\`, \`nums\`) алған дұрыс.`,
        `# Зачем?

В отсортированных данных легко искать: слово в словаре, лучший результат в таблице находятся сразу. \`sorted\` делает это одной строкой, но внутри работает **алгоритм**. Самый простой — **сортировка пузырьком** (bubble sort).

# Как?

Проходим список от начала до конца и сравниваем двух **соседей**: если \`a[j] > a[j + 1]\`, меняем их местами (рисунок 1). В Python обмен пишется одной строкой: \`a[j], a[j + 1] = a[j + 1], a[j]\`.

Один такой обход — **проход** (pass). После одного прохода наибольшее число, как пузырёк в воде, **всплывает в конец**. После второго на местах стоят два последних и так далее. Поэтому:

- внешний цикл: \`for i in range(n - 1)\` — n − 1 проходов;
- внутренний цикл: \`for j in range(n - 1 - i)\` — последние i чисел уже на месте, их не смотрим.

# Пример

[5, 1, 4, 2, 8]: 5 > 1 → обмен, 5 > 4 → обмен, 5 > 2 → обмен, 5 < 8 → оставить. После первого прохода: [1, 4, 2, 5, 8].

# Частая ошибка

Писать внутренний цикл как \`range(n)\`: при j = n − 1 \`a[j + 1]\` выходит за список и даёт **IndexError**. В коде учебника используется имя \`list\` — оно прячет встроенную функцию Python, поэтому лучше взять другое имя (\`a\`, \`nums\`).`,
        `# Why?

Sorted data is easy to search: a word in a dictionary or the best result in a table is found at once. \`sorted\` does it in one line, but an **algorithm** works inside it. The simplest one is **bubble sort**.

# How?

We go through the list from start to end and compare two **neighbours**: if \`a[j] > a[j + 1]\`, we swap them (figure 1). In Python a swap is one line: \`a[j], a[j + 1] = a[j + 1], a[j]\`.

One such walk is a **pass**. After one pass the largest number **floats to the end**, like a bubble in water. After the second pass the last two are in place, and so on. So:

- the outer loop: \`for i in range(n - 1)\` — n − 1 passes;
- the inner loop: \`for j in range(n - 1 - i)\` — the last i numbers are already in place, so we skip them.

# Example

[5, 1, 4, 2, 8]: 5 > 1 → swap, 5 > 4 → swap, 5 > 2 → swap, 5 < 8 → keep. After the first pass: [1, 4, 2, 5, 8].

# Common mistake

Writing the inner loop as \`range(n)\`: when j = n − 1, \`a[j + 1]\` is past the end of the list and gives **IndexError**. The textbook code uses the name \`list\`, which hides Python's built-in function, so a different name (\`a\`, \`nums\`) is better.`],
      figs: [{ art: 'py-bubble', cap: ['Бір өту: ең үлкені соңына шығады', 'Один проход: наибольший уходит в конец', 'One pass: the largest goes to the end'] }],
      notes: ['10 минут: үш бет және симуляция. Сыныптан 5 оқушыны шығарып, бойы бойынша тек көршілерін ауыстыру арқылы тұрғызыңыз.', '10 минут: три страницы и симуляция. Выведите 5 учеников и постройте их по росту, меняя только соседей.', '10 minutes: three pages and the simulation. Call 5 students up and line them up by height swapping only neighbours.'],
    }), 'explain'),
    tag(page('explain', ['Біріктіру арқылы сұрыптау', 'Сортировка слиянием', 'Merge sort'], [
      ['Тізімді екіге бөл, әр жартысын сұрыпта', 'Раздели список пополам, отсортируй половины', 'Split the list in half and sort each half'],
      ['1 элементті тізім — әлдеқашан сұрыпталған', 'Список из 1 элемента уже отсортирован', 'A list of 1 item is already sorted'],
      ['Біріктіру: екі тізімнің алдыңғыларының кішісін ал', 'Слияние: бери меньший из двух первых', 'Merging: take the smaller of the two fronts'],
      ['Функция өзін-өзі шақырады — рекурсия', 'Функция вызывает сама себя — рекурсия', 'The function calls itself: recursion'],
    ], {
      code: "def merge(left, right):\n    res, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            res.append(left[i]); i += 1\n        else:\n            res.append(right[j]); j += 1\n    return res + left[i:] + right[j:]\n\ndef merge_sort(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a) // 2\n    return merge(merge_sort(a[:mid]), merge_sort(a[mid:]))\n\nprint(merge_sort([64, 34, 25, 12, 22, 11, 90]))",
      read: [`# Неге?

Көпіршікті сұрыптау қарапайым, бірақ баяу: n сан үшін шамамен n²/2 салыстыру жасайды. **Біріктіру арқылы сұрыптау** (merge sort) «бөліп ал да, билей бер» идеясымен әлдеқайда аз салыстырумен бітеді.

# Қалай?

Екі бөлім бар (1-сурет):

1. **Бөлу.** Тізімді ортасынан екіге бөлеміз: \`mid = len(a) // 2\`, \`a[:mid]\` және \`a[mid:]\`. Әр жартысын **сол функциямен** сұрыптаймыз. Функцияның өзін-өзі шақыруы — **рекурсия**. Тоқтау шарты: 1 не 0 элементті тізім әлдеқашан сұрыпталған.
2. **Біріктіру** (2-сурет). Екі сұрыпталған тізімнің **бірінші** элементтерін салыстырып, кішісін нәтижеге аламыз да, сол тізімде бір қадам алға жылжимыз. Бір тізім бітсе, екіншісінің қалғанын соңына қосамыз.

# Мысал

[25, 34, 64] мен [11, 12, 22, 90]: 25 мен 11 → 11, 25 мен 12 → 12, 25 мен 22 → 22, 25 мен 90 → 25, … Нәтиже: [11, 12, 22, 25, 34, 64, 90].

# Жиі қате

Біріктіруде бір тізім біткенде екіншісінің қалғанын қосуды ұмыту. Оқулықтағы кодта элементтер \`remove(left_half[0])\` арқылы алынады: ол дұрыс жұмыс істейді, бірақ әр жолы тізімді жылжытады, ал индекс (\`i\`, \`j\`) жылдамырақ.`,
        `# Зачем?

Пузырёк прост, но медленный: для n чисел делает около n²/2 сравнений. **Сортировка слиянием** (merge sort) по принципу «разделяй и властвуй» справляется с гораздо меньшим числом сравнений.

# Как?

Две части (рисунок 1):

1. **Деление.** Делим список пополам: \`mid = len(a) // 2\`, \`a[:mid]\` и \`a[mid:]\`. Каждую половину сортируем **той же функцией**. Функция, вызывающая саму себя, — это **рекурсия**. Условие остановки: список из 1 или 0 элементов уже отсортирован.
2. **Слияние** (рисунок 2). Сравниваем **первые** элементы двух отсортированных списков, меньший кладём в результат и сдвигаемся в этом списке на шаг. Когда один список кончился, остаток другого добавляем в конец.

# Пример

[25, 34, 64] и [11, 12, 22, 90]: 25 и 11 → 11, 25 и 12 → 12, 25 и 22 → 22, 25 и 90 → 25, … Итог: [11, 12, 22, 25, 34, 64, 90].

# Частая ошибка

Забыть при слиянии добавить остаток второго списка. В коде учебника элементы берутся через \`remove(left_half[0])\`: это работает правильно, но каждый раз сдвигает список, а индексы (\`i\`, \`j\`) быстрее.`,
        `# Why?

Bubble sort is simple but slow: for n numbers it makes about n²/2 comparisons. **Merge sort** follows “divide and conquer” and finishes with far fewer comparisons.

# How?

There are two parts (figure 1):

1. **Split.** Cut the list in half: \`mid = len(a) // 2\`, \`a[:mid]\` and \`a[mid:]\`. Sort each half with **the same function**. A function that calls itself is **recursion**. The stopping rule: a list of 1 or 0 items is already sorted.
2. **Merge** (figure 2). Compare the **first** items of the two sorted lists, put the smaller one into the result and move one step on in that list. When one list runs out, add the rest of the other to the end.

# Example

[25, 34, 64] and [11, 12, 22, 90]: 25 vs 11 → 11, 25 vs 12 → 12, 25 vs 22 → 22, 25 vs 90 → 25, … The result: [11, 12, 22, 25, 34, 64, 90].

# Common mistake

Forgetting to add the rest of the other list when merging. The textbook code takes items with \`remove(left_half[0])\`: that works, but it shifts the list every time, and indices (\`i\`, \`j\`) are faster.`],
      figs: [{ art: 'py-merge-tree', cap: ['Төменге — бөлу, жоғарыға — біріктіру', 'Вниз — деление, вверх — слияние', 'Down: splitting; up: merging'] },
        { art: 'py-merge-step', cap: ['Біріктіру: алдыңғы екеуінің кішісін ал', 'Слияние: бери меньший из двух первых', 'Merging: take the smaller of the two fronts'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: bubble және merge', 'Симуляция: bubble и merge', 'Simulation: bubble and merge'], [
      ['Bubble sort: «Ойнату» бас. Әр өтуден кейін қай сан жасылға боялады?', 'Bubble sort: нажми «Пуск». Какое число становится зелёным после каждого прохода?', 'Bubble sort: press Play. Which number turns green after each pass?'],
      ['Сұрыпталған тізім жаз (1, 2, 3, 4, 5): алмастыру неше? салыстыру неше?', 'Впиши отсортированный список (1, 2, 3, 4, 5): сколько обменов? сколько сравнений?', 'Type a sorted list (1, 2, 3, 4, 5): how many swaps? how many comparisons?'],
      ['Сол тізімде Merge sort-қа ауыс: салыстыру саны қаншаға азайды?', 'Переключись на Merge sort на том же списке: на сколько меньше сравнений?', 'Switch to Merge sort on the same list: how many fewer comparisons?'],
    ], { kind: 'pysort', algo: 'bubble', list: '19, 2, 31, 45, 6, 11, 121, 27' }, { notes: ['Симуляция сабақтың үлгі шешімімен бірдей алгоритмді көрсетеді (Python-мен тексерілген). Сұраңыз: «Сұрыпталған тізімде bubble неге бәрібір 10 рет салыстырады?»', 'Симуляция показывает тот же алгоритм, что и эталонные решения (проверено на Python). Спросите: «Почему на отсортированном списке пузырёк всё равно делает 10 сравнений?»', 'The simulation shows the same algorithm as the reference solutions (checked with Python). Ask: “Why does bubble still make 10 comparisons on a sorted list?”'] }), 'explain'),
    tag(page('explain', ['Қайсысы жылдам?', 'Какой быстрее?', 'Which is faster?'], [
      ['Bubble: n²/2 салыстыру', 'Bubble: n²/2 сравнений', 'Bubble: n²/2 comparisons'],
      ['Merge: шамамен n · log₂n салыстыру', 'Merge: около n · log₂n сравнений', 'Merge: about n · log₂n comparisons'],
      ['n = 10 — айырма аз, n = 10⁶ — 25 000 есе', 'n = 10 — разница мала, n = 10⁶ — в 25 000 раз', 'n = 10: little difference; n = 10⁶: 25 000 times'],
      ['Python-дағы sorted — біріктіруге ұқсас Timsort', 'sorted в Python — Timsort, похожий на слияние', 'Python’s sorted is Timsort, a cousin of merge sort'],
    ], {
      code: "n = 1000\nbubble = n * (n - 1) // 2\nmerge = n * 10        # log2(1000) ≈ 10\nprint(bubble, merge)  # 499500 10000",
      read: [`# Неге?

Екі алгоритм да дұрыс сұрыптайды. Бірақ деректер көп болса, біреуі секундта, екіншісі сағатта бітуі мүмкін. Алгоритмді таңдағанда оның **қанша қадам** жасайтынын білу керек.

# Қалай?

Сұрыптаудағы негізгі амал — **салыстыру**. Санайық (1-сурет):

- **Bubble sort**: бірінші өтуде n − 1 салыстыру, екіншісінде n − 2, … барлығы n(n − 1)/2 ≈ **n²/2**. Тізім сұрыпталып тұрса да, біздің код осынша салыстырады.
- **Merge sort**: тізім екіге бөлінеді, сосын тағы екіге… бөлу деңгейлері шамамен **log₂n**. Әр деңгейде біріктіру n-нен аспайтын салыстыру жасайды. Барлығы ≈ **n · log₂n**.

# Мысал

n = 1000: bubble — 499 500 салыстыру, merge — 10 000-ға жуық. n = 1 000 000 болса: bubble — 500 миллиардқа жуық, merge — 20 миллионға жуық, яғни 25 000 есе аз.

Python-ның \`sorted\` функциясы **Timsort** алгоритмін қолданады: ол біріктіру арқылы сұрыптауға негізделген және сұрыпталған бөліктерді тез таниды.

# Жиі қате

«Компьютер жылдам, алгоритм маңызды емес» деп ойлау. Шағын тізімде бәрі бірдей көрінеді; айырма деректер көбейгенде ғана шығады. Келесі сабақта (3.10) алгоритмдерді осылай салыстыруды толық үйренеміз. Оқулықтағы басқа екі әдіс — **таңдау** (selection) және **кірістіру** (insertion) арқылы сұрыптау да n²-қа жуық салыстыру жасайды.`,
        `# Зачем?

Оба алгоритма сортируют правильно. Но при большом объёме данных один закончит за секунду, другой — за час. Выбирая алгоритм, нужно знать, **сколько шагов** он делает.

# Как?

Главная операция сортировки — **сравнение**. Посчитаем (рисунок 1):

- **Пузырёк**: в первом проходе n − 1 сравнений, во втором n − 2, … всего n(n − 1)/2 ≈ **n²/2**. Даже если список уже отсортирован, наш код делает столько же.
- **Слияние**: список делится пополам, потом ещё пополам… уровней деления около **log₂n**. На каждом уровне слияние делает не больше n сравнений. Всего ≈ **n · log₂n**.

# Пример

n = 1000: пузырёк — 499 500 сравнений, слияние — около 10 000. При n = 1 000 000: пузырёк — около 500 миллиардов, слияние — около 20 миллионов, то есть в 25 000 раз меньше.

Функция \`sorted\` в Python использует алгоритм **Timsort**: он основан на слиянии и быстро узнаёт уже отсортированные куски.

# Частая ошибка

Думать: «компьютер быстрый, алгоритм не важен». На маленьком списке всё выглядит одинаково; разница появляется, когда данных много. На следующем уроке (3.10) научимся сравнивать алгоритмы так подробно. Два других способа из учебника — сортировка **выбором** (selection) и **вставками** (insertion) — тоже делают около n² сравнений.`,
        `# Why?

Both algorithms sort correctly. But with a lot of data one may finish in a second and the other in an hour. To choose an algorithm you need to know **how many steps** it takes.

# How?

The main operation of sorting is a **comparison**. Let us count (figure 1):

- **Bubble sort**: n − 1 comparisons in the first pass, n − 2 in the second, … n(n − 1)/2 ≈ **n²/2** in all. Our code makes that many even when the list is already sorted.
- **Merge sort**: the list is cut in half, then in half again… there are about **log₂n** levels of splitting. On each level merging makes at most n comparisons. In all ≈ **n · log₂n**.

# Example

n = 1000: bubble makes 499 500 comparisons, merge about 10 000. With n = 1 000 000: bubble about 500 billion, merge about 20 million — 25 000 times fewer.

Python's \`sorted\` uses an algorithm called **Timsort**: it is built on merging and quickly spots pieces that are already sorted.

# Common mistake

Thinking “the computer is fast, so the algorithm does not matter”. On a small list everything looks the same; the difference shows only when there is a lot of data. In the next lesson (3.10) we learn to compare algorithms like this in detail. The two other methods in the textbook, **selection** sort and **insertion** sort, also make about n² comparisons.`],
      figs: [{ art: 'py-sort-count', cap: ['n санға салыстыру саны', 'Число сравнений для n чисел', 'Comparisons for n numbers'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: әр өту', 'Запусти сам: каждый проход', 'Run it yourself: every pass'], [
      ['Кіріске өз сандарыңды жаз.', 'Впиши свои числа.', 'Type your own numbers.'],
      ['Сұрыпталған тізім бер: swaps неше болды?', 'Дай отсортированный список: сколько swaps?', 'Give a sorted list: how many swaps?'],
      ['> белгісін < белгісіне ауыстыр: не өзгерді?', 'Замени > на <: что изменилось?', 'Change > to <: what changed?'],
    ], "a = list(map(int, input().split()))\nn = len(a)\nswaps = 0\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n            swaps += 1\n    print('pass', i + 1, ':', a)\nprint('swaps:', swaps)", '19 2 31 45 6 11 121 27',
      ['8 минут (мысал). Сұраңыз: «Соңғы бірнеше өтуде тізім өзгермейді. Ертерек тоқтатуға бола ма?» (Иә: өтуде бірде-бір алмастыру болмаса — break.)', '8 минут (пример). Спросите: «В последних проходах список не меняется. Можно остановиться раньше?» (Да: если за проход не было обмена — break.)', '8 minutes (example). Ask: “The last passes change nothing. Can we stop earlier?” (Yes: if a pass made no swap, break.)']), 'example'),
    tag(walk(['Шешілген мысал: кему ретімен', 'Разобранный пример: по убыванию', 'Worked example: descending order'],
      ['Оқулықтағы Practice 2: [4, 7, 3, 1, 8, 9, 0, 2, 5, 6] тізімін көпіршікті сұрыптаумен КЕМУ ретімен сұрыпта.', 'Practice 2 из учебника: отсортируй [4, 7, 3, 1, 8, 9, 0, 2, 5, 6] пузырьком по УБЫВАНИЮ.', 'The textbook Practice 2: sort [4, 7, 3, 1, 8, 9, 0, 2, 5, 6] in DESCENDING order with bubble sort.'], [
      ['Не өзгереді? Енді соңына ең КІШІ сан шығуы керек.', 'Что меняется? Теперь в конец должно уходить НАИМЕНЬШЕЕ число.', 'What changes? Now the SMALLEST number must go to the end.'],
      ['Демек сол жақтағысы КІШІ болса ауыстырамыз: a[j] < a[j + 1]. Қалғаны сол күйі.', 'Значит, меняем, если левый МЕНЬШЕ: a[j] < a[j + 1]. Остальное не меняется.', 'So we swap when the left one is SMALLER: a[j] < a[j + 1]. Everything else stays.'],
      ['Бірінші өтуден кейін 0 соңында: [7, 4, 3, 8, 9, 1, 2, 5, 6, 0].', 'После первого прохода 0 в конце: [7, 4, 3, 8, 9, 1, 2, 5, 6, 0].', 'After the first pass 0 is at the end: [7, 4, 3, 8, 9, 1, 2, 5, 6, 0].'],
      ['Тексеру: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].', 'Проверка: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].', 'Check: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].'],
    ], same("a = [4, 7, 3, 1, 8, 9, 0, 2, 5, 6]\nn = len(a)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if a[j] < a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\nprint(a)")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Жауабын жаз.', 'Напиши ответ.', 'Type the answer.'], [
      { title: ['Бір өту', 'Один проход', 'One pass'], prompt: ['[3, 1, 2] тізімінде көпіршікті сұрыптаудың БІРІНШІ өтуінен кейін тізім қандай? (сандарды бос орынмен)', 'Каким станет [3, 1, 2] после ПЕРВОГО прохода пузырька? (числа через пробел)', 'What is [3, 1, 2] after the FIRST pass of bubble sort? (numbers separated by spaces)'], accept: ['1 2 3', '[1, 2, 3]', '1, 2, 3'],
        why: ['3 > 1 → [1, 3, 2]; 3 > 2 → [1, 2, 3].', '3 > 1 → [1, 3, 2]; 3 > 2 → [1, 2, 3].', '3 > 1 → [1, 3, 2]; 3 > 2 → [1, 2, 3].'] },
      { title: ['Салыстыру', 'Сравнения', 'Comparisons'], prompt: ['Біздің bubble_sort 5 санға неше салыстыру жасайды?', 'Сколько сравнений делает наш bubble_sort для 5 чисел?', 'How many comparisons does our bubble_sort make for 5 numbers?'], accept: ['10'],
        why: ['4 + 3 + 2 + 1 = 10 = 5 · 4 / 2.', '4 + 3 + 2 + 1 = 10 = 5 · 4 / 2.', '4 + 3 + 2 + 1 = 10 = 5 · 4 / 2.'] },
      { title: ['★ Біріктіру', '★ Слияние', '★ Merging'], prompt: ['merge([1, 4, 9], [2, 3, 10]) неше салыстыру жасайды?', 'Сколько сравнений делает merge([1, 4, 9], [2, 3, 10])?', 'How many comparisons does merge([1, 4, 9], [2, 3, 10]) make?'], accept: ['5'],
        why: ['1↔2, 4↔2, 4↔3, 4↔10, 9↔10 — 5 рет; сосын сол тізім бітеді де, 10 салыстырусыз қосылады.', '1↔2, 4↔2, 4↔3, 4↔10, 9↔10 — 5 раз; потом левый список кончается, и 10 добавляется без сравнения.', '1↔2, 4↔2, 4↔3, 4↔10, 9↔10 — 5 times; then the left list runs out and 10 is added with no comparison.'] },
    ], { notes: ['Жауаптар: 1 2 3, 10, 5.', 'Ответы: 1 2 3, 10, 5.', 'Answers: 1 2 3, 10, 5.'] }), 'practice'),
    tag(pyTask(['L1. Әр өту', 'L1. Каждый проход', 'L1. Every pass'], ['Бір жолда бүтін сандар (кемінде екеуі). Көпіршікті сұрыптаудың әр өтуінен кейін тізімді бос орынмен шығар (n − 1 өту, ішкі цикл range(n - 1 - i)).\nМысал: 3 1 2 → 1 2 3 / 1 2 3', 'В строке целые числа (хотя бы два). После каждого прохода пузырька выведи список через пробел (n − 1 проход, внутренний цикл range(n - 1 - i)).\nПример: 3 1 2 → 1 2 3 / 1 2 3', 'One line of whole numbers (at least two). After every pass of bubble sort print the list separated by spaces (n − 1 passes, inner loop range(n - 1 - i)).\nExample: 3 1 2 → 1 2 3 / 1 2 3'], {
      starter: 'a = list(map(int, input().split()))\nn = len(a)\n', points: 2,
      tests: [{ input: '6 3 2 5 7 9 0 4', out: '3 2 5 6 7 0 4 9\n2 3 5 6 0 4 7 9\n2 3 5 0 4 6 7 9\n2 3 0 4 5 6 7 9\n2 0 3 4 5 6 7 9\n0 2 3 4 5 6 7 9\n0 2 3 4 5 6 7 9' }, { input: '3 1 2', out: '1 2 3\n1 2 3' },
        { input: '2 1', out: '1 2', hidden: true }, { input: '1 2 3 4', out: '1 2 3 4\n1 2 3 4\n1 2 3 4', hidden: true }],
      ref: 'a = list(map(int, input().split()))\nn = len(a)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n    print(*a)',
      hints: [['print(*a) сыртқы циклдің ішінде, ішкі циклден кейін тұрады.', 'print(*a) стоит во внешнем цикле, после внутреннего.', 'print(*a) goes inside the outer loop, after the inner one.'], ['Ішкі цикл: for j in range(n - 1 - i).', 'Внутренний цикл: for j in range(n - 1 - i).', 'The inner loop: for j in range(n - 1 - i).']],
    }), 'practice'),
    tag(pyTask(['L2. Алмастырулар саны', 'L2. Число обменов', 'L2. Number of swaps'], ['Бір жолда бүтін сандар. Көпіршікті сұрыптау неше рет орын алмастыратынын шығар.\nМысал: 5 1 4 2 8 → 4', 'В строке целые числа. Выведи, сколько обменов сделает сортировка пузырьком.\nПример: 5 1 4 2 8 → 4', 'One line of whole numbers. Print how many swaps bubble sort makes.\nExample: 5 1 4 2 8 → 4'], {
      starter: 'a = list(map(int, input().split()))\nswaps = 0\n', points: 3,
      tests: [{ input: '5 1 4 2 8', out: '4' }, { input: '1 2 3', out: '0' }, { input: '4 7 3 1 8 9 0 2 5 6', out: '22', hidden: true }, { input: '5 4 3 2 1', out: '10', hidden: true }],
      ref: 'a = list(map(int, input().split()))\nswaps = 0\nn = len(a)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n            swaps += 1\nprint(swaps)',
      hints: [['Алмастырған сайын swaps += 1.', 'При каждом обмене swaps += 1.', 'swaps += 1 on every swap.'], ['Кері ретте тұрған n санда swaps = n(n − 1)/2 — ең көп мүмкін саны.', 'Для n чисел в обратном порядке swaps = n(n − 1)/2 — наибольшее возможное.', 'For n numbers in reverse order swaps = n(n − 1)/2, the most possible.']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Біріктірулер', 'L3 ★. Слияния', 'L3 ★. The merges'], ['Бір жолда бүтін сандар. Біріктіру арқылы сұрыптауды жаз (mid = len(a) // 2, теңдей болса сол жақтағысы бірінші). Әр біріктіруден кейін «left right -> res» жолын шығар, мысалы: [34] [25] -> [25, 34]', 'В строке целые числа. Напиши сортировку слиянием (mid = len(a) // 2, при равенстве первым берётся левый). После каждого слияния выведи строку «left right -> res», например: [34] [25] -> [25, 34]', 'One line of whole numbers. Write merge sort (mid = len(a) // 2, on a tie the left one goes first). After every merge print the line “left right -> res”, for example: [34] [25] -> [25, 34]'], {
      starter: 'def merge_sort(a):\n    pass  # TODO\n\nmerge_sort(list(map(int, input().split())))\n', points: 4,
      tests: [{ input: '64 34 25 12 22 11 90', out: '[34] [25] -> [25, 34]\n[64] [25, 34] -> [25, 34, 64]\n[12] [22] -> [12, 22]\n[11] [90] -> [11, 90]\n[12, 22] [11, 90] -> [11, 12, 22, 90]\n[25, 34, 64] [11, 12, 22, 90] -> [11, 12, 22, 25, 34, 64, 90]' },
        { input: '3 1 2', out: '[1] [2] -> [1, 2]\n[3] [1, 2] -> [1, 2, 3]' },
        { input: '5 5 1', out: '[5] [1] -> [1, 5]\n[5] [1, 5] -> [1, 5, 5]', hidden: true },
        { input: '9 8 7 6 5 4 3 2', out: '[9] [8] -> [8, 9]\n[7] [6] -> [6, 7]\n[8, 9] [6, 7] -> [6, 7, 8, 9]\n[5] [4] -> [4, 5]\n[3] [2] -> [2, 3]\n[4, 5] [2, 3] -> [2, 3, 4, 5]\n[6, 7, 8, 9] [2, 3, 4, 5] -> [2, 3, 4, 5, 6, 7, 8, 9]', hidden: true }],
      ref: "def merge_sort(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a) // 2\n    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])\n    res, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            res.append(left[i]); i += 1\n        else:\n            res.append(right[j]); j += 1\n    res += left[i:] + right[j:]\n    print(left, right, '->', res)\n    return res\n\nmerge_sort(list(map(int, input().split())))",
      hints: [['Үлгі: if len(a) <= 1: return a; mid = len(a) // 2; екі жартыны merge_sort-пен сұрыпта.', 'Образец: if len(a) <= 1: return a; mid = len(a) // 2; отсортируй половины через merge_sort.', 'Pattern: if len(a) <= 1: return a; mid = len(a) // 2; sort both halves with merge_sort.'], ["print(left, right, '->', res) тізімдерді дәл [1, 2] түрінде шығарады.", "print(left, right, '->', res) печатает списки ровно как [1, 2].", "print(left, right, '->', res) prints the lists exactly as [1, 2]."]],
    }), 'practice'),

    tag(quiz(['Тест: bubble', 'Тест: bubble', 'Test: bubble'], ['Көпіршікті сұрыптау нені салыстырады?', 'Что сравнивает сортировка пузырьком?', 'What does bubble sort compare?'],
      [['Көрші екі элементті', 'Два соседних элемента', 'Two neighbouring items'], ['Бірінші мен соңғыны', 'Первый и последний', 'The first and the last'], ['Әр элементті ортасымен', 'Каждый элемент с серединой', 'Each item with the middle'], ['Екі тізімнің басын', 'Начала двух списков', 'The fronts of two lists']], 0,
      ['a[j] мен a[j + 1] — көршілер. Екі тізімнің басын біріктіру (merge) салыстырады.', 'a[j] и a[j + 1] — соседи. Начала двух списков сравнивает слияние (merge).', 'a[j] and a[j + 1] are neighbours. Comparing the fronts of two lists is what merging does.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: өту', 'Тест: проход', 'Test: a pass'], ['[8, 3, 5, 1] тізімінде бірінші өтуден кейін не міндетті түрде орнында тұрады?', 'Что гарантированно стоит на месте после первого прохода по [8, 3, 5, 1]?', 'After the first pass over [8, 3, 5, 1], what is certainly in its place?'],
      [['1 басында', '1 в начале', '1 at the start'], ['8 соңында', '8 в конце', '8 at the end'], ['Бүкіл тізім', 'Весь список', 'The whole list'], ['Ештеңе', 'Ничего', 'Nothing']], 1,
      ['Ең үлкені соңына қалқып шығады: [3, 5, 1, 8]. 1 әлі басында емес.', 'Наибольший всплывает в конец: [3, 5, 1, 8]. 1 ещё не в начале.', 'The largest floats to the end: [3, 5, 1, 8]. 1 is not at the start yet.']), 'check'),
    tag(quiz(['Тест: merge', 'Тест: merge', 'Test: merge'], ['Біріктіру арқылы сұрыптау 1 000 000 санға шамамен неше салыстыру жасайды?', 'Около скольких сравнений делает сортировка слиянием для 1 000 000 чисел?', 'About how many comparisons does merge sort make for 1 000 000 numbers?'],
      [same('1 000 000'), same('20 000 000'), same('500 000 000 000'), same('1 000 000 000 000')], 1,
      ['n · log₂n ≈ 1 000 000 · 20. 500 миллиард — bubble sort.', 'n · log₂n ≈ 1 000 000 · 20. 500 миллиардов — у пузырька.', 'n · log₂n ≈ 1 000 000 · 20. 500 billion is bubble sort.']), 'check'),
    reflect(),
  ],
};
