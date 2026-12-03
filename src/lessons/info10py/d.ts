// 3.4 Python-дағы функциялар: def, шақыру, параметр мен аргумент, return және print, None, жергілікті және глобал айнымалылар.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P4: LabLesson = {
  id: 'info10-py-4',
  title: ['3.4 Python-дағы функциялар', '3.4 Функции в Python', '3.4 Functions in Python'],
  summary: ['Функция — атауы бар код блогы. def арқылы жасау, шақыру, параметрлер мен аргументтер, return және оның print-тен айырмасы, None, жергілікті және глобал айнымалылар.',
    'Функция — блок кода с именем. Создание через def, вызов, параметры и аргументы, return и его отличие от print, None, локальные и глобальные переменные.',
    'A function is a named block of code. Making one with def, calling it, parameters and arguments, return and how it differs from print, None, local and global variables.'],
  objectives: [
    ['Параметрлері бар функцияны def арқылы жазып, оны әртүрлі аргументтермен шақыру', 'Писать функцию с параметрами через def и вызывать её с разными аргументами', 'Write a function with parameters using def and call it with different arguments'],
    ['return мен print айырмасын түсіндіріп, нәтижесін қайтаратын функция жазу', 'Объяснять разницу между return и print и писать функцию, возвращающую результат', 'Explain the difference between return and print and write a function that returns its result'],
    ['Жергілікті және глобал айнымалыны ажырату', 'Различать локальную и глобальную переменную', 'Tell local and global variables apart'],
  ],
  terms: [
    ['function', 'Функция — атауы бар, қайта шақырылатын код блогы', 'Функция — блок кода с именем, который можно вызывать снова', 'A named block of code that can be called again'],
    ['parameter / argument', 'Параметр — def-тегі атау; аргумент — шақырғанда берілетін мән', 'Параметр — имя в def; аргумент — значение при вызове', 'A parameter is the name in def; an argument is the value given in a call'],
    ['return', 'Функцияның нәтижесін шақырған жерге қайтарады', 'Возвращает результат функции туда, где её вызвали', 'Sends the function’s result back to where it was called'],
    ['local variable', 'Жергілікті айнымалы — тек функция ішінде бар', 'Локальная переменная — есть только внутри функции', 'A variable that exists only inside the function'],
  ],
  plan: plan10('3.4', ['Жолдармен және олардың әдістерімен жұмыс істейді (3.1–3.3); if және цикл жазады; print, len, input сияқты дайын функцияларды біледі.', 'Работают со строками и их методами (3.1–3.3); пишут if и циклы; знают готовые функции print, len, input.', 'They work with strings and their methods (3.1–3.3), write if and loops, and know ready-made functions like print, len and input.'], {
    aim: ['Барлық оқушылар: параметрлі функцияны def арқылы жазып, шақырады. Көпшілігі: нәтижені return арқылы қайтарып, print-пен айырмасын түсіндіреді; True / False қайтаратын функция жазады. Кейбірі: бір функцияны циклде қайта шақырып, сандық түбірді табады (★).',
      'Все ученики: пишут функцию с параметрами через def и вызывают её. Большинство: возвращают результат через return и объясняют отличие от print; пишут функцию, возвращающую True / False. Некоторые: многократно вызывают одну функцию в цикле и находят цифровой корень (★).',
      'All students write a function with parameters using def and call it. Most return the result with return and explain how it differs from print; write a function that returns True / False. Some call one function again and again in a loop to find the digital root (★).'],
    diff: ['L1: тіктөртбұрыштың периметрі. L2: кібісе жыл (True / False). L3 (★): сандық түбір. Симуляцияда үш бағдарламаны жол-жолымен көруге болады; қиналған оқушыға «Кеңес» ашылады.',
      'L1: периметр прямоугольника. L2: високосный год (True / False). L3 (★): цифровой корень. В симуляции три программы можно пройти построчно; затрудняющемуся открывается «Подсказка».',
      'L1: the perimeter of a rectangle. L2: a leap year (True / False). L3 (★): the digital root. Three programs can be stepped through line by line in the simulation; a student who is stuck opens a hint.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «x = double(5) неге None береді?»',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «почему x = double(5) даёт None?»',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “why does x = double(5) give None?”'],
    d: [['Жол әдістері және функцияның қажеттігі туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о методах строк и о том, зачем нужны функции', 'Answers two questions on string methods and why functions are needed'],
      ['Беттерді оқиды; симуляцияда үш бағдарламаны жол-жолымен өтіп, жиектерді бақылайды', 'Читает страницы; в симуляции проходит три программы построчно и следит за кадрами', 'Reads the pages; steps through three programs in the simulation and watches the frames'],
      ['Мысалды іске қосып өзгертеді, мұғаліммен max3 функциясын жазады', 'Запускает и меняет пример, с учителем пишет функцию max3', 'Runs and changes the example; writes the function max3 with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда «print пе, return ба?» бағдарламасын қадамдап көрсетеді', 'Объясняет страницы; в симуляции по шагам показывает программу «print или return?»', 'Explains the pages; steps through “print or return?” in the simulation'],
      ['max3 функциясын тақтада бірге жазып, үш түрлі аргументпен шақырады', 'Пишет на доске вместе функцию max3 и вызывает её с тремя наборами аргументов', 'Writes max3 with the class on the board and calls it with three sets of arguments'],
      ['Пульттен бақылайды; None шығарған оқушыдан return бар-жоғын тексеруді сұрайды', 'Следит на пульте; ученика, получившего None, просит проверить, есть ли return', 'Watches the remote; asks a student who got None to check for return'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.4 Python-дағы функциялар', '3.4 Функции в Python', '3.4 Functions in Python'], 'py-def'),
    tag(quiz(['Қайталау: әдіс', 'Повторение: метод', 'Review: method'], ["print('ab'.upper() * 2) не шығарады?", "Что выведет print('ab'.upper() * 2)?", "What does print('ab'.upper() * 2) print?"],
      [same('abab'), same('ABAB'), same('AB2'), same('TypeError')], 1,
      ["Алдымен upper(): 'AB', сосын * 2: 'ABAB'.", "Сначала upper(): 'AB', затем * 2: 'ABAB'.", "First upper() gives 'AB', then * 2 gives 'ABAB'."]), 'warmup',
      ['5 минут. Айтыңыз: «upper() — біреу жазып қойған функция. Бүгін өз функциямызды жазамыз.»', '5 минут. Скажите: «upper() — функция, которую кто-то уже написал. Сегодня напишем свою.»', '5 minutes. Say: “upper() is a function someone already wrote. Today we write our own.”']),
    tag(quiz(['Ойлан: неге функция?', 'Подумай: зачем функция?', 'Think: why functions?'], ['Бағдарламада бірдей 5 жолдық код 10 жерде қайталанады. Ең жақсы шешім?', 'В программе одинаковые 5 строк кода повторяются в 10 местах. Лучшее решение?', 'The same 5 lines of code repeat in 10 places of a program. The best fix?'], [
      ['10 рет көшіре беру', 'Копировать 10 раз', 'Copy it 10 times'], ['Бір функция жазып, 10 рет шақыру', 'Написать одну функцию и вызвать 10 раз', 'Write one function and call it 10 times'], ['Кодты бір жолға сыйғызу', 'Втиснуть код в одну строку', 'Squeeze the code onto one line'], ['Бағдарламаны екіге бөлу', 'Разделить программу на две', 'Split the program in two']], 1,
      ['Функция кодты бір рет жазып, көп рет қолдануға мүмкіндік береді. Қате болса, бір жерде түзетесің.', 'Функция позволяет написать код один раз и использовать много раз. Ошибку исправляешь в одном месте.', 'A function lets you write code once and use it many times. A bug is fixed in one place.']), 'warmup'),

    tag(page('explain', ['Функция деген не', 'Что такое функция', 'What a function is'], [
      ['def атау(параметрлер): — функцияның басы', 'def имя(параметры): — начало функции', 'def name(parameters): starts a function'],
      ['Денесі 4 бос орынмен шегініп жазылады', 'Тело пишется с отступом в 4 пробела', 'The body is indented by 4 spaces'],
      ['def тек жасайды, шақырғанда ғана орындалады', 'def только создаёт, выполняется при вызове', 'def only makes it; it runs when called'],
      ['Бір рет жаз — көп рет шақыр', 'Написал раз — вызывай много раз', 'Write once, call many times'],
    ], {
      code: "def area(w, h):\n    s = w * h\n    return s\n\nprint(area(3, 4))   # 12\nprint(area(5, 2))   # 10",
      read: [`# Неге?

Сен бұрыннан функцияларды қолданып келесің: \`print()\`, \`len()\`, \`input()\`. Оларды біреу жазып қойған, сен тек атауын шақырасың. Өз бағдарламаңда бір әрекет бірнеше рет қажет болса, оны да **функцияға** айналдырған дұрыс: код қысқарады, оқуға жеңіл болады, қате табылса, бір жерде ғана түзетіледі.

# Қалай?

Функция **def** кілт сөзімен жасалады (1-сурет):

- \`def\`, сосын функцияның **атауы** (айнымалының атауы сияқты ережемен);
- жақшада **параметрлер** — функция қабылдайтын мәндердің атаулары (бос болуы мүмкін);
- жолдың соңында **қос нүкте** \`:\`;
- төменде 4 бос орынмен шегініп жазылған **дене** — функцияның командалары.

\`def\` функцияны тек **жасайды**, бірақ орындамайды. Функция **шақырғанда** ғана орындалады: \`area(3, 4)\`. Шақыру алдында функция жазылып қойған болуы керек, әйтпесе NameError шығады.

# Мысал

\`area(w, h)\` тіктөртбұрыштың ауданын есептейді. Оны бір рет жазып, кез келген өлшеммен шақырамыз: \`area(3, 4)\` = 12, \`area(5, 2)\` = 10.

# Жиі қате

Шегіністі ұмыту немесе араластыру. Функцияның денесі def-тен кейін бірдей шегініспен тұруы керек; әйтпесе IndentationError шығады.`,
        `# Зачем?

Ты уже пользуешься функциями: \`print()\`, \`len()\`, \`input()\`. Их кто-то написал, ты только вызываешь по имени. Если в твоей программе одно действие нужно несколько раз, его тоже стоит превратить в **функцию**: код короче, читать легче, а ошибку исправляешь в одном месте.

# Как?

Функцию создают словом **def** (рисунок 1):

- \`def\`, затем **имя** функции (по тем же правилам, что имя переменной);
- в скобках **параметры** — имена значений, которые функция принимает (могут быть пустыми);
- в конце строки **двоеточие** \`:\`;
- ниже, с отступом в 4 пробела, **тело** — команды функции.

\`def\` только **создаёт** функцию, но не выполняет её. Функция выполняется, только когда её **вызывают**: \`area(3, 4)\`. Перед вызовом функция уже должна быть написана, иначе будет NameError.

# Пример

\`area(w, h)\` считает площадь прямоугольника. Пишем её один раз и вызываем с любыми размерами: \`area(3, 4)\` = 12, \`area(5, 2)\` = 10.

# Частая ошибка

Забыть отступ или смешать отступы. Тело функции после def должно стоять с одинаковым отступом, иначе будет IndentationError.`,
        `# Why?

You already use functions: \`print()\`, \`len()\`, \`input()\`. Someone wrote them and you only call them by name. When your own program needs the same action several times, make it a **function** too: the code gets shorter and easier to read, and a bug is fixed in one place.

# How?

A function is made with the keyword **def** (figure 1):

- \`def\`, then the function's **name** (same rules as a variable name);
- in brackets, the **parameters** — names for the values the function takes (may be empty);
- a **colon** \`:\` at the end of the line;
- below it, indented by 4 spaces, the **body** — the function's commands.

\`def\` only **makes** the function; it does not run it. The function runs only when it is **called**: \`area(3, 4)\`. It must be written before the call, or you get a NameError.

# Example

\`area(w, h)\` works out the area of a rectangle. We write it once and call it with any sizes: \`area(3, 4)\` is 12, \`area(5, 2)\` is 10.

# Common mistake

Forgetting the indent, or mixing indents. The body after def must have the same indent throughout, or you get an IndentationError.`],
      figs: [{ art: 'py-def', cap: ['def, атау, параметрлер, қос нүкте, дене', 'def, имя, параметры, двоеточие, тело', 'def, name, parameters, colon, body'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «area функциясында w мен h не үшін керек?» (Жауабы: әр шақыруда басқа өлшем беру үшін.)', '10 минут: три страницы и симуляция. Спросите: «Зачем в area нужны w и h?» (Ответ: чтобы при каждом вызове давать другие размеры.)', '10 minutes: three pages and the simulation. Ask: “Why does area need w and h?” (Answer: to give other sizes at each call.)'],
    }), 'explain'),
    tag(page('explain', ['Параметр, аргумент және return', 'Параметр, аргумент и return', 'Parameter, argument and return'], [
      ['Аргументтер параметрлерге ретімен жазылады', 'Аргументы записываются в параметры по порядку', 'Arguments go into the parameters in order'],
      ['return нәтижені шақырған жерге қайтарады', 'return возвращает результат туда, где вызвали', 'return sends the result back to where it was called'],
      ['print тек экранға шығарады', 'print только выводит на экран', 'print only shows it on the screen'],
      ['return жоқ функция None қайтарады', 'Функция без return возвращает None', 'A function without return gives back None'],
    ], {
      code: "def double(n):\n    return n * 2\n\nx = double(5) + 1\nprint(x)   # 11",
      read: [`# Неге?

Функцияның есептеген нәтижесімен әрі қарай жұмыс істеу керек: оны айнымалыға сақтау, басқа санға қосу, шартта тексеру. Ол үшін функция нәтижені **қайтаруы** керек.

# Қалай?

**Параметр** — def жолындағы атау (\`w\`, \`h\`). **Аргумент** — шақырғанда берілетін нақты мән (\`3\`, \`4\`). Шақырғанда аргументтер параметрлерге **ретімен** жазылады: бірінші аргумент бірінші параметрге (1-сурет).

**return** функцияны тоқтатып, мәнді шақырған жерге қайтарады. Сондықтан \`a = area(3, 4)\` жазуына болады: \`area(3, 4)\` орнына 12 тұрады.

\`print\` пен \`return\` — әртүрлі нәрсе (2-сурет). \`print\` мәнді тек **экранға шығарады**, бағдарлама оны қолдана алмайды. Функцияда \`return\` болмаса, ол арнайы **None** («ештеңе жоқ») мәнін қайтарады.

# Мысал

\`def double(n): return n * 2\` болса, \`double(5) + 1\` = 11. Ал \`return\`-нің орнына \`print(n * 2)\` жазсақ, \`double(5)\` экранға 10 шығарады, бірақ \`double(5) + 1\` «TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'» береді.

# Жиі қате

Нәтижені \`print\` арқылы «қайтару». Тест бағдарламаның шығысын тексерсе, бір қарағанда дұрыс көрінеді, бірақ функцияны басқа есепте қолданғанда None шығады. Есептейтін функция \`return\` жазуы керек.`,
        `# Зачем?

С результатом функции нужно работать дальше: сохранить в переменную, прибавить к другому числу, проверить в условии. Для этого функция должна результат **возвращать**.

# Как?

**Параметр** — имя в строке def (\`w\`, \`h\`). **Аргумент** — конкретное значение при вызове (\`3\`, \`4\`). При вызове аргументы записываются в параметры **по порядку**: первый аргумент — в первый параметр (рисунок 1).

**return** останавливает функцию и возвращает значение туда, где её вызвали. Поэтому можно писать \`a = area(3, 4)\`: на месте \`area(3, 4)\` окажется 12.

\`print\` и \`return\` — разные вещи (рисунок 2). \`print\` только **выводит** значение на экран, программа не может им воспользоваться. Если в функции нет \`return\`, она возвращает особое значение **None** («ничего»).

# Пример

Если \`def double(n): return n * 2\`, то \`double(5) + 1\` = 11. А если вместо \`return\` написать \`print(n * 2)\`, \`double(5)\` выведет 10, но \`double(5) + 1\` даст «TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'».

# Частая ошибка

«Возвращать» результат через \`print\`. Если тест проверяет вывод, на первый взгляд всё верно, но при использовании функции в другой задаче выйдет None. Функция, которая считает, должна писать \`return\`.`,
        `# Why?

You need to keep working with what a function works out: store it, add it to another number, test it in a condition. For that the function must **return** its result.

# How?

A **parameter** is the name in the def line (\`w\`, \`h\`). An **argument** is the actual value given in a call (\`3\`, \`4\`). In a call the arguments go into the parameters **in order**: the first argument into the first parameter (figure 1).

**return** stops the function and sends a value back to where it was called. That is why you can write \`a = area(3, 4)\`: \`area(3, 4)\` is replaced by 12.

\`print\` and \`return\` are different things (figure 2). \`print\` only **shows** a value on the screen; the program cannot use it. A function without \`return\` gives back the special value **None** (“nothing”).

# Example

With \`def double(n): return n * 2\`, \`double(5) + 1\` is 11. Writing \`print(n * 2)\` instead of \`return\` makes \`double(5)\` show 10, but \`double(5) + 1\` raises “TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'”.

# Common mistake

“Returning” a result with \`print\`. If a test only checks the output it looks right at first, but using the function in another task gives None. A function that works something out should use \`return\`.`],
      figs: [{ art: 'py-callflow', cap: ['Шақыру функцияға кіріп, мәнмен оралады', 'Вызов входит в функцию и возвращается со значением', 'A call goes into the function and comes back with a value'] },
        { art: 'py-return-print', cap: ['print көрсетеді, return қайтарады', 'print показывает, return возвращает', 'print shows, return gives back'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: функция шақырылғанда', 'Симуляция: когда функцию вызывают', 'Simulation: when a function is called'], [
      ['«Шақыру және return»: area-ға өз сандарыңды беріп, қадамдап өт.', '«Вызов и return»: дай area свои числа и пройди по шагам.', '“Call and return”: give area your own numbers and step through.'],
      ['Функцияның жиегі (күлгін) қашан ашылып, қашан жабылады?', 'Когда открывается и закрывается кадр функции (фиолетовый)?', 'When does the function’s frame (purple) open and close?'],
      ['«print пе, return ба?»: x неге None болды?', '«print или return?»: почему x стал None?', '“print or return?”: why did x become None?'],
    ], { kind: 'pyfunc', ex: 'call' }, { notes: ['Үш қойындыны да көрсетіңіз. «Жергілікті / глобал» қойындысында 4-қадам алдында сұраңыз: «Глобал total өзгере ме?» (Жауабы: жоқ.)', 'Покажите все три вкладки. Во вкладке «Локальная / глобальная» перед шагом 4 спросите: «Изменится ли глобальная total?» (Ответ: нет.)', 'Show all three tabs. On “Local / global”, before step 4, ask: “Will the global total change?” (Answer: no.)'] }), 'explain'),
    tag(page('explain', ['Жергілікті және глобал айнымалылар', 'Локальные и глобальные переменные', 'Local and global variables'], [
      ['Функция ішінде жасалған айнымалы — жергілікті', 'Переменная, созданная в функции, — локальная', 'A variable made inside a function is local'],
      ['Жергілікті айнымалы return-нен кейін жойылады', 'Локальная переменная исчезает после return', 'A local variable disappears after return'],
      ['Функция сырттағы айнымалыны оқи алады', 'Функция может читать переменную снаружи', 'A function can read a variable from outside'],
      ['Нәтижені return арқылы бер, global-ды қажетсіз қолданба', 'Отдавай результат через return, без лишнего global', 'Hand results back with return, not with global'],
    ], {
      code: "total = 0\ndef add(x, y):\n    total = x + y    # a new, local total\n    return total\n\ntotal = add(10, 20)\nprint(total)        # 30",
      read: [`# Неге?

Үлкен бағдарламада айнымалылар көп болады. Егер әр функция кез келген айнымалыны өзгерте алса, қате қай жерде екенін табу қиын. Сондықтан Python айнымалыларды **көріну аймағы** (область видимости, scope) бойынша бөледі.

# Қалай?

- **Жергілікті** (локальная, local) айнымалы — функцияның ішінде жасалған айнымалы және оның параметрлері. Ол функция жұмыс істеп тұрғанда ғана бар, \`return\`-нен кейін жойылады (1-сурет).
- **Глобал** (глобальная, global) айнымалы — функциялардан тыс жасалған айнымалы. Функция оны **оқи** алады.

Функцияның ішінде \`total = …\` деп жазсақ, Python **жаңа жергілікті** \`total\` жасайды, ал сырттағы \`total\` өзгермейді. Сыртқысын өзгерту үшін \`global total\` деп жазуға болады, бірақ бұл бағдарламаны түсініксіз етеді. Дұрыс жол — нәтижені \`return\` арқылы қайтарып, сыртта айнымалыға жазу.

# Мысал

\`total = 0\`, функция ішінде \`total = x + y\`, сосын \`add(10, 20)\` және \`print(total)\` — экранға **0** шығады: функция тек өзінің total-ын өзгертті. Ал \`total = add(10, 20)\` деп жазсақ, 30 шығады.

# Жиі қате

Функция ішінде жасалған айнымалыны сыртта қолдану: \`def f(): r = 5\`, сосын \`print(r)\` — NameError, себебі r тек функция ішінде болған.`,
        `# Зачем?

В большой программе много переменных. Если бы любая функция могла менять любую переменную, искать ошибку было бы трудно. Поэтому Python делит переменные по **области видимости** (scope).

# Как?

- **Локальная** (local) переменная — переменная, созданная внутри функции, и её параметры. Она существует только пока функция работает и исчезает после \`return\` (рисунок 1).
- **Глобальная** (global) переменная — создана вне функций. Функция может её **читать**.

Если внутри функции написать \`total = …\`, Python создаст **новую локальную** \`total\`, а внешняя \`total\` не изменится. Чтобы изменить внешнюю, можно написать \`global total\`, но это делает программу запутанной. Правильный путь — вернуть результат через \`return\` и записать его в переменную снаружи.

# Пример

\`total = 0\`, внутри функции \`total = x + y\`, затем \`add(10, 20)\` и \`print(total)\` — выведется **0**: функция изменила только свою total. А если написать \`total = add(10, 20)\`, выведется 30.

# Частая ошибка

Использовать снаружи переменную, созданную внутри функции: \`def f(): r = 5\`, затем \`print(r)\` — NameError, потому что r была только внутри функции.`,
        `# Why?

A large program has many variables. If any function could change any variable, finding a bug would be hard. So Python splits variables by **scope**.

# How?

- A **local** variable is one made inside a function, together with its parameters. It exists only while the function runs and disappears after \`return\` (figure 1).
- A **global** variable is made outside all functions. A function can **read** it.

Writing \`total = …\` inside a function makes Python create a **new local** \`total\`; the \`total\` outside does not change. You could write \`global total\` to change the outer one, but that makes a program confusing. The right way is to send the result back with \`return\` and store it outside.

# Example

\`total = 0\`, inside the function \`total = x + y\`, then \`add(10, 20)\` and \`print(total)\` prints **0**: the function changed only its own total. Writing \`total = add(10, 20)\` prints 30.

# Common mistake

Using outside a variable that was made inside a function: \`def f(): r = 5\`, then \`print(r)\` — NameError, because r existed only inside the function.`],
      figs: [{ art: 'py-scope', cap: ['Жергілікті атаулар функцияның ішінде ғана тұрады', 'Локальные имена живут только внутри функции', 'Local names live only inside the function'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: функция', 'Запусти сам: функция', 'Run it yourself: a function'], [
      ['Кіріске басқа атты жаз.', 'Впиши во ввод другое имя.', 'Type another name as the input.'],
      ['greet-ке екінші параметр age қосып, жасты да шығар.', 'Добавь в greet второй параметр age и выведи возраст.', 'Add a second parameter age to greet and print the age too.'],
      ['return-ді print-ке ауыстырып көр: не өзгерді?', 'Замени return на print: что изменилось?', 'Swap return for print: what changed?'],
    ], "def greet(name):\n    return 'Hello, ' + name.capitalize() + '!'\n\nname = input()\nmessage = greet(name)\nprint(message)\nprint(len(message))", 'berik',
      ['8 минут (мысал). return-ді print-ке ауыстырғанда len(message) TypeError береді. Сұраңыз: «Неге?» (Жауабы: message = None.)', '8 минут (пример). Если заменить return на print, len(message) даст TypeError. Спросите: «Почему?» (Ответ: message = None.)', '8 minutes (example). Swapping return for print makes len(message) raise TypeError. Ask: “Why?” (Answer: message is None.)']), 'example'),
    tag(walk(['Шешілген мысал: max3 функциясы', 'Разобранный пример: функция max3', 'Worked example: the function max3'],
      ['Үш санның ең үлкенін қайтаратын max3(a, b, c) функциясын дайын max()-сыз жаз және оны екі рет шақыр.', 'Напиши функцию max3(a, b, c), возвращающую наибольшее из трёх чисел, без готовой max(), и вызови её дважды.', 'Write max3(a, b, c) that returns the largest of three numbers without the built-in max(), and call it twice.'], [
      ['Атауы мен параметрлері: def max3(a, b, c):', 'Имя и параметры: def max3(a, b, c):', 'Name and parameters: def max3(a, b, c):'],
      ['Ең үлкені әзірге a деп аламыз: m = a. Сосын b > m болса, m = b; c > m болса, m = c.', 'Считаем пока наибольшим a: m = a. Затем если b > m, то m = b; если c > m, то m = c.', 'Take a as the largest so far: m = a. Then if b > m, m = b; if c > m, m = c.'],
      ['return m — нәтижені қайтарамыз, print емес.', 'return m — возвращаем результат, а не print.', 'return m — return the result, not print it.'],
      ['Тексеру: max3(4, 9, 2) = 9, max3(-1, -5, -3) = -1.', 'Проверка: max3(4, 9, 2) = 9, max3(-1, -5, -3) = -1.', 'Check: max3(4, 9, 2) is 9, max3(-1, -5, -3) is -1.'],
    ], same('def max3(a, b, c):\n    m = a\n    if b > m:\n        m = b\n    if c > m:\n        m = c\n    return m')), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Бағдарлама не шығарады? Тек нәтижені жаз.', 'Что выведет программа? Пиши только результат.', 'What does the program print? Type only the result.'], [
      { title: same('f(4)'), prompt: ['def f(x):\n    return x * 2 + 1\nprint(f(4))', 'def f(x):\n    return x * 2 + 1\nprint(f(4))', 'def f(x):\n    return x * 2 + 1\nprint(f(4))'], accept: ['9'] },
      { title: ['Аймақ', 'Область', 'Scope'], prompt: ['x = 5\ndef g():\n    x = 10\ng()\nprint(x)', 'x = 5\ndef g():\n    x = 10\ng()\nprint(x)', 'x = 5\ndef g():\n    x = 10\ng()\nprint(x)'], accept: ['5'],
        why: ['g ішіндегі x = 10 — жаңа жергілікті айнымалы. Глобал x өзгермеді: 5.', 'x = 10 внутри g — новая локальная переменная. Глобальная x не изменилась: 5.', 'x = 10 inside g is a new local variable. The global x did not change: 5.'] },
      { title: ['★ Параметрлер', '★ Параметры', '★ Parameters'], prompt: ['def p(a, b):\n    a += b\n    b += a\n    return a + b\nprint(p(3, 5))', 'def p(a, b):\n    a += b\n    b += a\n    return a + b\nprint(p(3, 5))', 'def p(a, b):\n    a += b\n    b += a\n    return a + b\nprint(p(3, 5))'], accept: ['21'],
        why: ['a = 3 + 5 = 8, b = 5 + 8 = 13, a + b = 21.', 'a = 3 + 5 = 8, b = 5 + 8 = 13, a + b = 21.', 'a = 3 + 5 = 8, b = 5 + 8 = 13, a + b = 21.'] },
    ], { notes: ['Жауаптар: 9, 5, 21.', 'Ответы: 9, 5, 21.', 'Answers: 9, 5, 21.'] }), 'practice'),
    tag(pyTask(['L1. Периметр', 'L1. Периметр', 'L1. Perimeter'], ['perimeter(a, b) функциясын жаз: ол қабырғалары a және b тіктөртбұрыштың периметрін қайтарсын. Екі бүтін санды бір жолдан оқып, perimeter(a, b) нәтижесін шығар.\nМысал: 3 4 → 14', 'Напиши функцию perimeter(a, b), возвращающую периметр прямоугольника со сторонами a и b. Прочитай два целых числа из одной строки и выведи perimeter(a, b).\nПример: 3 4 → 14', 'Write perimeter(a, b) that returns the perimeter of a rectangle with sides a and b. Read two whole numbers from one line and print perimeter(a, b).\nExample: 3 4 → 14'], {
      starter: 'def perimeter(a, b):\n    pass  # TODO\n\na, b = map(int, input().split())\nprint(perimeter(a, b))\n', points: 2,
      tests: [{ input: '3 4', out: '14' }, { input: '10 10', out: '40' }, { input: '0 7', out: '14', hidden: true }, { input: '123 456', out: '1158', hidden: true }],
      ref: 'def perimeter(a, b):\n    return 2 * (a + b)\n\na, b = map(int, input().split())\nprint(perimeter(a, b))',
      hints: [['Периметр = 2 · (a + b).', 'Периметр = 2 · (a + b).', 'Perimeter = 2 · (a + b).'], ['Функцияның ішіне: return 2 * (a + b)', 'Внутрь функции: return 2 * (a + b)', 'Inside the function: return 2 * (a + b)']],
    }), 'practice'),
    tag(pyTask(['L2. Кібісе жыл', 'L2. Високосный год', 'L2. Leap year'], ['is_leap(year) функциясын жаз: жыл кібісе болса True, әйтпесе False қайтарсын. Жыл 4-ке бөлінсе және 100-ге бөлінбесе кібісе; 400-ге бөлінсе де кібісе. Жылды оқып, is_leap(year) нәтижесін шығар.\nМысал: 2024 → True;  1900 → False', 'Напиши функцию is_leap(year): True, если год високосный, иначе False. Год високосный, если делится на 4 и не делится на 100; если делится на 400 — тоже. Прочитай год и выведи is_leap(year).\nПример: 2024 → True;  1900 → False', 'Write is_leap(year) that returns True for a leap year, otherwise False. A year is leap if it divides by 4 and not by 100, or if it divides by 400. Read the year and print is_leap(year).\nExample: 2024 → True;  1900 → False'], {
      starter: 'def is_leap(year):\n    pass  # TODO\n\nyear = int(input())\nprint(is_leap(year))\n', points: 3,
      tests: [{ input: '2024', out: 'True' }, { input: '1900', out: 'False' }, { input: '2000', out: 'True', hidden: true }, { input: '2023', out: 'False', hidden: true }, { input: '2100', out: 'False', hidden: true }],
      ref: 'def is_leap(year):\n    return year % 4 == 0 and year % 100 != 0 or year % 400 == 0\n\nyear = int(input())\nprint(is_leap(year))',
      hints: [['Бөлінуін қалдықпен тексер: year % 4 == 0.', 'Делимость проверяй остатком: year % 4 == 0.', 'Check divisibility with the remainder: year % 4 == 0.'], ['return year % 4 == 0 and year % 100 != 0 or year % 400 == 0', 'return year % 4 == 0 and year % 100 != 0 or year % 400 == 0', 'return year % 4 == 0 and year % 100 != 0 or year % 400 == 0']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Сандық түбір', 'L3 ★. Цифровой корень', 'L3 ★. Digital root'], ['digit_sum(n) функциясы санның цифрларының қосындысын қайтарсын. Сосын n бір таңбалы болғанша n = digit_sum(n) деп қайталап, нәтижесін (сандық түбірді) шығар. 0 ≤ n ≤ 10¹⁸.\nМысал: 38 → 3 + 8 = 11 → 1 + 1 = 2', 'Функция digit_sum(n) возвращает сумму цифр числа. Затем, пока n не станет однозначным, повторяй n = digit_sum(n) и выведи результат (цифровой корень). 0 ≤ n ≤ 10¹⁸.\nПример: 38 → 3 + 8 = 11 → 1 + 1 = 2', 'The function digit_sum(n) returns the sum of a number’s digits. Then, until n has one digit, repeat n = digit_sum(n) and print the result (the digital root). 0 ≤ n ≤ 10¹⁸.\nExample: 38 → 3 + 8 = 11 → 1 + 1 = 2'], {
      starter: 'def digit_sum(n):\n    pass  # TODO\n\nn = int(input())\n', points: 4,
      tests: [{ input: '38', out: '2' }, { input: '0', out: '0' }, { input: '9875', out: '2', hidden: true }, { input: '999999999999', out: '9', hidden: true }],
      ref: 'def digit_sum(n):\n    s = 0\n    while n > 0:\n        s += n % 10\n        n //= 10\n    return s\n\nn = int(input())\nwhile n >= 10:\n    n = digit_sum(n)\nprint(n)',
      hints: [['Цифрлар: n % 10 — соңғы цифр, n //= 10 — оны алып тастау.', 'Цифры: n % 10 — последняя, n //= 10 — убрать её.', 'Digits: n % 10 is the last one, n //= 10 removes it.'], ['Сыртта: while n >= 10: n = digit_sum(n)', 'Снаружи: while n >= 10: n = digit_sum(n)', 'Outside: while n >= 10: n = digit_sum(n)']],
    }), 'practice'),

    tag(quiz(['Тест: жариялау', 'Тест: объявление', 'Test: defining'], ['Функцияны дұрыс жариялайтын жол қайсы?', 'Какая строка правильно объявляет функцию?', 'Which line defines a function correctly?'],
      [same('function print_hello():'), same('def print_hello():'), same('print_hello():'), same('def print_hello:')], 1,
      ['def, атау, жақша және қос нүкте керек. Python-да function деген сөз жоқ.', 'Нужны def, имя, скобки и двоеточие. Слова function в Python нет.', 'You need def, a name, brackets and a colon. Python has no keyword function.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: None', 'Тест: None', 'Test: None'], ['def f(n):\n    print(n + 1)\nx = f(2)\nx-тің мәні қандай?', 'def f(n):\n    print(n + 1)\nx = f(2)\nЧему равно x?', 'def f(n):\n    print(n + 1)\nx = f(2)\nWhat is x?'],
      [same('3'), same('2'), same('None'), same("'3'")], 2,
      ['Функцияда return жоқ: ол 3-ті тек шығарды, ал None қайтарды.', 'В функции нет return: она только вывела 3, а вернула None.', 'There is no return: the function printed 3 and gave back None.']), 'check'),
    tag(quiz(['Тест: параметр мен аргумент', 'Тест: параметр и аргумент', 'Test: parameter and argument'], ['def area(w, h): … ; area(3, 4). Мұндағы 3 және 4 — бұл…', 'def area(w, h): … ; area(3, 4). Здесь 3 и 4 — это…', 'def area(w, h): … ; area(3, 4). Here 3 and 4 are…'], [
      ['параметрлер', 'параметры', 'parameters'], ['аргументтер', 'аргументы', 'arguments'], ['жергілікті айнымалылар', 'локальные переменные', 'local variables'], ['қайтарылатын мәндер', 'возвращаемые значения', 'return values']], 1,
      ['Шақырғанда берілетін мәндер — аргументтер. w мен h — параметрлер.', 'Значения при вызове — аргументы. w и h — параметры.', 'The values given in a call are arguments. w and h are parameters.']), 'check'),
    reflect(),
  ],
};
