// 3.2 Жол әдістері 1: +, *, len, in; upper, lower, capitalize; find, rfind, startswith.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P2: LabLesson = {
  id: 'info10-py-2',
  title: ['3.2 Жол әдістері 1', '3.2 Методы строк 1', '3.2 String methods 1'],
  summary: ['Жолдарға амалдар: қосу (+), қайталау (*), len(), in. Әдіс деген не, оны қалай шақырады. Регистр: upper(), lower(), capitalize(). Іздеу: find(), rfind(), startswith().',
    'Операции со строками: сложение (+), повторение (*), len(), in. Что такое метод и как его вызвать. Регистр: upper(), lower(), capitalize(). Поиск: find(), rfind(), startswith().',
    'Operations on strings: joining (+), repeating (*), len(), in. What a method is and how to call it. Case: upper(), lower(), capitalize(). Searching: find(), rfind(), startswith().'],
  objectives: [
    ['Жолдарды + және * арқылы құрастыру, ұзындығын len() арқылы табу', 'Собирать строки через + и *, находить длину через len()', 'Build strings with + and * and find their length with len()'],
    ['upper, lower, capitalize әдістерімен регистрді өзгертіп, нәтижені айнымалыға сақтау', 'Менять регистр методами upper, lower, capitalize и сохранять результат в переменную', 'Change case with upper, lower and capitalize and keep the result in a variable'],
    ['find және startswith арқылы мәтіннен іздеу, −1 мен False мағынасын түсіндіру', 'Искать в тексте через find и startswith, объяснять смысл −1 и False', 'Search a text with find and startswith and explain what −1 and False mean'],
  ],
  terms: [
    ['method', 'Әдіс — жолға нүкте арқылы шақырылатын функция: s.upper()', 'Метод — функция, вызываемая у строки через точку: s.upper()', 'A function called on a string with a dot: s.upper()'],
    ['concatenation', 'Конкатенация — жолдарды + арқылы жалғау', 'Конкатенация — склеивание строк через +', 'Joining strings with +'],
    ['find()', 'Ішкі жолдың бірінші орны, табылмаса −1', 'Первое место подстроки, если нет — −1', 'The first position of a substring, −1 if absent'],
    ['boolean', 'Логикалық мән: True немесе False', 'Логическое значение: True или False', 'A truth value: True or False'],
  ],
  plan: plan10('3.2', ['Жолды, индексті, кесуді және жолдың өзгермейтінін біледі (3.1).', 'Знают строку, индекс, срез и неизменяемость строки (3.1).', 'They know strings, indices, slices and that strings cannot be changed (3.1).'], {
    aim: ['Барлық оқушылар: жолдарды + арқылы жалғап, upper() және capitalize() әдістерін шақырады. Көпшілігі: find() арқылы сөздің орнын тауып, −1 нәтижесін түсіндіреді; екі жолдың ұзындығын салыстырып құрастырады. Кейбірі: сөздің екінші кездесуін табады (★).',
      'Все ученики: склеивают строки через + и вызывают методы upper() и capitalize(). Большинство: находят место слова через find() и объясняют результат −1; собирают строку, сравнив длины двух строк. Некоторые: находят второе вхождение слова (★).',
      'All students join strings with + and call upper() and capitalize(). Most find a word with find() and explain the result −1; build a string by comparing two lengths. Some find the second occurrence of a word (★).'],
    diff: ['L1: аты мен тегін бас әріппен жазу. L2: short + long + short. L3 (★): сөздің екінші кездесуі (find-тың екінші аргументі). Әдістер симуляциясында әр әдісті өз сөзіңмен көруге болады, «Кеңес» ашылады.',
      'L1: имя и фамилия с заглавной. L2: short + long + short. L3 (★): второе вхождение слова (второй аргумент find). В симуляции методов каждый метод можно попробовать на своём слове, открывается «Подсказка».',
      'L1: name and surname with capitals. L2: short + long + short. L3 (★): the second occurrence of a word (find’s second argument). Every method can be tried on your own word in the methods simulation; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай. Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «s.upper() шақырылған соң s неге өзгермеді?»',
      'Задачи с кодом: 2 + 3 + 4 балла. Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «почему s не изменилась после s.upper()?»',
      'Code tasks: 2 + 3 + 4 points. Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “why did s not change after s.upper()?”'],
    d: [['Кесу мен индекс туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о срезе и индексе', 'Answers two questions on slices and indices'],
      ['Беттерді оқиды; симуляцияда әр әдісті өз сөзімен шақырып, s өзгермегенін байқайды', 'Читает страницы; в симуляции вызывает каждый метод на своём слове и замечает, что s не меняется', 'Reads the pages; in the simulation calls every method on a word and notices that s does not change'],
      ['Мысалды іске қосып өзгертеді, мұғаліммен аты-жөнді түзету есебін талдайды', 'Запускает и меняет пример, с учителем разбирает задачу об исправлении имени', 'Runs and changes the example; works through the name-fixing task with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Әдіс шақыруын (s . әдіс ( аргумент )) тақтада бөлшектеп көрсетеді', 'Разбирает на доске вызов метода (s . метод ( аргумент ))', 'Takes apart a method call on the board (s . method ( argument ))'],
      ['Мысалды тақтада басқа есіммен іске қосады', 'Запускает пример на доске с другим именем', 'Runs the example on the board with another name'],
      ['Пульттен бақылайды; −1 алған оқушыдан регистрді тексеруді сұрайды', 'Следит на пульте; ученика с −1 просит проверить регистр', 'Watches the remote; asks a student who got −1 to check the letter case'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.2 Жол әдістері 1', '3.2 Методы строк 1', '3.2 String methods 1'], 'py-method'),
    tag(quiz(['Қайталау: кесу', 'Повторение: срез', 'Review: slice'], ["s = 'Astana'. s[1:4] неге тең?", "s = 'Astana'. Чему равно s[1:4]?", "s = 'Astana'. What is s[1:4]?"],
      [same("'Ast'"), same("'sta'"), same("'stan'"), same("'tan'")], 1,
      ['1, 2, 3-орындар: s, t, a. 4-орын (stop) кірмейді.', 'Места 1, 2, 3: s, t, a. Место 4 (stop) не входит.', 'Positions 1, 2, 3: s, t, a. Position 4 (stop) is not included.']), 'warmup',
      ['5 минут. Сұраңыз: «Жолды өзгертуге болмаса, \'astana\'-ны \'Astana\'-ға қалай айналдырамыз?» Бүгінгі жауап — әдістер.', '5 минут. Спросите: «Если строку менять нельзя, как превратить \'astana\' в \'Astana\'?» Сегодняшний ответ — методы.', '5 minutes. Ask: “If a string cannot be changed, how do we turn \'astana\' into \'Astana\'?” Today’s answer: methods.']),
    tag(quiz(['Қайталау: соңғы символ', 'Повторение: последний символ', 'Review: last character'], ['Кез келген бос емес s жолының соңғы символы қалай алынады?', 'Как получить последний символ любой непустой строки s?', 'How do you get the last character of any non-empty string s?'],
      [same('s[len(s)]'), same('s[-1]'), same('s[1]'), same('s[-0]')], 1,
      ['s[len(s)] — IndexError; s[-0] — бұл s[0]. Соңғысы — s[-1].', 's[len(s)] — IndexError; s[-0] — это s[0]. Последний — s[-1].', 's[len(s)] is an IndexError and s[-0] is s[0]. The last one is s[-1].']), 'warmup'),

    tag(page('explain', ['Жолдарға амалдар: +, *, len, in', 'Операции со строками: +, *, len, in', 'Operations on strings: +, *, len, in'], [
      ["'spam' + 'eggs' → 'spameggs'", "'spam' + 'eggs' → 'spameggs'", "'spam' + 'eggs' → 'spameggs'"],
      ["'ab' * 3 → 'ababab'", "'ab' * 3 → 'ababab'", "'ab' * 3 → 'ababab'"],
      ["'a' in 'banana' → True", "'a' in 'banana' → True", "'a' in 'banana' → True"],
      ['Жол мен санды + арқылы қосуға болмайды: str() керек', 'Строку и число нельзя сложить через +: нужен str()', 'A string and a number cannot be added with +: use str()'],
    ], {
      code: "first = 'spam'\nsecond = 'eggs'\nprint(first + second)    # spameggs\nprint('ab' * 3)          # ababab\nprint(len(first + second))  # 8\nprint('egg' in second)   # True",
      read: [`# Неге?

Хабарлама, есеп-шот немесе логин құрастыру үшін бірнеше жолды біріктіру керек. Python-да мұны арифметиканың таныс белгілері жасайды, бірақ мағынасы басқа.

# Қалай?

Жолдарға төрт негізгі амал бар (1-сурет):

- **\`+\` жалғайды** (конкатенация): \`'spam' + 'eggs'\` = 'spameggs'. Арасына бос орын өзі қойылмайды.
- **\`*\` қайталайды**: \`'ab' * 3\` = 'ababab'. Екінші операнд бүтін сан болуы керек.
- **\`len(s)\`** символдар санын береді.
- **\`in\`** ішкі жолдың бар-жоғын тексереді: \`'egg' in 'eggs'\` = True.

Бұл амалдардың бәрі **жаңа жол** жасайды, ескілері өзгермейді.

# Мысал

\`name = 'Dana'\`, \`age = 16\` болса: \`'Hi, ' + name + '!'\` = 'Hi, Dana!'. Ал жасын қосу үшін санды жолға айналдырамыз: \`name + ' is ' + str(age)\` = 'Dana is 16'.

# Жиі қате

Жол мен санды қосу: \`'Age: ' + 16\`. Python «TypeError: can only concatenate str (not "int") to str» дейді. Санды \`str(16)\` деп жолға айналдыр немесе \`print('Age:', 16)\` деп үтірмен жаз.`,
        `# Зачем?

Чтобы собрать сообщение, чек или логин, нужно соединить несколько строк. В Python это делают знакомые знаки арифметики, но смысл у них другой.

# Как?

Со строками четыре основные операции (рисунок 1):

- **\`+\` склеивает** (конкатенация): \`'spam' + 'eggs'\` = 'spameggs'. Пробел между ними сам не появится.
- **\`*\` повторяет**: \`'ab' * 3\` = 'ababab'. Второй операнд — целое число.
- **\`len(s)\`** возвращает число символов.
- **\`in\`** проверяет, есть ли подстрока: \`'egg' in 'eggs'\` = True.

Все эти операции создают **новую строку**, старые не меняются.

# Пример

Если \`name = 'Dana'\`, \`age = 16\`: \`'Hi, ' + name + '!'\` = 'Hi, Dana!'. Чтобы добавить возраст, число переводим в строку: \`name + ' is ' + str(age)\` = 'Dana is 16'.

# Частая ошибка

Складывать строку и число: \`'Age: ' + 16\`. Python скажет «TypeError: can only concatenate str (not "int") to str». Переведи число через \`str(16)\` или пиши через запятую: \`print('Age:', 16)\`.`,
        `# Why?

To build a message, a receipt or a login you have to join several strings. In Python the familiar arithmetic signs do this, but they mean something else.

# How?

There are four basic operations on strings (figure 1):

- **\`+\` joins** (concatenation): \`'spam' + 'eggs'\` is 'spameggs'. No space appears between them by itself.
- **\`*\` repeats**: \`'ab' * 3\` is 'ababab'. The other operand must be a whole number.
- **\`len(s)\`** gives the number of characters.
- **\`in\`** checks whether a substring is there: \`'egg' in 'eggs'\` is True.

All of them make a **new string**; the old ones do not change.

# Example

With \`name = 'Dana'\` and \`age = 16\`: \`'Hi, ' + name + '!'\` is 'Hi, Dana!'. To add the age, turn the number into a string: \`name + ' is ' + str(age)\` is 'Dana is 16'.

# Common mistake

Adding a string and a number: \`'Age: ' + 16\`. Python says “TypeError: can only concatenate str (not "int") to str”. Turn the number into text with \`str(16)\`, or use a comma: \`print('Age:', 16)\`.`],
      figs: [{ art: 'py-concat', cap: ['+ жалғайды, * қайталайды, len санайды', '+ склеивает, * повторяет, len считает', '+ joins, * repeats, len counts'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «\'5\' * 3 не береді?» (Жауабы: \'555\', 15 емес.)', '10 минут: три страницы и симуляция. Спросите: «Что даст \'5\' * 3?» (Ответ: \'555\', а не 15.)', '10 minutes: three pages and the simulation. Ask: “What is \'5\' * 3?” (Answer: \'555\', not 15.)'],
    }), 'explain'),
    tag(page('explain', ['Әдіс деген не: регистрді өзгерту', 'Что такое метод: смена регистра', 'What a method is: changing case'], [
      ['Әдіс жолға нүкте арқылы шақырылады: s.upper()', 'Метод вызывают у строки через точку: s.upper()', 'A method is called on a string with a dot: s.upper()'],
      ['upper() — бас әріп, lower() — кіші әріп', 'upper() — заглавные, lower() — строчные', 'upper() makes capitals, lower() small letters'],
      ['capitalize() — тек бірінші әріп бас әріп', 'capitalize() — только первая буква заглавная', 'capitalize() makes only the first letter a capital'],
      ['Әдіс жаңа жол қайтарады — оны сақта', 'Метод возвращает новую строку — сохрани её', 'A method returns a new string — keep it'],
    ], {
      code: "t = 'python is fun'\nprint(t.upper())        # PYTHON IS FUN\nprint(t.capitalize())   # Python is fun\nprint('PyThOn'.lower()) # python\nprint(t)                # python is fun  (unchanged)",
      read: [`# Неге?

Пайдаланушы есімін кейде «AIDANA», кейде «aidana» деп жазады. Салыстыру немесе әдемі шығару үшін регистрді бір түрге келтіру керек. Мұны жолдың **әдістері** жасайды.

# Қалай?

**Әдіс** (метод, method) — белгілі бір типке тиесілі функция. Ол жолдан кейін **нүкте** арқылы шақырылады: \`s.upper()\` (1-сурет). Жақшаның ішіне аргумент жазылуы мүмкін.

- \`upper()\` — барлық әріпті бас әріпке айналдырады;
- \`lower()\` — барлық әріпті кіші әріпке айналдырады;
- \`capitalize()\` — бірінші символды бас әріп, қалғанын кіші әріп етеді.

Әріп емес символдар (цифр, бос орын, белгілер) өзгермейді. Ең маңыздысы: жол өзгермейтін болғандықтан, әдіс **жаңа жол қайтарады**, ал \`t\` бұрынғы қалпында қалады (2-сурет).

# Мысал

\`t = 'python is fun'\`. \`t.upper()\` = 'PYTHON IS FUN', \`t.capitalize()\` = 'Python is fun'. Регистрге қарамай салыстыру: \`answer.lower() == 'yes'\` — «Yes», «YES», «yes» бәрі сәйкес келеді.

# Жиі қате

Нәтижені сақтамау: \`name.capitalize()\` деп жазып, \`print(name)\` шақыру. Экранға ескі жол шығады. Дұрысы: \`name = name.capitalize()\`. Тағы бір қате — жақшаны ұмыту: \`s.upper\` әдістің өзін береді, нәтижесін емес.`,
        `# Зачем?

Пользователь пишет имя то «AIDANA», то «aidana». Чтобы сравнить или красиво вывести, регистр приводят к одному виду. Это делают **методы** строки.

# Как?

**Метод** (method) — функция, принадлежащая определённому типу. Его вызывают после строки через **точку**: \`s.upper()\` (рисунок 1). В скобках может стоять аргумент.

- \`upper()\` — все буквы заглавные;
- \`lower()\` — все буквы строчные;
- \`capitalize()\` — первый символ заглавный, остальные строчные.

Не-буквы (цифры, пробелы, знаки) не меняются. Самое важное: строка неизменяемая, поэтому метод **возвращает новую строку**, а \`t\` остаётся прежней (рисунок 2).

# Пример

\`t = 'python is fun'\`. \`t.upper()\` = 'PYTHON IS FUN', \`t.capitalize()\` = 'Python is fun'. Сравнение без учёта регистра: \`answer.lower() == 'yes'\` — подходят «Yes», «YES», «yes».

# Частая ошибка

Не сохранить результат: написать \`name.capitalize()\` и вызвать \`print(name)\`. Выведется старая строка. Правильно: \`name = name.capitalize()\`. Ещё ошибка — забыть скобки: \`s.upper\` даёт сам метод, а не результат.`,
        `# Why?

A user types a name sometimes as “AIDANA”, sometimes as “aidana”. To compare it or print it nicely, the case is brought to one form. String **methods** do this.

# How?

A **method** is a function that belongs to a type. It is called after the string with a **dot**: \`s.upper()\` (figure 1). There may be an argument in the brackets.

- \`upper()\` — every letter becomes a capital;
- \`lower()\` — every letter becomes small;
- \`capitalize()\` — the first character becomes a capital, the rest small.

Non-letters (digits, spaces, signs) do not change. Most important: strings cannot be changed, so a method **returns a new string** and \`t\` stays as it was (figure 2).

# Example

\`t = 'python is fun'\`. \`t.upper()\` is 'PYTHON IS FUN', \`t.capitalize()\` is 'Python is fun'. Comparing without case: \`answer.lower() == 'yes'\` matches “Yes”, “YES” and “yes”.

# Common mistake

Not keeping the result: writing \`name.capitalize()\` and then \`print(name)\`. The old string is printed. The right way: \`name = name.capitalize()\`. Another one is forgetting the brackets: \`s.upper\` is the method itself, not its result.`],
      figs: [{ art: 'py-method', cap: ['Әдіс шақыру: жол, нүкте, әдіс, аргумент', 'Вызов метода: строка, точка, метод, аргумент', 'A method call: string, dot, method, argument'] },
        { art: 'py-case', cap: ['Регистр әдістері жаңа жол қайтарады', 'Методы регистра возвращают новую строку', 'Case methods return a new string'] }],
    }), 'explain'),
    tag(page('explain', ['Іздеу: find, rfind, startswith', 'Поиск: find, rfind, startswith', 'Searching: find, rfind, startswith'], [
      ['s.find(sub) — бірінші орын, жоқ болса −1', 's.find(sub) — первое место, если нет — −1', 's.find(sub) gives the first position, −1 if absent'],
      ['s.rfind(sub) — соңғы орын', 's.rfind(sub) — последнее место', 's.rfind(sub) gives the last position'],
      ['s.startswith(p) — True немесе False', 's.startswith(p) — True или False', 's.startswith(p) gives True or False'],
      ['Іздеу регистрді ажыратады: \'L\' ≠ \'l\'', 'Поиск различает регистр: \'L\' ≠ \'l\'', 'Searching is case-sensitive: \'L\' ≠ \'l\''],
    ], {
      code: "s = 'let it be, let it be'\nprint(s.find('it'))      # 4\nprint(s.rfind('it'))     # 15\nprint(s.find('xyz'))     # -1\nprint(s.startswith('let'))  # True",
      read: [`# Неге?

Мәтінде белгілі бір сөз бар ма, болса қай жерде? Электрондық поштада \`@\` белгісі бар ма, сілтеме \`https\`-пен басталады ма? Бұл сұрақтарға іздеу әдістері жауап береді.

# Қалай?

- **\`s.find(sub)\`** — \`sub\` ішкі жолы **бірінші** кездескен орынның индексін береді (1-сурет). Табылмаса — **−1**. Екінші аргумент іздеудің басталатын орнын береді: \`s.find(sub, 5)\`.
- **\`s.rfind(sub)\`** — дәл солай, бірақ оң жақтан, яғни **соңғы** кездесуді табады.
- **\`s.startswith(p)\`** — жол \`p\`-мен басталса \`True\`, әйтпесе \`False\` (логикалық мән).

Іздеу **регистрді ажыратады**: \`'Hello'.find('L')\` = −1, ал \`'Hello'.find('l')\` = 2.

# Мысал

\`s = 'let it be, let it be'\`: \`s.find('it')\` = 4, \`s.rfind('it')\` = 15, \`s.find('xyz')\` = −1. Сөздің бар-жоғын тексеру: \`if s.find('be') != -1:\` немесе қысқасы \`if 'be' in s:\`.

# Жиі қате

\`find\`-тың нәтижесін шартта тікелей қолдану: \`if s.find('let'):\`. Сөз 0-орында тұрса, нәтиже 0 болады, ал \`if 0\` жалған деп саналады — сөз бар бола тұра, шарт орындалмайды. Әрқашан \`!= -1\` деп салыстыр.`,
        `# Зачем?

Есть ли в тексте определённое слово, и если есть, то где? Есть ли в адресе почты знак \`@\`, начинается ли ссылка с \`https\`? На эти вопросы отвечают методы поиска.

# Как?

- **\`s.find(sub)\`** — индекс места, где подстрока \`sub\` встречается **впервые** (рисунок 1). Если не найдена — **−1**. Второй аргумент задаёт, откуда начинать поиск: \`s.find(sub, 5)\`.
- **\`s.rfind(sub)\`** — то же, но справа, то есть **последнее** вхождение.
- **\`s.startswith(p)\`** — \`True\`, если строка начинается с \`p\`, иначе \`False\` (логическое значение).

Поиск **различает регистр**: \`'Hello'.find('L')\` = −1, а \`'Hello'.find('l')\` = 2.

# Пример

\`s = 'let it be, let it be'\`: \`s.find('it')\` = 4, \`s.rfind('it')\` = 15, \`s.find('xyz')\` = −1. Проверка, есть ли слово: \`if s.find('be') != -1:\` или короче \`if 'be' in s:\`.

# Частая ошибка

Ставить результат \`find\` прямо в условие: \`if s.find('let'):\`. Если слово стоит на месте 0, результат 0, а \`if 0\` считается ложью — слово есть, но условие не выполнится. Всегда сравнивай \`!= -1\`.`,
        `# Why?

Is a word in the text, and if so, where? Does an email address contain \`@\`, does a link start with \`https\`? The search methods answer these questions.

# How?

- **\`s.find(sub)\`** gives the index where \`sub\` occurs **first** (figure 1). If it is not found: **−1**. A second argument sets where to start: \`s.find(sub, 5)\`.
- **\`s.rfind(sub)\`** does the same from the right, finding the **last** occurrence.
- **\`s.startswith(p)\`** is \`True\` if the string starts with \`p\`, otherwise \`False\` (a truth value).

Searching is **case-sensitive**: \`'Hello'.find('L')\` is −1, while \`'Hello'.find('l')\` is 2.

# Example

\`s = 'let it be, let it be'\`: \`s.find('it')\` is 4, \`s.rfind('it')\` is 15, \`s.find('xyz')\` is −1. To check whether a word is there: \`if s.find('be') != -1:\`, or shorter, \`if 'be' in s:\`.

# Common mistake

Putting the result of \`find\` straight into a condition: \`if s.find('let'):\`. If the word is at position 0 the result is 0, and \`if 0\` counts as false — the word is there but the condition fails. Always compare with \`!= -1\`.`],
      figs: [{ art: 'py-find', cap: ['find солдан, rfind оңнан іздейді', 'find ищет слева, rfind — справа', 'find searches from the left, rfind from the right'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: жол әдістері', 'Симуляция: методы строк', 'Simulation: string methods'], [
      ['Әр әдісті таңдап, нәтижесі мен s-тің өзін салыстыр.', 'Выбирай методы и сравнивай результат с самой s.', 'Pick each method and compare the result with s itself.'],
      ['find-қа жолда жоқ сөзді жаз: не шығады?', 'Впиши в find слово, которого нет: что выйдет?', 'Give find a word that is not there: what comes out?'],
      ["startswith-ке 'Let' және 'let' жазып көр.", "Попробуй в startswith 'Let' и 'let'.", "Try 'Let' and 'let' in startswith."],
    ], { kind: 'pymethods', s: 'let it be, let it be', a: 'it', methods: ['upper', 'lower', 'capitalize', 'find', 'rfind', 'startswith'] },
    { notes: ['Сұраңыз: «s.find(\'be,\') неге тең?» (Жауабы: 7.) Сосын симуляцияда тексеріңіз.', 'Спросите: «Чему равно s.find(\'be,\')?» (Ответ: 7.) Потом проверьте в симуляции.', 'Ask: “What is s.find(\'be,\')?” (Answer: 7.) Then check it in the simulation.'] }), 'explain'),

    tag(play(['Өзің іске қос: әдістер', 'Запусти сам: методы', 'Run it yourself: methods'], [
      ['Кіріске өз сөйлеміңді жаз.', 'Впиши своё предложение во ввод.', 'Type your own sentence as the input.'],
      ["find('it')-ті өз сөзіңе ауыстыр.", "Замени find('it') на своё слово.", "Change find('it') to your own word."],
      ['Сөйлем \'I\' әрпімен басталатынын тексеретін жол қос.', 'Добавь строку: начинается ли предложение с \'I\'.', 'Add a line checking whether the sentence starts with \'I\'.'],
    ], "s = input()\nprint(s.upper())\nprint(s.capitalize())\nprint('it at', s.find('it'), 'and last at', s.rfind('it'))\nprint(s.startswith('Let'))", 'let it be, let it be',
      ['8 минут (мысал). Сұраңыз: «capitalize() «Let IT be» жолын қандай етеді?» (Жауабы: «Let it be».)', '8 минут (пример). Спросите: «Во что capitalize() превратит «Let IT be»?» (Ответ: «Let it be».)', '8 minutes (example). Ask: “What does capitalize() make of “Let IT be”?” (Answer: “Let it be”.)']), 'example'),
    tag(walk(['Шешілген мысал: аты-жөнді түзету', 'Разобранный пример: исправить имя', 'Worked example: fixing a name'],
      ['Екі жолда аты мен тегі кез келген регистрде берілген (aKBOTA, yestemessova). Оларды бір жолда бас әріппен шығар: Akbota Yestemessova.', 'В двух строках даны имя и фамилия в любом регистре (aKBOTA, yestemessova). Выведи их в одной строке с заглавной: Akbota Yestemessova.', 'A name and a surname come on two lines in any case (aKBOTA, yestemessova). Print them on one line with capitals: Akbota Yestemessova.'], [
      ['Екі рет input() шақырамыз: name және surname.', 'Дважды вызываем input(): name и surname.', 'Call input() twice: name and surname.'],
      ['capitalize() бірінші әріпті бас әріп, қалғанын кіші әріп етеді: aKBOTA → Akbota.', 'capitalize() делает первую букву заглавной, остальные строчными: aKBOTA → Akbota.', 'capitalize() makes the first letter a capital and the rest small: aKBOTA → Akbota.'],
      ['Нәтижені сақтаймыз немесе бірден print ішіне жазамыз.', 'Сохраняем результат или сразу пишем внутрь print.', 'Keep the result or put it straight into print.'],
      ['print(a, b) араларына бос орын қояды. Тексеру: Akbota Yestemessova.', 'print(a, b) ставит между ними пробел. Проверка: Akbota Yestemessova.', 'print(a, b) puts a space between them. Check: Akbota Yestemessova.'],
    ], same('name = input()\nsurname = input()\nprint(name.capitalize(), surname.capitalize())')), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ["s = 'Programming is power'. Нәтижені тырнақшасыз жаз.", "s = 'Programming is power'. Пиши результат без кавычек.", "s = 'Programming is power'. Type the result without quotes."], [
      { title: same('len'), prompt: ['print(len(s)) не шығарады?', 'Что выведет print(len(s))?', 'What does print(len(s)) print?'], accept: ['20'] },
      { title: same('find'), prompt: ["print(s.find('is')) не шығарады?", "Что выведет print(s.find('is'))?", "What does print(s.find('is')) print?"], accept: ['12'],
        why: ["'Programming' — 11 символ, 11-орында бос орын, 'is' 12-орыннан басталады.", "'Programming' — 11 символов, на месте 11 пробел, 'is' начинается с места 12.", "'Programming' is 11 characters, position 11 is a space, 'is' starts at 12."] },
      { title: ['★ Тізбек', '★ Цепочка', '★ Chain'], prompt: ["print(s.upper().find('POWER') + len('ab' * 2)) не шығарады?", "Что выведет print(s.upper().find('POWER') + len('ab' * 2))?", "What does print(s.upper().find('POWER') + len('ab' * 2)) print?"], accept: ['19'],
        why: ["s.upper() ішінде 'POWER' 15-орында, 'abab' ұзындығы 4: 15 + 4 = 19.", "В s.upper() 'POWER' на месте 15, длина 'abab' — 4: 15 + 4 = 19.", "In s.upper() 'POWER' is at 15 and 'abab' has length 4: 15 + 4 = 19."] },
    ], { notes: ['Жауаптар: 20, 12, 19.', 'Ответы: 20, 12, 19.', 'Answers: 20, 12, 19.'] }), 'practice'),
    tag(pyTask(['L1. Аты-жөн', 'L1. Имя и фамилия', 'L1. Name and surname'], ['Бірінші жолда аты, екіншіде тегі (кез келген регистрде). Оларды бір жолда, әрқайсысын бас әріппен шығар.\nМысал: akbota, yestemessova → Akbota Yestemessova', 'В первой строке имя, во второй фамилия (в любом регистре). Выведи их в одной строке, каждое с заглавной буквы.\nПример: akbota, yestemessova → Akbota Yestemessova', 'The first line is a name, the second a surname (any case). Print them on one line, each with a capital letter.\nExample: akbota, yestemessova → Akbota Yestemessova'], {
      starter: 'name = input()\nsurname = input()\n', points: 2,
      tests: [{ input: 'akbota\nyestemessova', out: 'Akbota Yestemessova' }, { input: 'DANA\nSERIK', out: 'Dana Serik' }, { input: 'aLiNuR\nkAsYmOv', out: 'Alinur Kasymov', hidden: true }],
      ref: 'name = input()\nsurname = input()\nprint(name.capitalize(), surname.capitalize())',
      hints: [['capitalize() әдісін қолдан.', 'Используй метод capitalize().', 'Use the capitalize() method.'], ['print(a, b) араларына бос орын қояды.', 'print(a, b) ставит пробел между ними.', 'print(a, b) puts a space between them.']],
    }), 'practice'),
    tag(pyTask(['L2. Қысқа + ұзын + қысқа', 'L2. Короткая + длинная + короткая', 'L2. Short + long + short'], ['Ұзындықтары әртүрлі екі жол берілген. Оларды «қысқасы + ұзыны + қысқасы» түрінде бір жолға жалғап шығар.\nМысал: ata, azhe → ataazheata', 'Даны две строки разной длины. Выведи их в виде «короткая + длинная + короткая».\nПример: ata, azhe → ataazheata', 'Two strings of different lengths are given. Print them as short + long + short.\nExample: ata, azhe → ataazheata'], {
      starter: 'a = input()\nb = input()\n', points: 3,
      tests: [{ input: 'ata\nazhe', out: 'ataazheata' }, { input: 'hello\nhi', out: 'hihellohi' }, { input: 'x\nPython', out: 'xPythonx', hidden: true }, { input: 'abcdef\nabc', out: 'abcabcdefabc', hidden: true }],
      ref: 'a = input()\nb = input()\nif len(a) < len(b):\n    print(a + b + a)\nelse:\n    print(b + a + b)',
      hints: [['len(a) мен len(b)-ны салыстыр.', 'Сравни len(a) и len(b).', 'Compare len(a) and len(b).'], ['if len(a) < len(b): print(a + b + a), әйтпесе керісінше.', 'if len(a) < len(b): print(a + b + a), иначе наоборот.', 'if len(a) < len(b): print(a + b + a), otherwise the other way round.']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Екінші кездесу', 'L3 ★. Второе вхождение', 'L3 ★. Second occurrence'], ['Бірінші жолда мәтін, екіншіде сөз. Сөздің мәтінде екінші рет кездесетін орнын шығар (бірінші кездесуден кейін іздеу басталады). Екінші кездесу жоқ болса, −1.\nМысал: let it be, let it be және it → 15', 'В первой строке текст, во второй слово. Выведи место второго вхождения слова (поиск после первого). Если второго нет, −1.\nПример: let it be, let it be и it → 15', 'The first line is a text, the second a word. Print where the word occurs the second time (search after the first one). If there is no second one, −1.\nExample: let it be, let it be and it → 15'], {
      starter: 's = input()\nw = input()\n', points: 4,
      tests: [{ input: 'let it be, let it be\nit', out: '15' }, { input: 'banana\nan', out: '3' }, { input: 'hello\nl', out: '3', hidden: true }, { input: 'hello\nz', out: '-1', hidden: true }, { input: 'abc abc\nabc', out: '4', hidden: true }],
      ref: 's = input()\nw = input()\nfirst = s.find(w)\nprint(-1 if first == -1 else s.find(w, first + 1))',
      hints: [['Алдымен first = s.find(w).', 'Сначала first = s.find(w).', 'First, first = s.find(w).'], ['find-тың екінші аргументі іздеудің басы: s.find(w, first + 1). first = −1 болса, бірден −1 шығар.', 'Второй аргумент find — откуда искать: s.find(w, first + 1). Если first = −1, сразу выведи −1.', 'find’s second argument is where to start: s.find(w, first + 1). If first is −1, print −1 at once.']],
    }), 'practice'),

    tag(quiz(['Тест: әдістің нәтижесі', 'Тест: результат метода', 'Test: a method’s result'], ["first = 'hello'\nsecond = first.upper()\nprint(first, second)", "first = 'hello'\nsecond = first.upper()\nprint(first, second)", "first = 'hello'\nsecond = first.upper()\nprint(first, second)"],
      [same('hello hello'), same('hello HELLO'), same('HELLO hello'), same('HELLO HELLO')], 1,
      ['upper() жаңа жол қайтарады: first өзгермейді, second — HELLO.', 'upper() возвращает новую строку: first не меняется, second — HELLO.', 'upper() returns a new string: first stays the same, second is HELLO.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: find', 'Тест: find', 'Test: find'], ["'Hello'.find('L') неге тең?", "Чему равно 'Hello'.find('L')?", "What is 'Hello'.find('L')?"], [same('2'), same('3'), same('-1'), same('False')], 2,
      ["Іздеу регистрді ажыратады: бас әріп 'L' жоқ, сондықтан −1.", "Поиск различает регистр: заглавной 'L' нет, поэтому −1.", "Searching is case-sensitive: there is no capital 'L', so −1."]), 'check'),
    tag(quiz(['Тест: қайталау', 'Тест: повторение', 'Test: repeating'], ["print(len('Astana' * 3)) не шығарады?", "Что выведет print(len('Astana' * 3))?", "What does print(len('Astana' * 3)) print?"], [same('6'), same('9'), same('18'), same('TypeError')], 2,
      ["'Astana' * 3 — 6 символ үш рет: 18.", "'Astana' * 3 — 6 символов три раза: 18.", "'Astana' * 3 is 6 characters three times: 18."]), 'check'),
    reflect(),
  ],
};
