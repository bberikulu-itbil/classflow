// 3.3 Жол әдістері 2: count, endswith, replace (count аргументімен), strip / lstrip / rstrip, әдістер тізбегі.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P3: LabLesson = {
  id: 'info10-py-3',
  title: ['3.3 Жол әдістері 2', '3.3 Методы строк 2', '3.3 String methods 2'],
  summary: ['Санау мен тексеру: count(), endswith(). Ауыстыру: replace() және оның үшінші аргументі. Шеттерді тазалау: strip(), lstrip(), rstrip(). Әдістерді тізбектеп шақыру.',
    'Подсчёт и проверка: count(), endswith(). Замена: replace() и её третий аргумент. Очистка краёв: strip(), lstrip(), rstrip(). Цепочка методов.',
    'Counting and checking: count(), endswith(). Replacing: replace() and its third argument. Trimming the ends: strip(), lstrip(), rstrip(). Calling methods in a chain.'],
  objectives: [
    ['count() арқылы ішкі жолдың санын, endswith() арқылы жолдың соңын тексеру', 'Считать подстроки через count() и проверять конец строки через endswith()', 'Count substrings with count() and check the end of a string with endswith()'],
    ['replace() және strip() арқылы мәтінді өңдеп, нәтижені сақтау', 'Обрабатывать текст через replace() и strip() и сохранять результат', 'Process text with replace() and strip() and keep the result'],
    ['Бірнеше әдісті тізбектеп шақыру және әр қадамның нәтижесін түсіндіру', 'Вызывать несколько методов цепочкой и объяснять результат каждого шага', 'Call several methods in a chain and explain the result of each step'],
  ],
  terms: [
    ['count()', 'Ішкі жолдың неше рет кездесетіні (бір-бірін баспай)', 'Сколько раз встречается подстрока (без наложений)', 'How many times a substring occurs (without overlaps)'],
    ['replace()', 'Ішкі жолды басқасына ауыстырған жаңа жол', 'Новая строка с заменённой подстрокой', 'A new string with a substring replaced'],
    ['strip()', 'Екі шеттегі бос орындарды (не берілген символдарды) алып тастау', 'Убрать пробелы (или заданные символы) с обоих краёв', 'Remove spaces (or given characters) from both ends'],
    ['method chaining', 'Әдістер тізбегі — әр әдіс алдыңғысының нәтижесіне шақырылады', 'Цепочка методов — каждый вызывается на результате предыдущего', 'Each method is called on the result of the one before'],
  ],
  plan: plan10('3.3', ['Жолға +, *, len, in амалдарын және upper, lower, capitalize, find, startswith әдістерін біледі (3.2).', 'Знают операции +, *, len, in и методы upper, lower, capitalize, find, startswith (3.2).', 'They know +, *, len and in, and the methods upper, lower, capitalize, find and startswith (3.2).'], {
    aim: ['Барлық оқушылар: count() арқылы ішкі жолды санап, replace() арқылы сөзді ауыстырады. Көпшілігі: strip() арқылы шеттерді тазалап, 2–3 әдісті тізбектеп шақырады. Кейбірі: сөзді ұзындығы бірдей жұлдызшалармен жасырады (★).',
      'Все ученики: считают подстроку через count() и заменяют слово через replace(). Большинство: чистят края через strip() и вызывают 2–3 метода цепочкой. Некоторые: скрывают слово звёздочками той же длины (★).',
      'All students count a substring with count() and replace a word with replace(). Most trim the ends with strip() and chain 2–3 methods. Some hide a word with stars of the same length (★).'],
    diff: ['L1: «hi» санау. L2: логин жасау (strip, lower, replace тізбегі). L3 (★): сөзді * белгілерімен жасыру. Симуляцияда әдістерді өз сөзіңде байқап көруге болады, «Кеңес» ашылады.',
      'L1: посчитать «hi». L2: составить логин (цепочка strip, lower, replace). L3 (★): скрыть слово звёздочками. В симуляции методы можно попробовать на своём слове, открывается «Подсказка».',
      'L1: count “hi”. L2: make a login (a chain of strip, lower, replace). L3 (★): hide a word with stars. The methods can be tried on your own word in the simulation; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай. Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «strip() ортадағы бос орынды неге алмайды?»',
      'Задачи с кодом: 2 + 3 + 4 балла. Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «почему strip() не убирает пробел в середине?»',
      'Code tasks: 2 + 3 + 4 points. Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “why does strip() not remove the space in the middle?”'],
    d: [['find және upper туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о find и upper', 'Answers two questions on find and upper'],
      ['Беттерді оқиды; симуляцияда count, replace, strip әдістерін өз мәтінімен байқайды', 'Читает страницы; в симуляции пробует count, replace, strip на своём тексте', 'Reads the pages; tries count, replace and strip on its own text in the simulation'],
      ['Мысалды іске қосып өзгертеді, мұғаліммен «лас» енгізуді тазалау есебін талдайды', 'Запускает и меняет пример, с учителем разбирает очистку «грязного» ввода', 'Runs and changes the example; with the teacher cleans up messy input'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда strip(\' xoe\') мысалын көрсетеді', 'Объясняет страницы; в симуляции показывает пример strip(\' xoe\')', 'Explains the pages; shows the strip(\' xoe\') example in the simulation'],
      ['Тізбекті тақтада әр әдіс бойынша бөліп іске қосады', 'Запускает цепочку на доске по одному методу', 'Runs the chain on the board one method at a time'],
      ['Пульттен бақылайды; жасырын тестте құлаған оқушыға бас әріпті кірісті ұсынады', 'Следит на пульте; упавшему на скрытом тесте предлагает ввод с заглавными', 'Watches the remote; suggests input with capitals to a student failing a hidden test'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.3 Жол әдістері 2', '3.3 Методы строк 2', '3.3 String methods 2'], 'py-chain'),
    tag(quiz(['Қайталау: find', 'Повторение: find', 'Review: find'], ["'banana'.find('an') неге тең?", "Чему равно 'banana'.find('an')?", "What is 'banana'.find('an')?"], [same('1'), same('2'), same('3'), same('-1')], 0,
      ["b-0, a-1, n-2: 'an' 1-орыннан басталады. find біріншісін ғана береді.", "b-0, a-1, n-2: 'an' начинается с места 1. find даёт только первое.", "b-0, a-1, n-2: 'an' starts at 1. find gives only the first one."]), 'warmup',
      ['5 минут. Сұраңыз: «Ал «banana»-да «an» неше рет бар?» (Жауабы: 2.) Бүгін оны бір әдіспен санаймыз.', '5 минут. Спросите: «А сколько раз «an» в «banana»?» (Ответ: 2.) Сегодня посчитаем одним методом.', '5 minutes. Ask: “How many times is “an” in “banana”?” (Answer: 2.) Today we count it with one method.']),
    tag(quiz(['Қайталау: әдіс', 'Повторение: метод', 'Review: method'], ["s = 'hi'; s.upper(); print(s) не шығарады?", "s = 'hi'; s.upper(); print(s) — что выведет?", "s = 'hi'; s.upper(); print(s) — what is printed?"], [same('HI'), same('hi'), same('Hi'), same('None')], 1,
      ['Нәтиже сақталмады: s бұрынғы қалпында. Дұрысы: s = s.upper().', 'Результат не сохранён: s прежняя. Правильно: s = s.upper().', 'The result was not kept: s is the same. The right way: s = s.upper().']), 'warmup'),

    tag(page('explain', ['Санау және тексеру: count, endswith', 'Подсчёт и проверка: count, endswith', 'Counting and checking: count, endswith'], [
      ['s.count(sub) — неше рет кездеседі', 's.count(sub) — сколько раз встречается', 's.count(sub) — how many times it occurs'],
      ['Кездесулер бір-бірін баспайды: \'aaaa\'.count(\'aa\') = 2', 'Вхождения не накладываются: \'aaaa\'.count(\'aa\') = 2', 'Matches do not overlap: \'aaaa\'.count(\'aa\') = 2'],
      ['s.endswith(p) — жол p-мен аяқтала ма', 's.endswith(p) — заканчивается ли строка на p', 's.endswith(p) — does the string end with p'],
      ['Файл кеңейтімін тексеру: name.endswith(\'.png\')', 'Проверка расширения: name.endswith(\'.png\')', 'Checking an extension: name.endswith(\'.png\')'],
    ], {
      code: "s = \"Python is awesome, isn't it?\"\nprint(s.count('is'))     # 2\nprint('aaaa'.count('aa')) # 2\nt = 'Python is easy to learn.'\nprint(t.endswith('to learn'))   # False\nprint(t.endswith('to learn.'))  # True",
      read: [`# Неге?

Мәтінде бір сөз неше рет кездеседі? Сайттағы пікірлерде «жақсы» сөзі қанша? Файлдың аты \`.png\`-мен аяқтала ма, яғни ол сурет пе? Мұндай сұрақтарға цикл жазбай-ақ жауап беретін әдістер бар.

# Қалай?

**\`s.count(sub)\`** — \`sub\` ішкі жолы \`s\`-те неше рет кездесетінін береді (1-сурет). Іздеу солдан оңға жүреді және табылған бөлік қайта қаралмайды, сондықтан кездесулер **бір-бірін баспайды**: \`'aaaa'.count('aa')\` = 2, ал 3 емес. \`count\` те \`find\` сияқты регистрді ажыратады.

**\`s.endswith(p)\`** — жол \`p\`-мен аяқталса \`True\`, әйтпесе \`False\`. Ол \`startswith\`-тің жұбы. Бірнеше нұсқаны бірден тексеруге болады: \`name.endswith(('.jpg', '.png'))\`.

# Мысал

\`s = "Python is awesome, isn't it?"\` жолында \`'is'\` екі рет бар: «is» сөзінде және «isn't» ішінде. Сондықтан \`s.count('is')\` = 2. Ал \`t = 'Python is easy to learn.'\` үшін \`t.endswith('to learn')\` = False, себебі соңында нүкте тұр.

# Жиі қате

Санаудың нәтижесін регистрге қарамай күту: \`'Aha'.count('a')\` = 1, себебі бас әріп A саналмайды. Барлығын санау үшін алдымен кіші әріпке келтір: \`s.lower().count('a')\`.`,
        `# Зачем?

Сколько раз слово встречается в тексте? Сколько раз «отлично» в отзывах на сайте? Заканчивается ли имя файла на \`.png\`, то есть картинка ли это? На такие вопросы отвечают методы без всякого цикла.

# Как?

**\`s.count(sub)\`** — сколько раз подстрока \`sub\` встречается в \`s\` (рисунок 1). Поиск идёт слева направо, и найденная часть повторно не просматривается, поэтому вхождения **не накладываются**: \`'aaaa'.count('aa')\` = 2, а не 3. \`count\`, как и \`find\`, различает регистр.

**\`s.endswith(p)\`** — \`True\`, если строка заканчивается на \`p\`, иначе \`False\`. Это пара к \`startswith\`. Можно проверить несколько вариантов сразу: \`name.endswith(('.jpg', '.png'))\`.

# Пример

В строке \`s = "Python is awesome, isn't it?"\` \`'is'\` встречается дважды: в слове «is» и внутри «isn't». Поэтому \`s.count('is')\` = 2. А для \`t = 'Python is easy to learn.'\` \`t.endswith('to learn')\` = False: в конце стоит точка.

# Частая ошибка

Ждать подсчёта без учёта регистра: \`'Aha'.count('a')\` = 1, заглавная A не считается. Чтобы посчитать все, сначала переведи в строчные: \`s.lower().count('a')\`.`,
        `# Why?

How many times does a word occur in a text? How many reviews on a site say “excellent”? Does a file name end with \`.png\`, so is it a picture? Methods answer such questions with no loop at all.

# How?

**\`s.count(sub)\`** gives how many times \`sub\` occurs in \`s\` (figure 1). The search goes left to right and a found part is not looked at again, so matches **do not overlap**: \`'aaaa'.count('aa')\` is 2, not 3. Like \`find\`, \`count\` is case-sensitive.

**\`s.endswith(p)\`** is \`True\` if the string ends with \`p\`, otherwise \`False\`. It is the partner of \`startswith\`. Several endings can be checked at once: \`name.endswith(('.jpg', '.png'))\`.

# Example

In \`s = "Python is awesome, isn't it?"\` the text \`'is'\` occurs twice: the word “is” and inside “isn't”. So \`s.count('is')\` is 2. For \`t = 'Python is easy to learn.'\`, \`t.endswith('to learn')\` is False, because the text ends with a dot.

# Common mistake

Expecting the count to ignore case: \`'Aha'.count('a')\` is 1, the capital A is not counted. To count both, make it small first: \`s.lower().count('a')\`.`],
      figs: [{ art: 'py-count', cap: ['count әр кездесуді бір рет санайды', 'count считает каждое вхождение один раз', 'count counts each match once'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «\'Mississippi\'.count(\'ss\') неге тең?» (Жауабы: 2.)', '10 минут: три страницы и симуляция. Спросите: «Чему равно \'Mississippi\'.count(\'ss\')?» (Ответ: 2.)', '10 minutes: three pages and the simulation. Ask: “What is \'Mississippi\'.count(\'ss\')?” (Answer: 2.)'],
    }), 'explain'),
    tag(page('explain', ['Ауыстыру: replace', 'Замена: replace', 'Replacing: replace'], [
      ['s.replace(old, new) — барлық кездесуді ауыстырады', 's.replace(old, new) — заменяет все вхождения', 's.replace(old, new) replaces every match'],
      ['Үшінші аргумент — неше рет ауыстыру', 'Третий аргумент — сколько раз заменить', 'A third argument sets how many to replace'],
      ['new бос болса, old өшіріледі: \'a-b-c\'.replace(\'-\', \'\')', 'Пустой new удаляет old: \'a-b-c\'.replace(\'-\', \'\')', 'An empty new deletes old: \'a-b-c\'.replace(\'-\', \'\')'],
      ['Табылмаса — жолдың көшірмесі', 'Не найдено — копия строки', 'Nothing found: a copy of the string'],
    ], {
      code: "song = 'cold, cold heart'\nprint(song.replace('cold', 'hurt'))     # hurt, hurt heart\nprint(song.replace('cold', 'hurt', 1))  # hurt, cold heart\nprint('a-b-c'.replace('-', ''))         # abc\nprint(song)                             # cold, cold heart",
      read: [`# Неге?

Мәтіндегі қатені түзету, бір сөзді екіншісіне ауыстыру, артық белгілерді өшіру — мәтін өңдеудің ең жиі әрекеттері. Мәтін редакторындағы «Табу және ауыстыру» командасы Python-да бір әдіспен жасалады.

# Қалай?

**\`s.replace(old, new)\`** \`old\` ішкі жолының **барлық** кездесуі \`new\`-ке ауыстырылған жаңа жол қайтарады (1-сурет). \`s\` өзгермейді.

- **Үшінші аргумент** \`count\` ауыстыру санын шектейді: \`s.replace('let', 'so', 1)\` тек біріншісін ауыстырады.
- \`new\` бос жол болса, \`old\` жай ғана **өшіріледі**: \`'a-b-c'.replace('-', '')\` = 'abc'.
- \`old\` табылмаса, жолдың өзгермеген көшірмесі қайтарылады — қате болмайды.

# Мысал

\`song = 'cold, cold heart'\`: \`song.replace('cold', 'hurt')\` = 'hurt, hurt heart', ал \`song.replace('cold', 'hurt', 1)\` = 'hurt, cold heart'. Әріпті ауыстыру да солай: \`song.replace('o', 'e')\` = 'celd, celd heart'. Нәтижені сақтау үшін: \`song = song.replace('cold', 'hurt')\`.

# Жиі қате

Ауыстыру ішкі жол бойынша жүретінін ұмыту: \`'I like cats'.replace('cat', 'dog')\` = 'I like dogs' — сөздің бір бөлігі де ауысады. Тағы бір қате — нәтижені сақтамай, \`print(song)\` шақыру.`,
        `# Зачем?

Исправить опечатку, заменить одно слово другим, удалить лишние знаки — самые частые действия при обработке текста. Команда «Найти и заменить» из редактора в Python делается одним методом.

# Как?

**\`s.replace(old, new)\`** возвращает новую строку, где **все** вхождения \`old\` заменены на \`new\` (рисунок 1). Сама \`s\` не меняется.

- **Третий аргумент** \`count\` ограничивает число замен: \`s.replace('let', 'so', 1)\` заменит только первое.
- Если \`new\` — пустая строка, \`old\` просто **удаляется**: \`'a-b-c'.replace('-', '')\` = 'abc'.
- Если \`old\` не найдена, возвращается неизменённая копия — ошибки нет.

# Пример

\`song = 'cold, cold heart'\`: \`song.replace('cold', 'hurt')\` = 'hurt, hurt heart', а \`song.replace('cold', 'hurt', 1)\` = 'hurt, cold heart'. Замена буквы так же: \`song.replace('o', 'e')\` = 'celd, celd heart'. Чтобы сохранить результат: \`song = song.replace('cold', 'hurt')\`.

# Частая ошибка

Забыть, что замена идёт по подстроке: \`'I like cats'.replace('cat', 'dog')\` = 'I like dogs' — меняется и часть слова. Ещё ошибка — не сохранить результат и вызвать \`print(song)\`.`,
        `# Why?

Fixing a typo, swapping one word for another, deleting extra signs — the most common things done to text. An editor's “Find and replace” is one method in Python.

# How?

**\`s.replace(old, new)\`** returns a new string where **every** match of \`old\` is replaced with \`new\` (figure 1). \`s\` itself does not change.

- A **third argument** \`count\` limits the number of replacements: \`s.replace('let', 'so', 1)\` replaces only the first.
- If \`new\` is an empty string, \`old\` is simply **deleted**: \`'a-b-c'.replace('-', '')\` is 'abc'.
- If \`old\` is not found, an unchanged copy comes back — no error.

# Example

\`song = 'cold, cold heart'\`: \`song.replace('cold', 'hurt')\` is 'hurt, hurt heart', and \`song.replace('cold', 'hurt', 1)\` is 'hurt, cold heart'. A letter works the same way: \`song.replace('o', 'e')\` is 'celd, celd heart'. To keep the result: \`song = song.replace('cold', 'hurt')\`.

# Common mistake

Forgetting that it replaces substrings: \`'I like cats'.replace('cat', 'dog')\` is 'I like dogs' — part of a word changes too. Another is not keeping the result and calling \`print(song)\`.`],
      figs: [{ art: 'py-replace', cap: ['replace барлығын не берілген санын ауыстырады', 'replace заменяет все или заданное число', 'replace changes all of them, or as many as you say'] }],
    }), 'explain'),
    tag(page('explain', ['Шеттерді тазалау және әдістер тізбегі', 'Очистка краёв и цепочка методов', 'Trimming the ends and chaining methods'], [
      ['strip() — екі шеттегі бос орындар алынады', 'strip() — убирает пробелы с обоих краёв', 'strip() removes spaces from both ends'],
      ['strip(\'xo\') — берілген символдар шеттен алынады', 'strip(\'xo\') — убирает заданные символы с краёв', 'strip(\'xo\') removes the given characters from the ends'],
      ['lstrip() — тек сол жақ, rstrip() — тек оң жақ', 'lstrip() — только слева, rstrip() — только справа', 'lstrip() is the left side only, rstrip() the right side only'],
      ['s.strip().lower() — солдан оңға орындалады', 's.strip().lower() — выполняется слева направо', 's.strip().lower() runs left to right'],
    ], {
      code: "s = '  Hello World  '\nprint(s.strip())            # 'Hello World'\nprint('xxhixx'.strip('x'))  # hi\nlogin = s.strip().lower().replace(' ', '_')\nprint(login)                # hello_world",
      read: [`# Неге?

Пайдаланушы аты-жөнін енгізгенде абайсызда басына не соңына бос орын қосып жібереді: \`' Dana '\`. Компьютер үшін бұл \`'Dana'\`-мен бірдей емес, сондықтан тексеру не іздеу қате береді. Енгізуді алдымен **тазалау** керек.

# Қалай?

**\`s.strip()\`** жолдың **екі шетіндегі** бос орындарды (табуляция мен жаңа жолды да) алып тастайды (1-сурет). Ортадағы бос орындар қалады. **\`lstrip()\`** тек сол жақтан, **\`rstrip()\`** тек оң жақтан алады.

Аргумент берілсе, бос орынның орнына **сол символдар жиыны** алынады: \`'xxhixx'.strip('x')\` = 'hi'. Аргумент — сөз емес, символдар жиыны: шеттегі символ осы жиында болса, алынады; жоқ символға жеткенде тоқтайды.

Әдіс жол қайтаратындықтан, келесі әдісті бірден оның нәтижесіне шақыруға болады — **әдістер тізбегі** (2-сурет). Тізбек **солдан оңға** орындалады.

# Мысал

\`'  Hello World  '.strip().lower().replace(' ', '_')\`: алдымен 'Hello World', сосын 'hello world', соңында 'hello_world'. Осылай бір жолда енгізуден логин жасалады.

# Жиі қате

\`strip\` ортадағы бос орындарды да алады деп ойлау. \`' a b '.strip()\` = 'a b'. Барлық бос орынды өшіру үшін \`replace(' ', '')\` керек.`,
        `# Зачем?

Вводя имя, пользователь случайно добавляет пробел в начале или в конце: \`' Dana '\`. Для компьютера это не то же, что \`'Dana'\`, и проверка или поиск дадут ошибку. Ввод сначала нужно **очистить**.

# Как?

**\`s.strip()\`** убирает пробелы (и табуляцию, и перевод строки) с **обоих краёв** строки (рисунок 1). Пробелы в середине остаются. **\`lstrip()\`** убирает только слева, **\`rstrip()\`** — только справа.

Если передать аргумент, вместо пробелов убирается **набор этих символов**: \`'xxhixx'.strip('x')\` = 'hi'. Аргумент — не слово, а набор символов: символ с края убирается, если он есть в наборе; на первом чужом символе удаление останавливается.

Метод возвращает строку, поэтому следующий метод можно сразу вызвать у результата — **цепочка методов** (рисунок 2). Цепочка выполняется **слева направо**.

# Пример

\`'  Hello World  '.strip().lower().replace(' ', '_')\`: сначала 'Hello World', затем 'hello world', в конце 'hello_world'. Так в одну строку из ввода получается логин.

# Частая ошибка

Думать, что \`strip\` убирает и пробелы в середине. \`' a b '.strip()\` = 'a b'. Чтобы удалить все пробелы, нужен \`replace(' ', '')\`.`,
        `# Why?

When users type their name they often add a space at the start or the end by accident: \`' Dana '\`. To the computer this is not \`'Dana'\`, so a check or a search fails. The input has to be **cleaned** first.

# How?

**\`s.strip()\`** removes spaces (and tabs and newlines) from **both ends** of a string (figure 1). Spaces in the middle stay. **\`lstrip()\`** removes only from the left, **\`rstrip()\`** only from the right.

With an argument it removes **that set of characters** instead of spaces: \`'xxhixx'.strip('x')\` is 'hi'. The argument is a set of characters, not a word: a character at the edge is removed if it is in the set, and removal stops at the first one that is not.

A method returns a string, so the next method can be called straight on its result — a **method chain** (figure 2). The chain runs **left to right**.

# Example

\`'  Hello World  '.strip().lower().replace(' ', '_')\`: first 'Hello World', then 'hello world', finally 'hello_world'. That is a login made from the input in one line.

# Common mistake

Thinking that \`strip\` also removes spaces in the middle. \`' a b '.strip()\` is 'a b'. To delete every space you need \`replace(' ', '')\`.`],
      figs: [{ art: 'py-strip', cap: ['strip тек шеттерден алады', 'strip убирает только с краёв', 'strip removes from the ends only'] },
        { art: 'py-chain', cap: ['Тізбектегі әр әдіс алдыңғысының нәтижесін алады', 'Каждый метод цепочки получает результат предыдущего', 'Each method in a chain gets the result of the one before'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: count, replace, strip', 'Симуляция: count, replace, strip', 'Simulation: count, replace, strip'], [
      ['count-қа \'xo\' жаз: неше кездесу белгіленеді?', 'Впиши в count \'xo\': сколько вхождений отмечено?', 'Type \'xo\' into count: how many matches are marked?'],
      ['replace-те new-ді бос қалдыр: не өшеді?', 'Оставь new в replace пустым: что удалится?', 'Leave new empty in replace: what is deleted?'],
      ['strip-ке \' xoe\' жаз: неге «love»-тың e әрпі де кетті?', 'Впиши в strip \' xoe\': почему ушла и буква e в «love»?', 'Type \' xoe\' into strip: why did the e of “love” go too?'],
    ], { kind: 'pymethods', s: '  xoxo love xoxo   ', a: 'xo', b: '', methods: ['count', 'replace', 'strip', 'lstrip', 'rstrip', 'endswith'] },
    { notes: ["strip(' xoe') жиынды шеттен алады: «xoxo love xoxo» → «lov». Сұраңыз: «Неге v-да тоқтады?» (Жауабы: v жиында жоқ.)", "strip(' xoe') убирает набор с краёв: «xoxo love xoxo» → «lov». Спросите: «Почему остановилось на v?» (Ответ: v нет в наборе.)", "strip(' xoe') removes the set from the ends: “xoxo love xoxo” → “lov”. Ask: “Why did it stop at v?” (Answer: v is not in the set.)"] }), 'explain'),

    tag(play(['Өзің іске қос: мәтінді тазалау', 'Запусти сам: очистка текста', 'Run it yourself: cleaning text'], [
      ['Кіріске бос орындары көп сөйлем жаз.', 'Впиши во ввод предложение с лишними пробелами.', 'Type a sentence with extra spaces as the input.'],
      ['replace-ке үшінші аргумент 1 қосып көр.', 'Добавь в replace третий аргумент 1.', 'Add a third argument 1 to replace.'],
      ['Сөйлемдегі «a» әріптерін (бас әріппен бірге) санайтын жол қос.', 'Добавь строку, считающую буквы «a» (вместе с заглавными).', 'Add a line counting the letters “a” (capitals too).'],
    ], "s = input()\nclean = s.strip()\nprint('[' + clean + ']')\nprint('spaces inside:', clean.count(' '))\nprint(clean.replace(' ', '_'))\nprint(clean.lower().endswith('python'))", '   I love Python   ',
      ['8 минут (мысал). «a» санау: s.lower().count(\'a\'). Сұраңыз: «Неге алдымен lower()?»', '8 минут (пример). Подсчёт «a»: s.lower().count(\'a\'). Спросите: «Зачем сначала lower()?»', '8 minutes (example). Counting “a”: s.lower().count(\'a\'). Ask: “Why lower() first?”']), 'example'),
    tag(walk(['Шешілген мысал: логин жасау', 'Разобранный пример: составить логин', 'Worked example: making a login'],
      ['Пайдаланушы аты-жөнін еркін енгізеді: «  HeLLo World  ». Логин жаса: шеттерінде бос орын жоқ, бәрі кіші әріп, бос орындардың орнына _ (hello_world).', 'Пользователь вводит имя как попало: «  HeLLo World  ». Составь логин: без пробелов по краям, всё строчными, вместо пробелов _ (hello_world).', 'A user types a name any way: “  HeLLo World  ”. Make a login: no spaces at the ends, all small letters, _ instead of spaces (hello_world).'], [
      ['strip() — шеттегі бос орындарды алып тастаймыз: «HeLLo World».', 'strip() — убираем пробелы по краям: «HeLLo World».', 'strip() removes the spaces at the ends: “HeLLo World”.'],
      ['lower() — бәрін кіші әріпке: «hello world».', 'lower() — всё строчными: «hello world».', 'lower() makes everything small: “hello world”.'],
      ["replace(' ', '_') — ортадағы бос орынды ауыстырамыз: «hello_world».", "replace(' ', '_') — заменяем пробел в середине: «hello_world».", "replace(' ', '_') replaces the space in the middle: “hello_world”."],
      ['Рет маңызды: replace-ті strip-тен бұрын шақырсақ, шеттегі бос орындар да _ болып кетеді.', 'Порядок важен: если вызвать replace до strip, края тоже станут _.', 'Order matters: calling replace before strip turns the edge spaces into _ as well.'],
    ], same("login = input().strip().lower().replace(' ', '_')\nprint(login)")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ["s = 'Mississippi'. Нәтижені тырнақшасыз жаз.", "s = 'Mississippi'. Пиши результат без кавычек.", "s = 'Mississippi'. Type the result without quotes."], [
      { title: same('count'), prompt: ["print(s.count('ss')) не шығарады?", "Что выведет print(s.count('ss'))?", "What does print(s.count('ss')) print?"], accept: ['2'] },
      { title: same('replace'), prompt: ["print(s.replace('ss', 'SS')) не шығарады?", "Что выведет print(s.replace('ss', 'SS'))?", "What does print(s.replace('ss', 'SS')) print?"], accept: ['MiSSiSSippi', "'MiSSiSSippi'"] },
      { title: ['★ Тізбек', '★ Цепочка', '★ Chain'], prompt: ["print(s.lower().count('i') + len(s.strip('M'))) не шығарады?", "Что выведет print(s.lower().count('i') + len(s.strip('M')))?", "What does print(s.lower().count('i') + len(s.strip('M'))) print?"], accept: ['14'],
        why: ["i әрпі 4 рет; strip('M') басындағы M-ді алады, 10 символ қалады: 4 + 10 = 14.", "Буква i — 4 раза; strip('M') убирает M в начале, остаётся 10 символов: 4 + 10 = 14.", "i occurs 4 times; strip('M') removes the leading M, 10 characters are left: 4 + 10 = 14."] },
    ], { notes: ['Жауаптар: 2, MiSSiSSippi, 14.', 'Ответы: 2, MiSSiSSippi, 14.', 'Answers: 2, MiSSiSSippi, 14.'] }), 'practice'),
    tag(pyTask(['L1. «hi» санау', 'L1. Посчитать «hi»', 'L1. Count “hi”'], ['Жол берілген. Онда «hi» неше рет кездесетінін шығар.\nМысал: hihihello → 2', 'Дана строка. Выведи, сколько раз в ней встречается «hi».\nПример: hihihello → 2', 'A string is given. Print how many times “hi” occurs in it.\nExample: hihihello → 2'], {
      starter: 's = input()\n', points: 2,
      tests: [{ input: 'hihihello', out: '2' }, { input: 'hello', out: '0' }, { input: 'hhiihi', out: '2', hidden: true }, { input: 'Hi hi HI', out: '1', hidden: true }],
      ref: "s = input()\nprint(s.count('hi'))",
      hints: [['count әдісі бір жолда шешеді.', 'Метод count решает в одну строку.', 'The count method does it in one line.'], ["print(s.count('hi'))", "print(s.count('hi'))", "print(s.count('hi'))"]],
    }), 'practice'),
    tag(pyTask(['L2. Логин', 'L2. Логин', 'L2. Login'], ['Аты-жөні еркін енгізілген (шеттерінде бос орын, кез келген регистр). Логин шығар: шеттерінде бос орын жоқ, бәрі кіші әріп, әр бос орынның орнына _.\nМысал: «  HeLLo World  » → hello_world', 'Имя введено как попало (пробелы по краям, любой регистр). Выведи логин: без пробелов по краям, всё строчными, каждый пробел заменён на _.\nПример: «  HeLLo World  » → hello_world', 'A name is typed any way (spaces at the ends, any case). Print a login: no spaces at the ends, all small letters, every space replaced by _.\nExample: “  HeLLo World  ” → hello_world'], {
      starter: 's = input()\n', points: 3,
      tests: [{ input: '  HeLLo World  ', out: 'hello_world' }, { input: 'Dana', out: 'dana' }, { input: '   Aidar   Serik ', out: 'aidar___serik', hidden: true }, { input: 'A B C', out: 'a_b_c', hidden: true }],
      ref: "s = input()\nprint(s.strip().lower().replace(' ', '_'))",
      hints: [['Үш әдіс керек: strip, lower, replace.', 'Нужны три метода: strip, lower, replace.', 'You need three methods: strip, lower, replace.'], ['Рет: алдымен strip, әйтпесе шеттегі бос орындар да _ болады.', 'Порядок: сначала strip, иначе края тоже станут _.', 'Order: strip first, or the edge spaces become _ too.']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Сөзді жасыру', 'L3 ★. Скрыть слово', 'L3 ★. Hide a word'], ['Бірінші жолда сөйлем, екіншіде сөз. Сөйлемдегі осы сөздің әр кездесуін ұзындығы бірдей * белгілеріне ауыстырып шығар.\nМысал: This is bad, so bad және bad → This is ***, so ***', 'В первой строке предложение, во второй слово. Замени каждое вхождение слова звёздочками той же длины и выведи.\nПример: This is bad, so bad и bad → This is ***, so ***', 'The first line is a sentence, the second a word. Replace every match of the word with as many * as it has letters and print it.\nExample: This is bad, so bad and bad → This is ***, so ***'], {
      starter: 's = input()\nw = input()\n', points: 4,
      tests: [{ input: 'This is bad, so bad\nbad', out: 'This is ***, so ***' }, { input: 'hello world\no', out: 'hell* w*rld' }, { input: 'no match here\nxyz', out: 'no match here', hidden: true }, { input: 'aaaa\naa', out: '****', hidden: true }],
      ref: "s = input()\nw = input()\nprint(s.replace(w, '*' * len(w)))",
      hints: [["Жұлдызшалар: '*' * len(w).", "Звёздочки: '*' * len(w).", "The stars: '*' * len(w)."], ['s.replace(w, …) — әр кездесу ауысады.', 's.replace(w, …) — заменит каждое вхождение.', 's.replace(w, …) replaces every match.']],
    }), 'practice'),

    tag(quiz(['Тест: count', 'Тест: count', 'Test: count'], ["s = 'There are lots of string methods'. print(s.count('e')) не шығарады?", "s = 'There are lots of string methods'. Что выведет print(s.count('e'))?", "s = 'There are lots of string methods'. What does print(s.count('e')) print?"], [same('3'), same('4'), same('5'), same('1')], 1,
      ['There (2), are (1), methods (1): барлығы 4.', 'There (2), are (1), methods (1): всего 4.', 'There (2), are (1), methods (1): 4 in total.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: strip', 'Тест: strip', 'Test: strip'], ["len('   Hello   '.strip()) неге тең?", "Чему равно len('   Hello   '.strip())?", "What is len('   Hello   '.strip())?"], [same('5'), same('8'), same('11'), same('3')], 0,
      ['Екі шеттегі бос орындар кетеді, Hello қалады: 5.', 'Пробелы с обоих краёв уходят, остаётся Hello: 5.', 'The spaces at both ends go and Hello stays: 5.']), 'check'),
    tag(quiz(['Тест: replace', 'Тест: replace', 'Test: replace'], ["print('cold, cold heart'.replace('cold', 'hurt', 1)) не шығарады?", "Что выведет print('cold, cold heart'.replace('cold', 'hurt', 1))?", "What does print('cold, cold heart'.replace('cold', 'hurt', 1)) print?"],
      [same('hurt, hurt heart'), same('hurt, cold heart'), same('cold, hurt heart'), same('cold, cold heart')], 1,
      ['Үшінші аргумент 1: тек бірінші cold ауысады.', 'Третий аргумент 1: заменится только первое cold.', 'The third argument is 1: only the first cold is replaced.']), 'check'),
    reflect(),
  ],
};
