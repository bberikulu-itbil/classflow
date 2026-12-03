// 3.5 Дайын (кіріктірілген) функциялар: abs, round, pow; len, sum, min, max; sorted (reverse, key); сандарды бір жолдан оқу.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P5: LabLesson = {
  id: 'info10-py-5',
  title: ['3.5 Дайын функциялар', '3.5 Встроенные функции', '3.5 Predefined functions'],
  summary: ['Python-ның әрқашан дайын тұратын функциялары: abs, round (жартысы жұпқа қарай), pow; тізіммен: len, sum, min, max; sorted және оның reverse, key аргументтері; бір жолдағы сандарды оқу.',
    'Встроенные функции Python, доступные всегда: abs, round (половина к чётному), pow; со списком: len, sum, min, max; sorted и её аргументы reverse, key; чтение чисел из одной строки.',
    'Python’s functions that are always there: abs, round (halves to even), pow; on lists: len, sum, min, max; sorted with its reverse and key arguments; reading numbers from one line.'],
  objectives: [
    ['Сандар тізімінің ең кішісін, ең үлкенін, қосындысын және санын дайын функциялармен табу', 'Находить наименьшее, наибольшее, сумму и количество чисел списка встроенными функциями', 'Find the smallest, largest, total and count of a list of numbers with built-in functions'],
    ['sorted арқылы тізімді өсу және кему ретімен сұрыптау, sort-тан айырмасын түсіндіру', 'Сортировать список по возрастанию и убыванию через sorted и объяснять отличие от sort', 'Sort a list up and down with sorted and explain how it differs from sort'],
    ['round ережесін (жартысы жұпқа қарай) қолданып, нәтижені болжау', 'Применять правило round (половина к чётному) и предсказывать результат', 'Apply the round rule (halves to even) and predict the result'],
  ],
  terms: [
    ['built-in function', 'Дайын функция — import-сыз әрқашан бар функция', 'Встроенная функция — доступна всегда, без import', 'A function that is always available, with no import'],
    ['round()', 'Дөңгелектеу; дәл жартысы жұп көршіге қарай', 'Округление; ровно половина — к чётному соседу', 'Rounding; an exact half goes to the even neighbour'],
    ['sorted()', 'Сұрыпталған ЖАҢА тізім қайтарады', 'Возвращает НОВЫЙ отсортированный список', 'Returns a NEW sorted list'],
    ['key', 'Салыстыру неге қарап жүретінін беретін функция: key=len', 'Функция, по которой сравнивают: key=len', 'A function that says what to compare by: key=len'],
  ],
  plan: plan10('3.5', ['Функцияны def арқылы жазып, return-мен нәтиже қайтарады (3.4); тізіммен және жолдармен жұмыс істейді.', 'Пишут функцию через def и возвращают результат через return (3.4); работают со списками и строками.', 'They write functions with def and return results (3.4), and work with lists and strings.'], {
    aim: ['Барлық оқушылар: бір жолдан сандар тізімін оқып, оның ең кішісі мен ең үлкенін табады. Көпшілігі: sorted арқылы тізімді сұрыптап, round(2.5) неге 2 екенін түсіндіреді. Кейбірі: бірнеше дайын функцияны біріктіріп, төрешілердің орташа бағасын есептейді (★).',
      'Все ученики: читают список чисел из одной строки и находят его наименьшее и наибольшее. Большинство: сортируют список через sorted и объясняют, почему round(2.5) равно 2. Некоторые: объединяют несколько встроенных функций и считают среднюю оценку судей (★).',
      'All students read a list of numbers from one line and find its smallest and largest. Most sort a list with sorted and explain why round(2.5) is 2. Some combine several built-ins to work out the judges’ average score (★).'],
    diff: ['L1: min және max. L2: сұрыптау. L3 (★): ең үлкен мен ең кішісін алып тастап, орташа бағаны round(…, 1) арқылы табу. Симуляцияда өз сандарыңмен барлық функцияны байқап көруге болады; «Кеңес» ашылады.',
      'L1: min и max. L2: сортировка. L3 (★): убрать наибольшую и наименьшую оценку и найти среднюю через round(…, 1). В симуляции все функции можно проверить на своих числах; открывается «Подсказка».',
      'L1: min and max. L2: sorting. L3 (★): drop the highest and lowest score and find the average with round(…, 1). Every function can be tried on your own numbers in the simulation; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «round(2.5) мен round(3.5) неге әртүрлі бағытқа дөңгелектенеді?»',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «почему round(2.5) и round(3.5) округляются в разные стороны?»',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “why do round(2.5) and round(3.5) go different ways?”'],
    d: [['Функция және дайын функциялар туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о функциях и встроенных функциях', 'Answers two questions on functions and built-ins'],
      ['Беттерді оқиды; симуляцияда өз сандарымен әр функцияны шақырады', 'Читает страницы; в симуляции вызывает каждую функцию на своих числах', 'Reads the pages; calls every function on its own numbers in the simulation'],
      ['Мысалды іске қосып өзгертеді, мұғаліммен «4+3+5+2+1» есебін шешеді', 'Запускает и меняет пример, с учителем решает задачу «4+3+5+2+1»', 'Runs and changes the example; solves “4+3+5+2+1” with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда round(2.5) және round(3.5) нәтижелерін салыстырады', 'Объясняет страницы; в симуляции сравнивает round(2.5) и round(3.5)', 'Explains the pages; compares round(2.5) and round(3.5) in the simulation'],
      ['Мысалды тақтада басқа сандармен іске қосады; split, map, sorted, join тізбегін қадамдап шешеді', 'Запускает пример на доске с другими числами; по шагам решает цепочку split, map, sorted, join', 'Runs the example on the board with other numbers; works through split, map, sorted, join step by step'],
      ['Пульттен бақылайды; жасырын тестте құлаған оқушыға бір санды кірісті ойлауды ұсынады', 'Следит на пульте; упавшему на скрытом тесте предлагает подумать о вводе из одного числа', 'Watches the remote; a student failing a hidden test is asked to think about a one-number input'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.5 Дайын функциялар', '3.5 Встроенные функции', '3.5 Predefined functions'], 'py-minmax'),
    tag(quiz(['Қайталау: return', 'Повторение: return', 'Review: return'], ['def f(a):\n    return a * a\nprint(f(3) + 1)', 'def f(a):\n    return a * a\nprint(f(3) + 1)', 'def f(a):\n    return a * a\nprint(f(3) + 1)'],
      [same('9'), same('10'), same('7'), same('None')], 1,
      ['f(3) = 9 қайтарады, 9 + 1 = 10.', 'f(3) возвращает 9, 9 + 1 = 10.', 'f(3) returns 9, and 9 + 1 = 10.']), 'warmup',
      ['5 минут. Айтыңыз: «Бүгін def жазбай-ақ қолданатын функциялармен танысамыз — олар Python-ның ішінде дайын тұр.»', '5 минут. Скажите: «Сегодня познакомимся с функциями, которые не нужно писать через def — они уже встроены в Python.»', '5 minutes. Say: “Today we meet functions you never write with def — they are built into Python.”']),
    tag(quiz(['Ойлан: дайын функция', 'Подумай: встроенная функция', 'Think: built-in'], ['Қайсысын def жазбай-ақ, бірден шақыруға болады?', 'Что можно вызвать сразу, без def?', 'Which one can you call straight away, with no def?'],
      [same('len'), same('area'), same('max3'), same('greet')], 0,
      ['len — Python-ға кіріктірілген. area, max3, greet — біз өзіміз жазған функциялар.', 'len встроена в Python. area, max3, greet — функции, которые мы писали сами.', 'len is built into Python. area, max3 and greet are functions we wrote ourselves.']), 'warmup'),

    tag(page('explain', ['Сандармен: abs, round, pow', 'С числами: abs, round, pow', 'With numbers: abs, round, pow'], [
      ['abs(x) — модулі: abs(-7.5) = 7.5', 'abs(x) — модуль: abs(-7.5) = 7.5', 'abs(x) — the absolute value: abs(-7.5) = 7.5'],
      ['round(x) — бүтінге дейін, round(x, n) — n таңбаға дейін', 'round(x) — до целого, round(x, n) — до n знаков', 'round(x) — to a whole number, round(x, n) — to n digits'],
      ['Дәл жартысы — жұп көршіге: round(2.5) = 2', 'Ровно половина — к чётному: round(2.5) = 2', 'An exact half goes to the even one: round(2.5) = 2'],
      ['pow(x, y) = x ** y', 'pow(x, y) = x ** y', 'pow(x, y) = x ** y'],
    ], {
      code: "print(abs(-7.5))          # 7.5\nprint(round(2.6))         # 3\nprint(round(2.5), round(3.5))   # 2 4\nprint(round(3.14159, 2))  # 3.14\nprint(pow(2, 10))         # 1024",
      read: [`# Неге?

Python-ның ішінде 70-тен астам **кіріктірілген** (встроенная, built-in) функция бар. Олар әрқашан дайын: \`import\` та, \`def\` те керек емес. Біз оларды бұрыннан қолданып жүрміз: \`print\`, \`input\`, \`len\`, \`int\`. Бүгін сандар мен тізімдерге арналғандарын үйренеміз.

# Қалай?

- **\`abs(x)\`** — санның модулі, яғни таңбасыз мәні: \`abs(-7.5)\` = 7.5.
- **\`round(x)\`** — бүтін санға дейін дөңгелектейді, **\`round(x, n)\`** — үтірден кейін n таңбаға дейін: \`round(3.14159, 2)\` = 3.14.
- **\`pow(x, y)\`** — x-тің y дәрежесі, \`x ** y\` жазуымен бірдей: \`pow(2, 10)\` = 1024.

\`round\`-тың бір ерекшелігі бар (1-сурет). Сан **дәл ортада** тұрса, ол **жұп** көршіге қарай дөңгелектенеді: \`round(2.5)\` = 2, \`round(3.5)\` = 4, \`round(0.5)\` = 0. Бұл «банктік дөңгелектеу» деп аталады: көп сан қосылғанда қателер бір жаққа жиналмайды.

# Мысал

\`round(2.6)\` = 3, себебі 2.6 үш санына жақын. \`round(-2.5)\` = −2: −2 жұп сан.

# Жиі қате

Мектептегідей «5 болса жоғары» деп күту. \`round(2.5)\` = 2 — қате емес, Python-ның ережесі. Тағы бір тосын жай: \`round(2.675, 2)\` = 2.67, себебі 2.675 компьютерде дәл сақталмайды, ол 2.67499999… болады.`,
        `# Зачем?

В Python больше 70 **встроенных** (built-in) функций. Они всегда готовы: не нужны ни \`import\`, ни \`def\`. Мы ими уже пользуемся: \`print\`, \`input\`, \`len\`, \`int\`. Сегодня изучим те, что работают с числами и списками.

# Как?

- **\`abs(x)\`** — модуль числа, то есть значение без знака: \`abs(-7.5)\` = 7.5.
- **\`round(x)\`** округляет до целого, **\`round(x, n)\`** — до n знаков после запятой: \`round(3.14159, 2)\` = 3.14.
- **\`pow(x, y)\`** — x в степени y, то же, что \`x ** y\`: \`pow(2, 10)\` = 1024.

У \`round\` есть особенность (рисунок 1). Если число стоит **ровно посередине**, оно округляется к **чётному** соседу: \`round(2.5)\` = 2, \`round(3.5)\` = 4, \`round(0.5)\` = 0. Это «банковское округление»: при сложении многих чисел ошибки не копятся в одну сторону.

# Пример

\`round(2.6)\` = 3, потому что 2.6 ближе к трём. \`round(-2.5)\` = −2: −2 — чётное.

# Частая ошибка

Ждать школьного правила «5 — вверх». \`round(2.5)\` = 2 — не ошибка, а правило Python. Ещё сюрприз: \`round(2.675, 2)\` = 2.67, потому что 2.675 не хранится в компьютере точно, это 2.67499999…`,
        `# Why?

Python has more than 70 **built-in** functions. They are always ready: no \`import\` and no \`def\` needed. We already use some: \`print\`, \`input\`, \`len\`, \`int\`. Today we learn the ones for numbers and lists.

# How?

- **\`abs(x)\`** — the absolute value, the number without its sign: \`abs(-7.5)\` is 7.5.
- **\`round(x)\`** rounds to a whole number, **\`round(x, n)\`** to n digits after the point: \`round(3.14159, 2)\` is 3.14.
- **\`pow(x, y)\`** — x to the power y, the same as \`x ** y\`: \`pow(2, 10)\` is 1024.

\`round\` has one surprise (figure 1). A number **exactly in the middle** goes to the **even** neighbour: \`round(2.5)\` is 2, \`round(3.5)\` is 4, \`round(0.5)\` is 0. This is “banker’s rounding”: when many numbers are added, the errors do not pile up on one side.

# Example

\`round(2.6)\` is 3, because 2.6 is nearer to three. \`round(-2.5)\` is −2: −2 is even.

# Common mistake

Expecting the school rule “5 rounds up”. \`round(2.5)\` being 2 is not a bug, it is Python's rule. Another surprise: \`round(2.675, 2)\` is 2.67, because 2.675 cannot be stored exactly; it is really 2.67499999….`],
      figs: [{ art: 'py-round', cap: ['round: дәл жартысы жұп көршіге', 'round: ровно половина — к чётному соседу', 'round: an exact half goes to the even neighbour'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «round(4.5) неге тең?» (Жауабы: 4.) Сосын симуляцияда тексеріңіз.', '10 минут: три страницы и симуляция. Спросите: «Чему равно round(4.5)?» (Ответ: 4.) Затем проверьте в симуляции.', '10 minutes: three pages and the simulation. Ask: “What is round(4.5)?” (Answer: 4.) Then check it in the simulation.'],
    }), 'explain'),
    tag(page('explain', ['Тізіммен: len, sum, min, max', 'Со списком: len, sum, min, max', 'On lists: len, sum, min, max'], [
      ['len(nums) — саны, sum(nums) — қосындысы', 'len(nums) — количество, sum(nums) — сумма', 'len(nums) is the count, sum(nums) the total'],
      ['min / max — ең кішісі мен ең үлкені', 'min / max — наименьший и наибольший', 'min / max — the smallest and the largest'],
      ['min(3, 7, 2) — бірнеше аргументпен де болады', 'min(3, 7, 2) — можно и с несколькими аргументами', 'min(3, 7, 2) works with several arguments too'],
      ['key=len — ұзындығы бойынша салыстыру', 'key=len — сравнение по длине', 'key=len compares by length'],
    ], {
      code: "nums = [4, 3, 5, 2, 7, 6]\nprint(len(nums), sum(nums))   # 6 27\nprint(min(nums), max(nums))   # 2 7\nprint(sum(nums) / len(nums))  # 4.5\nprint(max(['apple', 'fig', 'banana'], key=len))  # banana",
      read: [`# Неге?

Бағалар, температура, ұпайлар — бәрі сандар тізімі. Олардан көбіне бір нәрсе керек: неше сан бар, қосындысы қанша, ең кішісі мен ең үлкені қандай, орташасы қанша. Мұны цикл жазбай-ақ дайын функциялар жасайды.

# Қалай?

\`nums\` тізімі үшін (1-сурет):

- **\`len(nums)\`** — элементтер саны;
- **\`sum(nums)\`** — қосындысы; тізімде бір float болса, нәтиже де float;
- **\`min(nums)\`**, **\`max(nums)\`** — ең кішісі мен ең үлкені.

**Орташа мән** — екеуін біріктіріп: \`sum(nums) / len(nums)\`.

\`min\` пен \`max\` тізімсіз, бірнеше аргументпен де жұмыс істейді: \`min(3, 7, 2)\` = 2. Олар жолдарды да салыстырады (әліппе бойынша): \`min('banana')\` = 'a'.

**\`key\`** аргументі неге қарап салыстыру керегін береді: \`max(words, key=len)\` — ең **ұзын** сөз.

# Мысал

\`nums = [4, 3, 5, 2, 7, 6]\`: \`len\` = 6, \`sum\` = 27, \`min\` = 2, \`max\` = 7, орташасы 27 / 6 = 4.5. \`max(['apple', 'fig', 'banana'], key=len)\` = 'banana'.

# Жиі қате

Бос тізімге \`min\` не \`max\` шақыру: \`min([])\` «ValueError: min() iterable argument is empty» береді. Тізім бос болуы мүмкін болса, алдымен \`len\`-ін тексер.`,
        `# Зачем?

Оценки, температура, баллы — всё это списки чисел. Из них чаще всего нужно одно: сколько чисел, какая сумма, какое наименьшее и наибольшее, какое среднее. Это делают встроенные функции без всякого цикла.

# Как?

Для списка \`nums\` (рисунок 1):

- **\`len(nums)\`** — число элементов;
- **\`sum(nums)\`** — сумма; если в списке есть float, результат тоже float;
- **\`min(nums)\`**, **\`max(nums)\`** — наименьший и наибольший.

**Среднее** — сочетание двух: \`sum(nums) / len(nums)\`.

\`min\` и \`max\` работают и без списка, с несколькими аргументами: \`min(3, 7, 2)\` = 2. Они сравнивают и строки (по алфавиту): \`min('banana')\` = 'a'.

Аргумент **\`key\`** задаёт, по чему сравнивать: \`max(words, key=len)\` — самое **длинное** слово.

# Пример

\`nums = [4, 3, 5, 2, 7, 6]\`: \`len\` = 6, \`sum\` = 27, \`min\` = 2, \`max\` = 7, среднее 27 / 6 = 4.5. \`max(['apple', 'fig', 'banana'], key=len)\` = 'banana'.

# Частая ошибка

Вызывать \`min\` или \`max\` для пустого списка: \`min([])\` даёт «ValueError: min() iterable argument is empty». Если список может быть пустым, сначала проверь \`len\`.`,
        `# Why?

Marks, temperatures, scores — they are all lists of numbers. Most often you need one thing from them: how many numbers, their total, the smallest and the largest, the average. Built-in functions do this with no loop.

# How?

For a list \`nums\` (figure 1):

- **\`len(nums)\`** — the number of items;
- **\`sum(nums)\`** — the total; one float in the list makes the result a float;
- **\`min(nums)\`**, **\`max(nums)\`** — the smallest and the largest.

The **average** combines two of them: \`sum(nums) / len(nums)\`.

\`min\` and \`max\` also work without a list, with several arguments: \`min(3, 7, 2)\` is 2. They compare strings too (alphabetically): \`min('banana')\` is 'a'.

The **\`key\`** argument says what to compare by: \`max(words, key=len)\` gives the **longest** word.

# Example

\`nums = [4, 3, 5, 2, 7, 6]\`: \`len\` is 6, \`sum\` 27, \`min\` 2, \`max\` 7, and the average 27 / 6 = 4.5. \`max(['apple', 'fig', 'banana'], key=len)\` is 'banana'.

# Common mistake

Calling \`min\` or \`max\` on an empty list: \`min([])\` raises “ValueError: min() iterable argument is empty”. If the list can be empty, check \`len\` first.`],
      figs: [{ art: 'py-minmax', cap: ['Бір тізім — төрт дайын функция', 'Один список — четыре встроенные функции', 'One list, four built-in functions'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: дайын функциялар', 'Симуляция: встроенные функции', 'Simulation: built-in functions'], [
      ['sorted мен sorted↓ таңда: nums өзгерді ме?', 'Выбери sorted и sorted↓: изменился ли nums?', 'Pick sorted and sorted↓: did nums change?'],
      ['Тізімге бір float (мысалы 2.5) қос та, sum-ды қара.', 'Добавь в список float (например 2.5) и посмотри на sum.', 'Add a float such as 2.5 to the list and look at sum.'],
      ['x-ке 0.5, 1.5, 2.5, 3.5 жазып, round-ты салыстыр.', 'Впиши в x 0.5, 1.5, 2.5, 3.5 и сравни round.', 'Type 0.5, 1.5, 2.5, 3.5 into x and compare round.'],
    ], { kind: 'pybuiltins', list: '4, 3, 5, 2, 7, 6', x: '2.5' }, { notes: ['Симуляция Python-ның өз ережелерімен есептейді (CPython-мен тексерілген). Сұраңыз: «round(-2.5) неге тең?» (Жауабы: −2.)', 'Симуляция считает по правилам самого Python (проверено на CPython). Спросите: «Чему равно round(-2.5)?» (Ответ: −2.)', 'The simulation works by Python’s own rules (checked against CPython). Ask: “What is round(-2.5)?” (Answer: −2.)'] }), 'explain'),
    tag(page('explain', ['Сұрыптау және сандарды оқу', 'Сортировка и чтение чисел', 'Sorting and reading numbers'], [
      ['sorted(nums) — жаңа тізім, nums өзгермейді', 'sorted(nums) — новый список, nums не меняется', 'sorted(nums) is a new list; nums stays'],
      ['reverse=True — кему ретімен', 'reverse=True — по убыванию', 'reverse=True sorts from largest to smallest'],
      ['nums.sort() — тізімнің өзін өзгертеді, None қайтарады', 'nums.sort() — меняет сам список, возвращает None', 'nums.sort() changes the list itself and returns None'],
      ['list(map(int, input().split())) — бір жолдағы сандар', 'list(map(int, input().split())) — числа из одной строки', 'list(map(int, input().split())) reads numbers from one line'],
    ], {
      code: "nums = list(map(int, input().split()))   # 4 3 5 2\nprint(sorted(nums))                # [2, 3, 4, 5]\nprint(sorted(nums, reverse=True))  # [5, 4, 3, 2]\nprint(*sorted(nums))               # 2 3 4 5",
      read: [`# Неге?

Рейтинг, кесте, нәтижелер тізімі — бәрі ретке келтірілген деректер. Сұрыпталған деректе іздеу де, ең жақсы үшеуін табу да оңай. Олимпиада есептерінде сандар көбіне бір жолда, бос орынмен беріледі — оларды оқи білу де керек.

# Қалай?

**\`sorted(nums)\`** сұрыпталған **жаңа** тізім қайтарады, \`nums\` өзгермейді (1-сурет). **\`reverse=True\`** — кему ретімен. **\`key\`** — неге қарап сұрыптау: \`sorted(words, key=len)\` — сөздер ұзындығы бойынша.

Тізімнің өз әдісі **\`nums.sort()\`** басқаша: ол тізімнің **өзін** өзгертеді және **None** қайтарады. Сондықтан \`nums = nums.sort()\` деп жазу — қате: тізім жоғалып, nums = None болады.

**Бір жолдан сандар оқу** (2-сурет): \`input()\` мәтін береді ('4 3 5 2'), \`.split()\` оны бөліктерге бөледі (['4', '3', '5', '2']), \`map(int, …)\` әр бөлікті санға айналдырады, \`list(…)\` тізім жасайды.

# Мысал

\`print(*sorted(nums))\` — жұлдызша тізімнің элементтерін бос орынмен шығарады: \`2 3 4 5\`, жақшасыз және үтірсіз. Олимпиадада жауапты көбіне дәл осылай шығару керек.

# Жиі қате

Сандарды \`int\`-ке айналдырмай сұрыптау: \`sorted(['10', '9', '2'])\` = ['10', '2', '9'], себебі жолдар әріп сияқты, бірінші символ бойынша салыстырылады.`,
        `# Зачем?

Рейтинг, таблица, список результатов — всё это упорядоченные данные. В отсортированных данных легко и искать, и найти трёх лучших. В олимпиадных задачах числа часто даются в одной строке через пробел — их тоже нужно уметь читать.

# Как?

**\`sorted(nums)\`** возвращает **новый** отсортированный список, \`nums\` не меняется (рисунок 1). **\`reverse=True\`** — по убыванию. **\`key\`** — по чему сортировать: \`sorted(words, key=len)\` — слова по длине.

Метод самого списка **\`nums.sort()\`** работает иначе: он меняет **сам** список и возвращает **None**. Поэтому \`nums = nums.sort()\` — ошибка: список пропадёт, nums станет None.

**Чтение чисел из одной строки** (рисунок 2): \`input()\` даёт текст ('4 3 5 2'), \`.split()\` делит его на части (['4', '3', '5', '2']), \`map(int, …)\` превращает каждую часть в число, \`list(…)\` делает список.

# Пример

\`print(*sorted(nums))\` — звёздочка выводит элементы через пробел: \`2 3 4 5\`, без скобок и запятых. На олимпиадах ответ часто нужно выводить именно так.

# Частая ошибка

Сортировать числа, не переведя их в \`int\`: \`sorted(['10', '9', '2'])\` = ['10', '2', '9'], потому что строки сравниваются как слова, по первому символу.`,
        `# Why?

A ranking, a timetable, a results table — they are all ordered data. In sorted data it is easy to search and to find the top three. In olympiad tasks numbers often come on one line separated by spaces, so you need to read them too.

# How?

**\`sorted(nums)\`** returns a **new** sorted list; \`nums\` does not change (figure 1). **\`reverse=True\`** sorts from largest to smallest. **\`key\`** says what to sort by: \`sorted(words, key=len)\` sorts words by length.

The list's own method **\`nums.sort()\`** works differently: it changes the list **itself** and returns **None**. So \`nums = nums.sort()\` is a mistake: the list is lost and nums becomes None.

**Reading numbers from one line** (figure 2): \`input()\` gives text ('4 3 5 2'), \`.split()\` cuts it into pieces (['4', '3', '5', '2']), \`map(int, …)\` turns each piece into a number, and \`list(…)\` makes a list.

# Example

\`print(*sorted(nums))\` — the star prints the items separated by spaces: \`2 3 4 5\`, with no brackets or commas. Olympiad answers often have to be printed exactly like this.

# Common mistake

Sorting numbers without turning them into \`int\`: \`sorted(['10', '9', '2'])\` is ['10', '2', '9'], because strings are compared like words, by their first character.`],
      figs: [{ art: 'py-sorted', cap: ['sorted жаңа тізім береді, sort тізімнің өзін өзгертеді', 'sorted даёт новый список, sort меняет сам список', 'sorted gives a new list, sort changes the list itself'] },
        { art: 'py-read-numbers', cap: ['Мәтін → мәтін бөліктері → сандар', 'Текст → части текста → числа', 'Text → pieces of text → numbers'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: сандар тізімі', 'Запусти сам: список чисел', 'Run it yourself: a list of numbers'], [
      ['Кіріске өз сандарыңды бос орынмен жаз.', 'Впиши свои числа через пробел.', 'Type your own numbers separated by spaces.'],
      ['Орташа мәнді round(…, 1) арқылы шығар.', 'Выведи среднее через round(…, 1).', 'Print the average with round(…, 1).'],
      ['int-ті float-қа ауыстырып, 2.5 санын қос.', 'Замени int на float и добавь число 2.5.', 'Change int to float and add the number 2.5.'],
    ], "nums = list(map(int, input().split()))\nprint('count:', len(nums), ' sum:', sum(nums))\nprint('min:', min(nums), ' max:', max(nums))\nprint('average:', sum(nums) / len(nums))\nprint(*sorted(nums, reverse=True))", '4 3 5 2 7 6',
      ['8 минут (мысал). Сұраңыз: «Кіріс бос болса, қай жол қате береді?» (Жауабы: min — бос тізім.)', '8 минут (пример). Спросите: «Если ввод пустой, какая строка даст ошибку?» (Ответ: min — пустой список.)', '8 minutes (example). Ask: “With an empty input, which line fails?” (Answer: min — the list is empty.)']), 'example'),
    tag(walk(['Шешілген мысал: сіңлімнің қосуы', 'Разобранный пример: сложение для сестрёнки', 'Worked example: my sister’s sum'],
      ['Сіңлің қосуды кішкене сандардан бастағанды жақсы көреді. Мұғалім «4+3+5+2+1» деп береді. Қосылғыштарды өсу ретімен жаз: «1+2+3+4+5».', 'Сестрёнка любит начинать сложение с маленьких чисел. Учитель даёт «4+3+5+2+1». Запиши слагаемые по возрастанию: «1+2+3+4+5».', 'Your little sister likes to add the small numbers first. The teacher gives “4+3+5+2+1”. Write the terms in ascending order: “1+2+3+4+5”.'], [
      ["Бөліктерге бөлеміз: s.split('+') → ['4', '3', '5', '2', '1'].", "Делим на части: s.split('+') → ['4', '3', '5', '2', '1'].", "Cut into pieces: s.split('+') → ['4', '3', '5', '2', '1']."],
      ['Санға айналдырып, сұрыптаймыз: sorted(map(int, …)) → [1, 2, 3, 4, 5]. Мәтін күйінде сұрыптасақ, «10» «2»-ден бұрын тұрып қалар еді.', 'Переводим в числа и сортируем: sorted(map(int, …)) → [1, 2, 3, 4, 5]. В виде текста «10» встало бы раньше «2».', 'Turn into numbers and sort: sorted(map(int, …)) → [1, 2, 3, 4, 5]. As text, “10” would come before “2”.'],
      ["Қайта мәтінге айналдырып, '+' арқылы жалғаймыз: '+'.join(map(str, …)).", "Обратно в текст и склеиваем через '+': '+'.join(map(str, …)).", "Back to text and join with '+': '+'.join(map(str, …))."],
      ['Тексеру: 4+3+5+2+1 → 1+2+3+4+5.', 'Проверка: 4+3+5+2+1 → 1+2+3+4+5.', 'Check: 4+3+5+2+1 → 1+2+3+4+5.'],
    ], same("s = input()\nnums = sorted(map(int, s.split('+')))\nprint('+'.join(map(str, nums)))")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Бағдарлама не шығарады? Тек нәтижені тырнақшасыз жаз.', 'Что выведет программа? Пиши только результат, без кавычек.', 'What does the program print? Type only the result, without quotes.'], [
      { title: same('round'), prompt: ['print(round(2.5))', 'print(round(2.5))', 'print(round(2.5))'], accept: ['2'],
        why: ['Дәл жартысы жұп көршіге: 2.', 'Ровно половина — к чётному: 2.', 'An exact half goes to the even one: 2.'] },
      { title: same('key=len'), prompt: ["print(max('apple', 'fig', 'banana', key=len))", "print(max('apple', 'fig', 'banana', key=len))", "print(max('apple', 'fig', 'banana', key=len))"], accept: ['banana', "'banana'"] },
      { title: ['★ Тізбек', '★ Цепочка', '★ Chain'], prompt: ['print(sum(sorted([5, 1, 4])[1:]) + abs(-3))', 'print(sum(sorted([5, 1, 4])[1:]) + abs(-3))', 'print(sum(sorted([5, 1, 4])[1:]) + abs(-3))'], accept: ['12'],
        why: ['sorted → [1, 4, 5], [1:] → [4, 5], sum = 9, abs(-3) = 3: 9 + 3 = 12.', 'sorted → [1, 4, 5], [1:] → [4, 5], sum = 9, abs(-3) = 3: 9 + 3 = 12.', 'sorted → [1, 4, 5], [1:] → [4, 5], sum is 9, abs(-3) is 3: 9 + 3 = 12.'] },
    ], { notes: ['Жауаптар: 2, banana, 12.', 'Ответы: 2, banana, 12.', 'Answers: 2, banana, 12.'] }), 'practice'),
    tag(pyTask(['L1. Ең кішісі мен ең үлкені', 'L1. Наименьшее и наибольшее', 'L1. Smallest and largest'], ['Бір жолда бос орынмен бөлінген бүтін сандар берілген (кемінде біреуі). Ең кішісін және ең үлкенін бос орынмен шығар.\nМысал: 4 3 5 2 7 6 → 2 7', 'В одной строке через пробел даны целые числа (хотя бы одно). Выведи наименьшее и наибольшее через пробел.\nПример: 4 3 5 2 7 6 → 2 7', 'Whole numbers are given on one line separated by spaces (at least one). Print the smallest and the largest separated by a space.\nExample: 4 3 5 2 7 6 → 2 7'], {
      starter: 'nums = list(map(int, input().split()))\n', points: 2,
      tests: [{ input: '4 3 5 2 7 6', out: '2 7' }, { input: '-5 0 5', out: '-5 5' }, { input: '42', out: '42 42', hidden: true }, { input: '-1 -2 -3', out: '-3 -1', hidden: true }],
      ref: 'nums = list(map(int, input().split()))\nprint(min(nums), max(nums))',
      hints: [['min(nums) және max(nums).', 'min(nums) и max(nums).', 'min(nums) and max(nums).'], ['print(a, b) араларына бос орын қояды.', 'print(a, b) ставит между ними пробел.', 'print(a, b) puts a space between them.']],
    }), 'practice'),
    tag(pyTask(['L2. Сұрыптау', 'L2. Сортировка', 'L2. Sorting'], ['Бірінші жолда n саны, екіншіде n бүтін сан. Оларды өсу ретімен бос орынмен шығар.\nМысал: 6 және 4 3 5 2 7 6 → 2 3 4 5 6 7', 'В первой строке число n, во второй n целых чисел. Выведи их по возрастанию через пробел.\nПример: 6 и 4 3 5 2 7 6 → 2 3 4 5 6 7', 'The first line is n, the second n whole numbers. Print them in ascending order separated by spaces.\nExample: 6 and 4 3 5 2 7 6 → 2 3 4 5 6 7'], {
      starter: 'n = int(input())\nnums = list(map(int, input().split()))\n', points: 3,
      tests: [{ input: '6\n4 3 5 2 7 6', out: '2 3 4 5 6 7' }, { input: '3\n-1 10 0', out: '-1 0 10' }, { input: '1\n5', out: '5', hidden: true }, { input: '5\n2 2 1 1 3', out: '1 1 2 2 3', hidden: true }],
      ref: 'n = int(input())\nnums = list(map(int, input().split()))\nprint(*sorted(nums))',
      hints: [['sorted(nums) — сұрыпталған тізім.', 'sorted(nums) — отсортированный список.', 'sorted(nums) is the sorted list.'], ['Жақшасыз шығару: print(*sorted(nums))', 'Вывод без скобок: print(*sorted(nums))', 'Printing without brackets: print(*sorted(nums))']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Төрешілердің бағасы', 'L3 ★. Оценка судей', 'L3 ★. The judges’ score'], ['Бір жолда кемінде 3 төрешінің бағасы (бүтін сандар). Бір ең үлкен және бір ең кіші бағаны алып тастап, қалғанының орташасын round(…, 1) арқылы шығар.\nМысал: 9 8 10 7 9 → 8.7', 'В одной строке оценки хотя бы 3 судей (целые числа). Убери одну наибольшую и одну наименьшую, выведи среднее остальных через round(…, 1).\nПример: 9 8 10 7 9 → 8.7', 'One line holds the scores of at least 3 judges (whole numbers). Drop one highest and one lowest, then print the average of the rest with round(…, 1).\nExample: 9 8 10 7 9 → 8.7'], {
      starter: 'scores = list(map(int, input().split()))\n', points: 4,
      tests: [{ input: '9 8 10 7 9', out: '8.7' }, { input: '5 5 5', out: '5.0' }, { input: '7 8 9 10', out: '8.5', hidden: true }, { input: '6 7 7 8 10 3', out: '7.0', hidden: true }, { input: '1 8 8 8 9 10', out: '8.2', hidden: true }],
      ref: 'scores = list(map(int, input().split()))\nrest = sum(scores) - min(scores) - max(scores)\nprint(round(rest / (len(scores) - 2), 1))',
      hints: [['Қалғанының қосындысы: sum(scores) - min(scores) - max(scores).', 'Сумма остальных: sum(scores) - min(scores) - max(scores).', 'The rest adds up to sum(scores) - min(scores) - max(scores).'], ['Олардың саны len(scores) - 2. round(…, 1) 8.25-ті 8.2 етеді — бұл Python-ның ережесі.', 'Их количество len(scores) - 2. round(…, 1) превращает 8.25 в 8.2 — это правило Python.', 'There are len(scores) - 2 of them. round(…, 1) makes 8.25 into 8.2 — that is Python’s rule.']],
    }), 'practice'),

    tag(quiz(['Тест: сұрыптау', 'Тест: сортировка', 'Test: sorting'], ['Тізімдегі сандарды сұрыптап, ЖАҢА тізім қайтаратын функция қайсы?', 'Какая функция сортирует числа и возвращает НОВЫЙ список?', 'Which function sorts the numbers and returns a NEW list?'],
      [same('sorted(nums)'), same('nums.sort()'), same('sort(nums)'), same('order(nums)')], 0,
      ['sorted — кіріктірілген функция, жаңа тізім береді. nums.sort() тізімнің өзін өзгертеді. sort() мен order() деген функциялар жоқ.', 'sorted — встроенная функция, даёт новый список. nums.sort() меняет сам список. Функций sort() и order() нет.', 'sorted is a built-in that gives a new list. nums.sort() changes the list itself. There are no functions sort() or order().']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: round', 'Тест: round', 'Test: round'], ['print(round(3.5)) не шығарады?', 'Что выведет print(round(3.5))?', 'What does print(round(3.5)) print?'], [same('3'), same('4'), same('3.5'), same('4.0')], 1,
      ['3.5 дәл ортада, жұп көрші — 4. round(x) бүтін сан қайтарады, 4.0 емес.', '3.5 ровно посередине, чётный сосед — 4. round(x) возвращает целое, а не 4.0.', '3.5 is exactly halfway and the even neighbour is 4. round(x) returns a whole number, not 4.0.']), 'check'),
    tag(quiz(['Тест: sort', 'Тест: sort', 'Test: sort'], ['nums = [3, 1, 2]\nr = nums.sort()\nprint(r)', 'nums = [3, 1, 2]\nr = nums.sort()\nprint(r)', 'nums = [3, 1, 2]\nr = nums.sort()\nprint(r)'], [same('[1, 2, 3]'), same('[3, 1, 2]'), same('None'), same('3')], 2,
      ['sort() тізімнің өзін сұрыптайды, бірақ None қайтарады.', 'sort() сортирует сам список, но возвращает None.', 'sort() sorts the list itself but returns None.']), 'check'),
    reflect(),
  ],
};
