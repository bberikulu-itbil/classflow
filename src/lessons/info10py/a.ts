// 3.1 Python-дағы жолдар: жол — символдар тізбегі, индекс, теріс индекс, кесу, қателер, жолдың өзгермейтіні.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P1: LabLesson = {
  id: 'info10-py-1',
  title: ['3.1 Python-дағы жолдар', '3.1 Строки в Python', '3.1 Strings in Python'],
  summary: ['Жол — символдар тізбегі. Жолды жасау (\', ", """), len(), индекс пен теріс индекс, кесу s[start:stop:step], IndexError мен TypeError, жолдың өзгермейтіні.',
    'Строка — последовательность символов. Создание строки (\', ", """), len(), индекс и отрицательный индекс, срез s[start:stop:step], IndexError и TypeError, неизменяемость строк.',
    'A string is a sequence of characters. Making strings (\', ", """), len(), indices and negative indices, slicing s[start:stop:step], IndexError and TypeError, strings cannot be changed.'],
  objectives: [
    ['Жолдың символын индекс (оң және теріс) бойынша алу', 'Получать символ строки по индексу (положительному и отрицательному)', 'Take a character of a string by its index (positive and negative)'],
    ['Кесу арқылы жолдың бөлігін алу, start пен stop-тың мағынасын түсіндіру', 'Получать часть строки срезом, объяснять смысл start и stop', 'Take part of a string with a slice and explain what start and stop mean'],
    ['Жолды өзгертудің орнына жаңа жол құрастыру', 'Собирать новую строку вместо изменения старой', 'Build a new string instead of changing the old one'],
  ],
  terms: [
    ['string (str)', 'Жол — тырнақшадағы символдар тізбегі', 'Строка — последовательность символов в кавычках', 'A sequence of characters in quotes'],
    ['index', 'Индекс — символдың орны, 0-ден басталады', 'Индекс — место символа, начинается с 0', 'The position of a character, starting at 0'],
    ['slice', 'Кесу — s[start:stop:step], stop кірмейді', 'Срез — s[start:stop:step], stop не входит', 's[start:stop:step]; stop is not included'],
    ['immutable', 'Өзгермейтін — жолдың символын орнында ауыстыруға болмайды', 'Неизменяемый — символ строки нельзя заменить на месте', 'A character of a string cannot be replaced in place'],
  ],
  plan: plan10('3.1', ['9-сыныптан Python негіздерін біледі: айнымалы, print(), input(), if, тізім және оның индексі.', 'Знают основы Python из 9 класса: переменная, print(), input(), if, список и его индекс.', 'They know Python basics from Grade 9: variables, print(), input(), if, lists and list indices.'], {
    aim: ['Барлық оқушылар: s[i] арқылы символды, оның ішінде s[-1] арқылы соңғысын алады. Көпшілігі: s[start:stop] кесуімен жолдың бөлігін алып, stop неге кірмейтінін түсіндіреді. Кейбірі: жолдың k-орындағы символын ауыстырған жаңа жол құрастырады (★).',
      'Все ученики: получают символ через s[i], в том числе последний через s[-1]. Большинство: получают часть строки срезом s[start:stop] и объясняют, почему stop не входит. Некоторые: собирают новую строку, где заменён символ на месте k (★).',
      'All students take a character with s[i], including the last one with s[-1]. Most take part of a string with s[start:stop] and explain why stop is not included. Some build a new string with the character at k replaced (★).'],
    diff: ['L1: бірінші және соңғы символ. L2: жолдың бірінші жартысы (len // 2). L3 (★): k-орындағы символды * белгісіне ауыстыру. Симуляцияда кез келген кесуді қадамдап көруге болады, қиналған оқушыға «Кеңес» ашылады.',
      'L1: первый и последний символ. L2: первая половина строки (len // 2). L3 (★): заменить символ на месте k звёздочкой. В симуляции любой срез можно пройти по шагам, затрудняющемуся открывается «Подсказка».',
      'L1: first and last character. L2: the first half of the string (len // 2). L3 (★): replace the character at k with *. Any slice can be stepped through in the simulation; a student who is stuck opens a hint.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «s[1:4] неге 4-орынды алмайды?» деген ауызша сұрақ.',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: устный вопрос «почему s[1:4] не берёт место 4?».',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: the spoken question “why does s[1:4] not take position 4?”.'],
    d: [['Тізім индексі мен print() туралы екі сұраққа жауап береді', 'Отвечает на два вопроса об индексе списка и print()', 'Answers two questions on list indices and print()'],
      ['Оқулық беттерін оқиды; симуляцияда өз сөзін жазып, индекстер мен кесуді қадамдап көреді', 'Читает страницы учебника; в симуляции вписывает своё слово и проходит индексы и срезы по шагам', 'Reads the textbook pages; in the simulation types a word and steps through indices and slices'],
      ['Мысалды іске қосып өзгертеді, мұғаліммен бірге сөйлемнен «I am happy» бөлігін кесіп алады', 'Запускает и меняет пример, вместе с учителем вырезает «I am happy» из предложения', 'Runs and changes the example; with the teacher cuts “I am happy” out of a sentence'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers on the remote'],
      ['Беттерді түсіндіреді; симуляцияда s[1:4], s[:2], s[::-1] кесулерін көрсетеді', 'Объясняет страницы; в симуляции показывает срезы s[1:4], s[:2], s[::-1]', 'Explains the pages; shows the slices s[1:4], s[:2], s[::-1] in the simulation'],
      ['Мысалды тақтада іске қосады, s[3] = \'x\' қатесін әдейі көрсетеді', 'Запускает пример на доске, нарочно показывает ошибку s[3] = \'x\'', 'Runs the example on the board and shows the s[3] = \'x\' error on purpose'],
      ['Пульттен бақылайды; жасырын тестте құлаған оқушыға бір әріпті жолды ойлауды ұсынады', 'Следит на пульте; ученику, упавшему на скрытом тесте, предлагает подумать о строке из одной буквы', 'Watches the remote; a student failing a hidden test is asked to think of a one-letter string'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.1 Python-дағы жолдар', '3.1 Строки в Python', '3.1 Strings in Python'], 'py-string-boxes'),
    tag(quiz(['Қайталау: тізім индексі', 'Повторение: индекс списка', 'Review: list index'], ['a = [10, 20, 30]. a[1] неге тең?', 'a = [10, 20, 30]. Чему равно a[1]?', 'a = [10, 20, 30]. What is a[1]?'],
      [same('10'), same('20'), same('30'), same('IndexError')], 1,
      ['Индекс 0-ден басталады: a[0] = 10, a[1] = 20. Жолдарда да дәл солай.', 'Индекс начинается с 0: a[0] = 10, a[1] = 20. Со строками так же.', 'Indices start at 0: a[0] = 10, a[1] = 20. Strings work the same way.']), 'warmup',
      ['5 минут. Сұраңыз: «Жол да тізім сияқты ма?» (Жауабы: иә, символдар тізбегі, бірақ өзгертуге болмайды.)', '5 минут. Спросите: «Строка тоже похожа на список?» (Ответ: да, это последовательность символов, но менять её нельзя.)', '5 minutes. Ask: “Is a string like a list too?” (Answer: yes, a sequence of characters, but it cannot be changed.)']),
    tag(quiz(['Қайталау: шығару', 'Повторение: вывод', 'Review: output'], ["print('7' + '3') не шығарады?", "Что выведет print('7' + '3')?", "What does print('7' + '3') print?"],
      [same('10'), same('73'), same('7 3'), same('TypeError')], 1,
      ['Тырнақшадағы 7 мен 3 — сан емес, мәтін. Мәтіндер қосылса, жалғасады: 73.', '7 и 3 в кавычках — не числа, а текст. Текст при сложении склеивается: 73.', 'The 7 and 3 in quotes are text, not numbers. Adding text joins it: 73.']), 'warmup'),

    tag(page('explain', ['Жол — символдар тізбегі', 'Строка — последовательность символов', 'A string is a sequence of characters'], [
      ['Жол тырнақшада: \'…\', "…" немесе """…"""', 'Строка в кавычках: \'…\', "…" или """…"""', 'A string is in quotes: \'…\', "…" or """…"""'],
      ['len(s) — символдар саны', 'len(s) — число символов', 'len(s) is the number of characters'],
      ['Бос орын да — символ', 'Пробел — тоже символ', 'A space is a character too'],
      ['Компьютер символды сан (код) ретінде сақтайды', 'Компьютер хранит символ как число (код)', 'The computer keeps a character as a number (its code)'],
    ], {
      code: "a = 'Hello'\nb = \"It's mine\"\nc = \"\"\"Line one\nLine two\"\"\"\nprint(len(a))   # 5",
      read: [`# Неге?

Бағдарламалар сандармен қатар мәтінмен көп жұмыс істейді: аты-жөн, хабарлама, сайт мекенжайы, файлдың аты. Python-да мәтін **жол** (строка, string, \`str\`) деп аталады.

# Қалай?

Жол — **символдар тізбегі**. Символ — бір әріп, цифр, бос орын не тыныс белгісі. 2-тарауда көргеніміздей, компьютер әр символды сан ретінде (Unicode коды) сақтайды, ал экранға оның суретін шығарады.

Жол тырнақшаның ішіне жазылады (1-сурет):

- \`'Hello'\` — дара тырнақша;
- \`"It's mine"\` — қос тырнақша: ішінде апостроф болса ыңғайлы;
- \`"""…"""\` — үш тырнақша: бірнеше жолды мәтін.

\`len(s)\` функциясы жолдағы символдар санын береді. Бос орын, нүкте, үтір де саналады: \`len('Hi, Ann')\` = 7.

# Мысал

\`name = 'Aigerim'\` деп жазсақ, \`name\` айнымалысында 7 символдан тұратын жол сақталады. \`print(name)\` оны тырнақшасыз шығарады: Aigerim. Тырнақшадағы сан да жол болып саналады: \`'2026'\` — 4 символдан тұратын мәтін, онымен арифметика жасалмайды.

# Жиі қате

Тырнақшаны жаппау немесе екі түрлі тырнақшаны араластыру: \`'Hello"\`. Python «SyntaxError: unterminated string literal» деп хабарлайды. Ашқан тырнақшаңмен жап.`,
        `# Зачем?

Программы работают не только с числами, но и с текстом: имя, сообщение, адрес сайта, имя файла. В Python текст называется **строкой** (string, \`str\`).

# Как?

Строка — **последовательность символов**. Символ — одна буква, цифра, пробел или знак препинания. Как мы видели в главе 2, компьютер хранит каждый символ как число (код Unicode), а на экран выводит его изображение.

Строку пишут в кавычках (рисунок 1):

- \`'Hello'\` — одинарные кавычки;
- \`"It's mine"\` — двойные: удобно, если внутри апостроф;
- \`"""…"""\` — тройные: текст из нескольких строк.

Функция \`len(s)\` возвращает число символов в строке. Пробел, точка, запятая тоже считаются: \`len('Hi, Ann')\` = 7.

# Пример

Если написать \`name = 'Aigerim'\`, в переменной \`name\` хранится строка из 7 символов. \`print(name)\` выведет её без кавычек: Aigerim. Число в кавычках — тоже строка: \`'2026'\` — текст из 4 символов, с ним нельзя считать.

# Частая ошибка

Не закрыть кавычку или смешать разные: \`'Hello"\`. Python сообщит «SyntaxError: unterminated string literal». Закрывай той же кавычкой, что открыл.`,
        `# Why?

Programs work with text as much as with numbers: names, messages, website addresses, file names. In Python, text is called a **string** (\`str\`).

# How?

A string is a **sequence of characters**. A character is one letter, digit, space or punctuation mark. As we saw in chapter 2, the computer stores every character as a number (its Unicode code) and shows its picture on the screen.

A string is written in quotes (figure 1):

- \`'Hello'\` — single quotes;
- \`"It's mine"\` — double quotes: handy when there is an apostrophe inside;
- \`"""…"""\` — triple quotes: text over several lines.

The function \`len(s)\` gives the number of characters. Spaces, dots and commas count too: \`len('Hi, Ann')\` is 7.

# Example

After \`name = 'Aigerim'\` the variable \`name\` holds a string of 7 characters. \`print(name)\` prints it without the quotes: Aigerim. A number in quotes is a string as well: \`'2026'\` is a text of 4 characters, not something to do arithmetic with.

# Common mistake

Not closing a quote, or mixing two kinds: \`'Hello"\`. Python reports “SyntaxError: unterminated string literal”. Close with the same quote you opened.`],
      figs: [{ art: 'py-quotes', cap: ['Жолды жазудың үш тәсілі', 'Три способа записать строку', 'Three ways to write a string'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «len(\'Hi, Ann\') неге 7, ал 5 емес?» (Жауабы: үтір мен бос орын да символ.)', '10 минут: три страницы и симуляция. Спросите: «Почему len(\'Hi, Ann\') равно 7, а не 5?» (Ответ: запятая и пробел — тоже символы.)', '10 minutes: three pages and the simulation. Ask: “Why is len(\'Hi, Ann\') 7, not 5?” (Answer: the comma and the space are characters too.)'],
    }), 'explain'),
    tag(page('explain', ['Индекс және кесу', 'Индекс и срез', 'Index and slice'], [
      ['s[0] — бірінші, s[-1] — соңғы символ', 's[0] — первый, s[-1] — последний символ', 's[0] is the first, s[-1] the last character'],
      ['s[start:stop] — stop кірмейді', 's[start:stop] — stop не входит', 's[start:stop] — stop is not included'],
      ['Бос start = 0, бос stop = соңына дейін', 'Пустой start = 0, пустой stop = до конца', 'Empty start = 0, empty stop = to the end'],
      ['s[::-1] — жол кері ретпен', 's[::-1] — строка задом наперёд', 's[::-1] is the string reversed'],
    ], {
      code: "s = 'PYTHON'\nprint(s[0], s[-1])   # P N\nprint(s[1:4])        # YTH\nprint(s[:2], s[3:])  # PY HON\nprint(s[::-1])       # NOHTYP",
      read: [`# Неге?

Көбіне жолдың бәрі емес, бір бөлігі керек: аты-жөннің бас әрпі, күннің жылы, файлдың кеңейтімі. Жолдың кез келген символын не бөлігін **индекс** арқылы аламыз.

# Қалай?

Әр символдың өз нөмірі бар (1-сурет). Нөмірлеу **0-ден** басталады: \`s[0]\` — бірінші символ. **Теріс индекс** соңынан санайды: \`s[-1]\` — соңғы, \`s[-2]\` — соңғысының алдындағы.

**Кесу** (срез, slice) бірнеше символды алады: \`s[start:stop]\` (2-сурет). Ережесі: **start кіреді, stop кірмейді**. Сондықтан \`s[1:4]\` 1, 2, 3-орындарды алады, яғни 4 − 1 = 3 символ.

- start жазылмаса — басынан: \`s[:2]\`;
- stop жазылмаса — соңына дейін: \`s[3:]\`;
- үшінші сан — **қадам**: \`s[::2]\` әр екінші символ, \`s[::-1]\` кері ретпен.

# Мысал

\`s = 'Kazakhstan'\` үшін: \`s[-3:]\` = 'tan' (соңғы үш символ), \`s[2:5]\` = 'zak', \`s[::2]\` = 'Kzksa'. Кесу ешқашан қате бермейді: шектен шыққан \`s[5:100]\` жай ғана жолдың соңына дейін алады.

# Жиі қате

Соңғы символды \`s[len(s)]\` деп алу. Ұзындығы 6 жолдың соңғы индексі — 5, ал \`s[6]\` IndexError береді. Соңғы символды \`s[-1]\` деп ал.`,
        `# Зачем?

Часто нужна не вся строка, а её часть: первая буква имени, год из даты, расширение файла. Любой символ или часть строки берут по **индексу**.

# Как?

У каждого символа свой номер (рисунок 1). Нумерация начинается с **0**: \`s[0]\` — первый символ. **Отрицательный индекс** считает с конца: \`s[-1]\` — последний, \`s[-2]\` — предпоследний.

**Срез** (slice) берёт несколько символов: \`s[start:stop]\` (рисунок 2). Правило: **start входит, stop не входит**. Поэтому \`s[1:4]\` берёт места 1, 2, 3, то есть 4 − 1 = 3 символа.

- нет start — с начала: \`s[:2]\`;
- нет stop — до конца: \`s[3:]\`;
- третье число — **шаг**: \`s[::2]\` каждый второй символ, \`s[::-1]\` задом наперёд.

# Пример

Для \`s = 'Kazakhstan'\`: \`s[-3:]\` = 'tan' (три последних символа), \`s[2:5]\` = 'zak', \`s[::2]\` = 'Kzksa'. Срез никогда не даёт ошибку: \`s[5:100]\` за пределами просто возьмёт до конца строки.

# Частая ошибка

Брать последний символ как \`s[len(s)]\`. У строки длины 6 последний индекс 5, а \`s[6]\` даёт IndexError. Последний символ — это \`s[-1]\`.`,
        `# Why?

Often you need only part of a string: the first letter of a name, the year in a date, a file's extension. Any character or part of a string is taken by its **index**.

# How?

Every character has its own number (figure 1). Numbering starts at **0**: \`s[0]\` is the first character. A **negative index** counts from the end: \`s[-1]\` is the last, \`s[-2]\` the one before it.

A **slice** takes several characters: \`s[start:stop]\` (figure 2). The rule: **start is in, stop is out**. So \`s[1:4]\` takes positions 1, 2 and 3, that is 4 − 1 = 3 characters.

- no start: from the beginning, \`s[:2]\`;
- no stop: to the end, \`s[3:]\`;
- a third number is the **step**: \`s[::2]\` every second character, \`s[::-1]\` reversed.

# Example

For \`s = 'Kazakhstan'\`: \`s[-3:]\` is 'tan' (the last three), \`s[2:5]\` is 'zak', \`s[::2]\` is 'Kzksa'. A slice never raises an error: \`s[5:100]\`, past the end, simply takes everything up to the end.

# Common mistake

Taking the last character as \`s[len(s)]\`. In a string of length 6 the last index is 5, and \`s[6]\` raises IndexError. The last character is \`s[-1]\`.`],
      figs: [{ art: 'py-string-boxes', cap: ['Оң индекс басынан, теріс индекс соңынан', 'Положительный индекс с начала, отрицательный с конца', 'Positive indices from the start, negative from the end'] },
        { art: 'py-slice', cap: ['Кесуде start кіреді, stop кірмейді', 'В срезе start входит, stop не входит', 'In a slice start is in, stop is out'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: индекс пен кесу', 'Симуляция: индекс и срез', 'Simulation: index and slice'], [
      ['Өз сөзіңді жаз да, s[i] қойындысында теріс индексті байқап көр.', 'Впиши своё слово и попробуй отрицательный индекс во вкладке s[i].', 'Type your own word and try a negative index on the s[i] tab.'],
      ['Кесуде «Қадам» бас: символдар қай ретпен алынады?', 'В срезе нажимай «Шаг»: в каком порядке берутся символы?', 'In a slice press “Step”: in what order are characters taken?'],
      ['step = -1 қойып, start пен stop-ты бос қалдыр.', 'Поставь step = -1, а start и stop оставь пустыми.', 'Set step = -1 and leave start and stop empty.'],
    ], { kind: 'pyindex', s: 'PROGRAMMING' }, { notes: ['Сыныптан сұраңыз: «s[3:-3] не береді?» (Жауабы: GRAMM.) Сосын симуляцияда тексеріңіз.', 'Спросите класс: «Что даст s[3:-3]?» (Ответ: GRAMM.) Затем проверьте в симуляции.', 'Ask the class: “What does s[3:-3] give?” (Answer: GRAMM.) Then check it in the simulation.'] }), 'explain'),
    tag(page('explain', ['Қателер және өзгермейтін жол', 'Ошибки и неизменяемая строка', 'Errors and the unchangeable string'], [
      ['Шектен тыс индекс → IndexError', 'Индекс за пределами → IndexError', 'An index out of range → IndexError'],
      ['Индекс бүтін сан болуы керек → TypeError', 'Индекс должен быть целым → TypeError', 'An index must be a whole number → TypeError'],
      ['s[3] = \'x\' → TypeError: жолды өзгертуге болмайды', 's[3] = \'x\' → TypeError: строку менять нельзя', 's[3] = \'x\' → TypeError: a string cannot be changed'],
      ['Жаңа жол құрастыр: s[:3] + \'x\' + s[4:]', 'Собери новую строку: s[:3] + \'x\' + s[4:]', 'Build a new one: s[:3] + \'x\' + s[4:]'],
    ], {
      code: "text = 'abcdefg'\n# text[3] = 'x'   # TypeError\ntext = text[:3] + 'x' + text[4:]\nprint(text)       # abcxefg",
      read: [`# Неге?

Бағдарлама қате берсе, оның хабарын оқи білу маңызды: хабардың өзі қатенің себебін айтады. Жолдармен жұмыста екі қате жиі кездеседі.

# Қалай?

- **IndexError: string index out of range** — жолда мұндай орын жоқ. Ұзындығы 5 жолдың индекстері 0…4 және −5…−1 ғана.
- **TypeError: string indices must be integers** — индекс бүтін сан емес, мысалы \`s[1.5]\` немесе \`s['2']\`.

Үшінші ереже маңыздырақ: жол **өзгермейтін** (immutable). \`text[3] = 'x'\` деп жазсақ, Python «TypeError: 'str' object does not support item assignment» дейді (1-сурет). Жолдың символын «орнында» ауыстыруға болмайды.

Онда не істейміз? **Жаңа жол құрастырамыз**: керек бөліктерді кесіп алып, \`+\` арқылы жалғаймыз да, нәтижені айнымалыға қайта жазамыз.

# Мысал

\`text = 'abcdefg'\` жолының 3-орнындағы d әрпін x-ке ауыстыру: \`text = text[:3] + 'x' + text[4:]\`. \`text[:3]\` = 'abc', \`text[4:]\` = 'efg', нәтижесі 'abcxefg'.

# Жиі қате

Әдісті не кесуді шақырып, нәтижені сақтамау: \`text[:3] + 'x'\` деп жазып қою жеткіліксіз, жаңа жолды \`text = …\` деп айнымалыға жазу керек.`,
        `# Зачем?

Когда программа выдаёт ошибку, важно уметь читать её сообщение: оно само называет причину. При работе со строками часто встречаются две ошибки.

# Как?

- **IndexError: string index out of range** — такого места в строке нет. У строки длины 5 индексы только 0…4 и −5…−1.
- **TypeError: string indices must be integers** — индекс не целое число, например \`s[1.5]\` или \`s['2']\`.

Третье правило важнее: строка **неизменяемая** (immutable). Если написать \`text[3] = 'x'\`, Python скажет «TypeError: 'str' object does not support item assignment» (рисунок 1). Символ строки нельзя заменить «на месте».

Что делать? **Собрать новую строку**: вырезать нужные части, склеить их через \`+\` и записать результат обратно в переменную.

# Пример

Заменить букву d на месте 3 в \`text = 'abcdefg'\`: \`text = text[:3] + 'x' + text[4:]\`. \`text[:3]\` = 'abc', \`text[4:]\` = 'efg', результат 'abcxefg'.

# Частая ошибка

Вызвать срез и не сохранить результат: мало написать \`text[:3] + 'x'\`, новую строку нужно записать в переменную: \`text = …\`.`,
        `# Why?

When a program fails, it matters to read its message: the message itself names the cause. Two errors come up often with strings.

# How?

- **IndexError: string index out of range** — the string has no such position. A string of length 5 has only indices 0…4 and −5…−1.
- **TypeError: string indices must be integers** — the index is not a whole number, for example \`s[1.5]\` or \`s['2']\`.

The third rule matters more: a string is **immutable**. Writing \`text[3] = 'x'\` makes Python say “TypeError: 'str' object does not support item assignment” (figure 1). A character of a string cannot be replaced in place.

What then? **Build a new string**: cut out the parts you need, join them with \`+\` and store the result back in the variable.

# Example

To replace the d at position 3 in \`text = 'abcdefg'\`: \`text = text[:3] + 'x' + text[4:]\`. \`text[:3]\` is 'abc', \`text[4:]\` is 'efg', the result is 'abcxefg'.

# Common mistake

Making a slice and not keeping the result: writing \`text[:3] + 'x'\` alone is not enough; store the new string in a variable with \`text = …\`.`],
      figs: [{ art: 'py-immutable', cap: ['Жолды өзгертпейміз — жаңасын құрастырамыз', 'Строку не меняем — собираем новую', 'We do not change a string, we build a new one'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: индекстер', 'Запусти сам: индексы', 'Run it yourself: indices'], [
      ['Кіріске өз сөзіңді жаз да, «Іске қосу» бас.', 'Впиши своё слово во ввод и нажми «Запустить».', 'Type your own word as the input and press “Run”.'],
      ['print(s[len(s)]) жолын қосып, қатені оқы.', 'Добавь строку print(s[len(s)]) и прочитай ошибку.', 'Add the line print(s[len(s)]) and read the error.'],
      ['Ортаңғы символды шығаратын жол жаз.', 'Допиши строку, выводящую средний символ.', 'Write a line that prints the middle character.'],
    ], "s = input()\nprint('length:', len(s))\nprint('first:', s[0], ' last:', s[-1])\nprint('first three:', s[:3])\nprint('reversed:', s[::-1])", 'Kazakhstan',
      ['8 минут (мысал). Ортаңғы символ: s[len(s) // 2]. Сұраңыз: «Ұзындығы жұп болса, қай символ шығады?»', '8 минут (пример). Средний символ: s[len(s) // 2]. Спросите: «Какой символ выйдет, если длина чётная?»', '8 minutes (example). Middle character: s[len(s) // 2]. Ask: “Which character comes out when the length is even?”']), 'example'),
    tag(walk(['Шешілген мысал: сөйлемнен бөлік кесу', 'Разобранный пример: вырезать часть предложения', 'Worked example: cutting part of a sentence'],
      ['s = "Hello world. I am happy to learn strings!" жолынан тек "I am happy" бөлігін шығар.', 'Из строки s = "Hello world. I am happy to learn strings!" выведи только "I am happy".', 'From s = "Hello world. I am happy to learn strings!" print only "I am happy".'], [
      ['Бөліктің басын табамыз: s.find("I") = 13 (немесе санаймыз: "Hello world. " — 13 символ).', 'Находим начало: s.find("I") = 13 (или считаем: "Hello world. " — 13 символов).', 'Find where it starts: s.find("I") is 13 (or count: "Hello world. " has 13 characters).'],
      ['"I am happy" ұзындығы 10, сондықтан stop = 13 + 10 = 23.', 'Длина "I am happy" — 10, значит stop = 13 + 10 = 23.', '"I am happy" is 10 long, so stop = 13 + 10 = 23.'],
      ['stop кірмейді, сондықтан s[13:23] дәл 13…22-орындарды алады.', 'stop не входит, поэтому s[13:23] берёт ровно места 13…22.', 'stop is not included, so s[13:23] takes exactly positions 13 to 22.'],
      ['Тексеру: print(s[13:23]) → I am happy.', 'Проверка: print(s[13:23]) → I am happy.', 'Check: print(s[13:23]) → I am happy.'],
    ], same("start = s.find('I')\nprint(s[start:start + 10])")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ["s = 'ABCDE'. Нәтижені тырнақшасыз жаз.", "s = 'ABCDE'. Пиши результат без кавычек.", "s = 'ABCDE'. Type the result without quotes."], [
      { title: same('s[2]'), prompt: ['print(s[2]) не шығарады?', 'Что выведет print(s[2])?', 'What does print(s[2]) print?'], accept: ['C', "'C'"] },
      { title: same('s[-2]'), prompt: ['print(s[-2]) не шығарады?', 'Что выведет print(s[-2])?', 'What does print(s[-2]) print?'], accept: ['D', "'D'"],
        why: ['−2 соңынан екінші: 5 + (−2) = 3-орын, ол D.', '−2 — второй с конца: место 5 + (−2) = 3, это D.', '−2 is second from the end: position 5 + (−2) = 3, which is D.'] },
      { title: ['★ Кесу', '★ Срез', '★ Slice'], prompt: ['print(s[1:4] + s[::-1][:2]) не шығарады?', 'Что выведет print(s[1:4] + s[::-1][:2])?', 'What does print(s[1:4] + s[::-1][:2]) print?'], accept: ['BCDED', "'BCDED'"],
        why: ["s[1:4] = 'BCD', s[::-1] = 'EDCBA', оның [:2] = 'ED'. Барлығы: BCDED.", "s[1:4] = 'BCD', s[::-1] = 'EDCBA', его [:2] = 'ED'. Итого: BCDED.", "s[1:4] is 'BCD', s[::-1] is 'EDCBA', and its [:2] is 'ED'. Together: BCDED."] },
    ], { notes: ['15 минут өздік жұмыстың басы. Жауаптар: C, D, BCDED.', 'Начало самостоятельной работы (15 минут). Ответы: C, D, BCDED.', 'Start of the 15-minute practice. Answers: C, D, BCDED.'] }), 'practice'),
    tag(pyTask(['L1. Бірінші және соңғы', 'L1. Первый и последний', 'L1. First and last'], ['Бір жол берілген (кемінде 1 символ). Оның бірінші және соңғы символын бос орынмен шығар.\nМысал: Python → P n', 'Дана строка (хотя бы 1 символ). Выведи её первый и последний символ через пробел.\nПример: Python → P n', 'A string is given (at least 1 character). Print its first and last character separated by a space.\nExample: Python → P n'], {
      starter: 's = input()\n', points: 2,
      tests: [{ input: 'Python', out: 'P n' }, { input: 'a', out: 'a a' }, { input: 'Hello World', out: 'H d', hidden: true }],
      ref: 's = input()\nprint(s[0], s[-1])',
      hints: [['Бірінші — s[0].', 'Первый — s[0].', 'The first is s[0].'], ['Соңғы — s[-1]. print(a, b) араларына бос орын қояды.', 'Последний — s[-1]. print(a, b) ставит между ними пробел.', 'The last is s[-1]. print(a, b) puts a space between them.']],
    }), 'practice'),
    tag(pyTask(['L2. Бірінші жартысы', 'L2. Первая половина', 'L2. First half'], ['Жол берілген. Оның бірінші жартысын шығар: ұзындығы тақ болса, ортаңғы символ кірмейді.\nМысал: HelloThere → Hello;  abc → a', 'Дана строка. Выведи её первую половину; при нечётной длине средний символ не входит.\nПример: HelloThere → Hello;  abc → a', 'A string is given. Print its first half; with an odd length the middle character is not included.\nExample: HelloThere → Hello;  abc → a'], {
      starter: 's = input()\n', points: 3,
      tests: [{ input: 'HelloThere', out: 'Hello' }, { input: 'abc', out: 'a' }, { input: 'ab', out: 'a', hidden: true }, { input: 'Programming', out: 'Progr', hidden: true }],
      ref: 's = input()\nprint(s[:len(s) // 2])',
      hints: [['Жартысының ұзындығы: len(s) // 2 (бүтін бөлу).', 'Длина половины: len(s) // 2 (целое деление).', 'The half length is len(s) // 2 (whole division).'], ['Басынан кесу: s[:…]', 'Срез с начала: s[:…]', 'A slice from the start: s[:…]']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Жұлдызша', 'L3 ★. Звёздочка', 'L3 ★. Star'], ['Бірінші жолда мәтін s, екінші жолда сан k (0 ≤ k < len(s)). s-тің k-орнындағы символы * белгісіне ауыстырылған жолды шығар.\nМысал: abcdefg және 3 → abc*efg', 'В первой строке текст s, во второй число k (0 ≤ k < len(s)). Выведи s, где символ на месте k заменён на *.\nПример: abcdefg и 3 → abc*efg', 'The first line is a text s, the second a number k (0 ≤ k < len(s)). Print s with the character at k replaced by *.\nExample: abcdefg and 3 → abc*efg'], {
      starter: 's = input()\nk = int(input())\n', points: 4,
      tests: [{ input: 'abcdefg\n3', out: 'abc*efg' }, { input: 'Python\n0', out: '*ython' }, { input: 'Python\n5', out: 'Pytho*', hidden: true }, { input: 'a b c\n1', out: 'a*b c', hidden: true }],
      ref: "s = input()\nk = int(input())\nprint(s[:k] + '*' + s[k + 1:])",
      hints: [['s[k] = \'*\' жұмыс істемейді: жол өзгермейді.', 's[k] = \'*\' не сработает: строка неизменяемая.', 's[k] = \'*\' will not work: strings cannot be changed.'], ['k-ға дейінгі бөлік + \'*\' + k-дан кейінгі бөлік.', 'Часть до k + \'*\' + часть после k.', 'The part before k + \'*\' + the part after k.']],
    }), 'practice'),

    tag(quiz(['Тест: кесу', 'Тест: срез', 'Test: slice'], ["my_string = 'ABCDE'. Қайсысы CDE шығарады?", "my_string = 'ABCDE'. Что выводит CDE?", "my_string = 'ABCDE'. Which one prints CDE?"],
      [same('print(my_string[3:])'), same('print(my_string[2:])'), same('print(my_string[3:5])'), same('print(my_string[2:4])')], 1,
      ['C 2-орында тұр, ал соңына дейін алу үшін stop жазылмайды: [2:].', 'C стоит на месте 2, а чтобы взять до конца, stop не пишут: [2:].', 'C is at position 2, and to take everything to the end you leave stop out: [2:].']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: ұзындық', 'Тест: длина', 'Test: length'], ["len('Hello world') неге тең?", "Чему равно len('Hello world')?", "What is len('Hello world')?"], [same('10'), same('11'), same('2'), same('12')], 1,
      ['5 + 1 (бос орын) + 5 = 11. Бос орын да символ.', '5 + 1 (пробел) + 5 = 11. Пробел — тоже символ.', '5 + 1 (the space) + 5 = 11. A space is a character too.']), 'check'),
    tag(quiz(['Тест: өзгерту', 'Тест: изменение', 'Test: changing'], ["s = 'cat'; s[0] = 'b' не болады?", "s = 'cat'; s[0] = 'b' — что будет?", "s = 'cat'; s[0] = 'b' — what happens?"], [
      ["s 'bat' болады", "s станет 'bat'", "s becomes 'bat'"], same('TypeError'), same('IndexError'), ["s 'b' болады", "s станет 'b'", "s becomes 'b'"]], 1,
      ["Жол өзгермейді: TypeError. Дұрысы: s = 'b' + s[1:].", "Строка неизменяемая: TypeError. Правильно: s = 'b' + s[1:].", "Strings cannot be changed: TypeError. The right way: s = 'b' + s[1:]."]), 'check'),
    reflect(),
  ],
};
