// 3.12 DFS алгоритмі: тереңдікке іздеу, visited, рекурсия және стек, байланыс компоненттері, тордағы аралдар.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

const G5 = '5 5\n0 1\n0 2\n0 3\n1 2\n2 4';
const READ = "n, m = map(int, input().split())\ngraph = {v: [] for v in range(n)}\nfor _ in range(m):\n    u, v = map(int, input().split())\n    graph[u].append(v)\n    graph[v].append(u)\n";

export const P12: LabLesson = {
  id: 'info10-py-12',
  title: ['3.12 DFS алгоритмі', '3.12 Алгоритм DFS', '3.12 The DFS algorithm'],
  summary: ['Графты аралау. Тереңдікке іздеу (DFS): мүмкіндігінше терең кіріп, сосын артқа қайту. visited тізімі, рекурсивті функция және стек, байланыс компоненттерін санау, тордағы аралдар.',
    'Обход графа. Поиск в глубину (DFS): идти как можно глубже, потом возвращаться. Список visited, рекурсивная функция и стек, подсчёт компонент связности, острова на сетке.',
    'Walking a graph. Depth-first search (DFS): go as deep as possible, then come back. The visited list, a recursive function and the stack, counting connected components, islands on a grid.'],
  objectives: [
    ['DFS-тің жұмысын visited және стек арқылы қадамдап түсіндіру', 'Объяснять по шагам работу DFS через visited и стек', 'Explain DFS step by step with visited and the stack'],
    ['DFS-ті рекурсивті функция ретінде Python-да жазу', 'Писать DFS на Python рекурсивной функцией', 'Write DFS in Python as a recursive function'],
    ['DFS арқылы практикалық есеп шешу: компоненттер, аралдар', 'Решать практические задачи через DFS: компоненты, острова', 'Solve practical problems with DFS: components, islands'],
  ],
  terms: [
    ['traversal', 'Аралау — графтың барлық төбесіне бір-бір рет бару', 'Обход — посетить каждую вершину графа по одному разу', 'Visiting every vertex of a graph once'],
    ['DFS', 'Depth-First Search — тереңдікке іздеу', 'Depth-First Search — поиск в глубину', 'Depth-First Search'],
    ['recursion', 'Рекурсия — функцияның өзін-өзі шақыруы', 'Рекурсия — вызов функцией самой себя', 'A function calling itself'],
    ['stack', 'Стек — «соңғы кірген бірінші шығады» құрылымы', 'Стек — структура «последним пришёл — первым ушёл»', 'A last-in, first-out structure'],
  ],
  plan: plan10('3.12', ['Графты сыбайлас тізіммен сақтайды (3.11); функция жазады (3.4); тізіммен, сөздікпен жұмыс істейді.', 'Хранят граф списком смежности (3.11); пишут функции (3.4); работают со списками и словарями.', 'They store a graph as an adjacency list (3.11), write functions (3.4), and work with lists and dicts.'], {
    aim: ['Барлық оқушылар: 0-төбеден DFS аралау ретін шығаратын бағдарлама жазады. Көпшілігі: барлық төбеден DFS іске қосып, компоненттер санын табады. Кейбірі: тордағы аралдар санын DFS-пен есептейді (★).',
      'Все ученики: пишут программу, выводящую порядок обхода DFS из вершины 0. Большинство: запускают DFS из каждой вершины и находят число компонент. Некоторые: считают острова на сетке через DFS (★).',
      'All students write a program that prints the DFS order from vertex 0. Most start DFS from every vertex and count the components. Some count the islands on a grid with DFS (★).'],
    diff: ['L1: DFS реті. L2: компоненттер саны (оқулықтағы init()). L3 (★): тордағы аралдар. Симуляцияда кез келген графта DFS-ті қадамдап көруге болады; «Кеңес» ашылады.',
      'L1: порядок DFS. L2: число компонент (init() из учебника). L3 (★): острова на сетке. В симуляции DFS можно пройти по шагам на любом графе; открывается «Подсказка».',
      'L1: the DFS order. L2: the number of components (init() from the textbook). L3 (★): islands on a grid. The simulation steps through DFS on any graph; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «DFS қалай жұмыс істейді?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «как работает DFS?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “how does DFS work?” (the textbook Literacy question).'],
    d: [['Сыбайлас тізім және лабиринт туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о списке смежности и лабиринте', 'Answers two questions on adjacency lists and mazes'],
      ['Беттерді оқиды; симуляцияда DFS-ті әртүрлі бастапқы төбеден қадамдап өтеді', 'Читает страницы; в симуляции проходит DFS по шагам из разных вершин', 'Reads the pages; steps through DFS from different start vertices in the simulation'],
      ['Мысалды іске қосады, мұғаліммен оқулықтағы Practice кодын түзетеді', 'Запускает пример, с учителем исправляет код Practice из учебника', 'Runs the example; fixes the textbook Practice code with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; тақтадағы графта DFS-ті бормен қадамдап көрсетеді', 'Объясняет страницы; показывает DFS мелом по шагам на графе на доске', 'Explains the pages; shows DFS step by step in chalk on a graph on the board'],
      ['Оқулықтағы кодтағы граф қатесін (4: [2, 3], ал 2: [0]) табуды сұрайды', 'Просит найти ошибку графа в коде учебника (4: [2, 3], а 2: [0])', 'Asks the class to find the graph error in the textbook code (4: [2, 3] but 2: [0])'],
      ['Пульттен бақылайды; шексіз рекурсия алған оқушыға visited-ті тексеруді ұсынады', 'Следит на пульте; ученику с бесконечной рекурсией предлагает проверить visited', 'Watches the remote; asks a student with endless recursion to check visited'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.12 DFS алгоритмі', '3.12 Алгоритм DFS', '3.12 The DFS algorithm'], 'py-dfs-steps'),
    tag(quiz(['Қайталау: сыбайлас тізім', 'Повторение: список смежности', 'Review: adjacency list'], ['Граф: 0-1, 0-2, 0-3, 1-2, 2-4. graph[2] неге тең?', 'Граф: 0-1, 0-2, 0-3, 1-2, 2-4. Чему равен graph[2]?', 'The graph: 0-1, 0-2, 0-3, 1-2, 2-4. What is graph[2]?'],
      [same('[0, 1, 4]'), same('[4]'), same('[0, 1, 2, 4]'), same('[1, 3]')], 0,
      ['2-ні 0, 1 және 4-пен қабырға қосады.', '2 соединена рёбрами с 0, 1 и 4.', '2 has edges to 0, 1 and 4.']), 'warmup',
      ['5 минут. Айтыңыз: «Граф сақталды. Енді оның барлық төбесін қалай аралап шығамыз?»', '5 минут. Скажите: «Граф сохранён. Как теперь обойти все его вершины?»', '5 minutes. Say: “The graph is stored. How do we now visit all of its vertices?”']),
    tag(quiz(['Ойлан: лабиринт', 'Подумай: лабиринт', 'Think: a maze'], ['Лабиринттен шығу үшін: жолдың бірін таңдап, тұйыққа тірелгенше жүресің, сосын соңғы айрыққа қайтып, басқа жолмен жүресің. Бұл не?', 'Чтобы выйти из лабиринта: выбираешь путь и идёшь до тупика, потом возвращаешься к последней развилке и идёшь другим путём. Что это?', 'To get out of a maze you pick a way and walk until a dead end, then go back to the last fork and try another way. What is this?'],
      [['Тереңдікке іздеу', 'Поиск в глубину', 'Depth-first search'], ['Кездейсоқ жүру', 'Случайное блуждание', 'A random walk'], ['Сұрыптау', 'Сортировка', 'Sorting'], ['Екілік іздеу', 'Двоичный поиск', 'Binary search']], 0,
      ['Дәл осылай DFS жұмыс істейді: тереңге кіріп, тұйықта артқа қайтады.', 'Именно так работает DFS: идёт вглубь, в тупике возвращается.', 'That is exactly how DFS works: in deep, back at a dead end.']), 'warmup'),

    tag(page('explain', ['Тереңдікке іздеу', 'Поиск в глубину', 'Depth-first search'], [
      ['Аралау — әр төбеге бір рет бару', 'Обход — побывать в каждой вершине один раз', 'Traversal: visit each vertex once'],
      ['DFS: көрілмеген көршіге кір, тереңге қарай жүр', 'DFS: заходи в непосещённого соседа, иди вглубь', 'DFS: step into an unvisited neighbour, go deeper'],
      ['Жаңа көрші жоқ — артқа қайт', 'Новых соседей нет — возвращайся', 'No new neighbour: go back'],
      ['visited — бір төбеге екі рет кірмеу үшін', 'visited — чтобы не зайти в вершину дважды', 'visited stops us entering a vertex twice'],
    ], {
      code: "# the textbook graph\ngraph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\n# DFS from 0, smallest neighbour first:\n# visit 0 -> 1 -> 2 -> 4, back to 2, 1, 0 -> 3\n# order: 0 1 2 4 3",
      read: [`# Неге?

**Аралау** (traversal) — графтың барлық төбесіне бір-бір реттен бару. Ол көп есептің негізі: екі қала арасында жол бар ма, желі неше бөліктен тұрады, лабиринттен шығу бар ма. Ең көп тараған екі тәсіл — **DFS** (тереңдікке) және **BFS** (енге, келесі сабақта).

# Қалай?

DFS (Depth-First Search) әр төбені екі топқа бөледі: **көрілген** (visited) және **көрілмеген**. Мақсат — әр төбені белгілеп, **циклдерде** (тұйық жолдарда) айналып қалмау. Жұмыс тәртібі (1-сурет):

1. Бастапқы төбеге кіріп, оны visited деп белгілейміз.
2. Оның көрілмеген көршісін тауып, **соған кіреміз** — тереңге қарай жүреміз.
3. Көрілмеген көрші қалмаса, келген төбемізге **артқа қайтамыз**.
4. Бастапқы төбеге қайтып, ол да біткенде — аралау аяқталды.

Қайда қайту керегін **стек** есте сақтайды: жаңа төбе стектің үстіне қосылады, артқа қайтқанда үстінен алынады.

# Мысал

Оқулықтағы графта 0-ден бастаймыз, көршілерді өсу ретімен қараймыз: 0 → 1 → 2 → 4. 4-тің жаңа көршісі жоқ — 2-ге, 1-ге, 0-ге қайтамыз. 0-дің көрілмеген көршісі 3 қалды: 0 → 3. Реті: **0 1 2 4 3**.

# Жиі қате

visited-ті ұмыту: 0 → 1 → 0 → 1 … — бағдарлама шексіз айналады. Оқулықтағы суреттерде стек басқаша салынған, бірақ аралау реті (0 1 2 4 3) бірдей.`,
        `# Зачем?

**Обход** (traversal) — побывать в каждой вершине графа по одному разу. На нём держится множество задач: есть ли дорога между двумя городами, из скольких частей состоит сеть, есть ли выход из лабиринта. Два самых распространённых способа — **DFS** (в глубину) и **BFS** (в ширину, на следующем уроке).

# Как?

DFS (Depth-First Search) делит вершины на две группы: **посещённые** (visited) и **непосещённые**. Цель — отметить каждую вершину и не застрять в **циклах**. Порядок работы (рисунок 1):

1. Заходим в начальную вершину и отмечаем её как visited.
2. Находим её непосещённого соседа и **заходим к нему** — идём вглубь.
3. Если непосещённых соседей нет, **возвращаемся** туда, откуда пришли.
4. Когда вернулись в начальную вершину и она тоже закончена — обход завершён.

Куда возвращаться, помнит **стек**: новая вершина кладётся на верх стека, при возврате снимается с верха.

# Пример

В графе из учебника начинаем с 0, соседей смотрим по возрастанию: 0 → 1 → 2 → 4. У 4 новых соседей нет — возвращаемся к 2, 1, 0. У 0 остался непосещённый сосед 3: 0 → 3. Порядок: **0 1 2 4 3**.

# Частая ошибка

Забыть visited: 0 → 1 → 0 → 1 … — программа зациклится. На рисунках учебника стек нарисован иначе, но порядок обхода (0 1 2 4 3) тот же.`,
        `# Why?

A **traversal** visits every vertex of a graph once. Many problems rest on it: is there a road between two cities, how many parts does a network have, is there a way out of a maze. The two most common ways are **DFS** (depth first) and **BFS** (breadth first, next lesson).

# How?

DFS (Depth-First Search) splits vertices into two groups: **visited** and **not visited**. The aim is to mark every vertex and not get stuck going round **cycles**. It works like this (figure 1):

1. Enter the start vertex and mark it visited.
2. Find an unvisited neighbour and **step into it**, going deeper.
3. When no unvisited neighbour is left, **go back** to where you came from.
4. When you are back at the start and it is finished too, the traversal is over.

A **stack** remembers where to go back to: a new vertex goes on top, and going back takes it off the top.

# Example

In the textbook graph we start from 0 and look at neighbours in ascending order: 0 → 1 → 2 → 4. 4 has no new neighbours, so we go back to 2, 1, 0. 0 still has an unvisited neighbour, 3: 0 → 3. The order is **0 1 2 4 3**.

# Common mistake

Forgetting visited: 0 → 1 → 0 → 1 … and the program loops forever. The textbook pictures draw the stack differently, but the order (0 1 2 4 3) is the same.`],
      figs: [{ art: 'py-dfs-steps', cap: ['DFS қадамдары: тереңге кір, сосын қайт', 'Шаги DFS: вглубь, потом назад', 'DFS steps: in deep, then back'] }],
      notes: ['10 минут: үш бет және симуляция. Тақтадағы графта DFS-ті бормен көрсетіңіз: көрілген төбені қараға бояңыз.', '10 минут: три страницы и симуляция. Покажите DFS мелом на графе на доске: посещённые вершины закрашивайте.', '10 minutes: three pages and the simulation. Show DFS in chalk on a graph on the board, shading the visited vertices.'],
    }), 'explain'),
    tag(page('explain', ['Рекурсивті DFS', 'Рекурсивный DFS', 'Recursive DFS'], [
      ['def dfs(u): белгіле, көршілерді арала', 'def dfs(u): отметь, обойди соседей', 'def dfs(u): mark, then walk the neighbours'],
      ['Көрілмеген көршіге dfs(v) — функция өзін шақырады', 'Для непосещённого соседа dfs(v) — функция вызывает себя', 'dfs(v) on an unvisited neighbour: the function calls itself'],
      ['Шақырулар стегі — DFS-тің стегі', 'Стек вызовов — это и есть стек DFS', 'The call stack is DFS’s stack'],
      ['Тереңдік үлкен болса — sys.setrecursionlimit', 'Если глубина большая — sys.setrecursionlimit', 'For deep graphs: sys.setrecursionlimit'],
    ], {
      code: "graph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nvisited = [False] * len(graph)\norder = []\n\ndef dfs(u):\n    visited[u] = True\n    order.append(u)\n    for v in graph[u]:\n        if not visited[v]:\n            dfs(v)\n\ndfs(0)\nprint(order)   # [0, 1, 2, 4, 3]",
      read: [`# Неге?

DFS-тің «тереңге кір де, артқа қайт» идеясы **рекурсиямен** өте қысқа жазылады. Рекурсия — функцияның өзін-өзі шақыруы (3.9-дағы merge sort-ты еске түсір).

# Қалай?

\`dfs(u)\` функциясы үш нәрсе жасайды (1-сурет):

1. u-ды белгілейді: \`visited[u] = True\`.
2. u-дың әр көршісін қарайды: \`for v in graph[u]\`.
3. Көрілмеген көршіге **өзін** шақырады: \`dfs(v)\`.

\`dfs(v)\` біткенде, бағдарлама u-дағы циклге **қайтып**, келесі көршіні қарайды. Бұл — «артқа қайту». Python әр шақыруды **шақырулар стегінде** сақтайды, сондықтан стекті өзіміз жазудың қажеті жоқ: dfs(0) → dfs(1) → dfs(2) → dfs(4), сосын біртіндеп қайтып, dfs(3).

Оқулықтағы псевдокодта \`init()\` бар: ол алдымен барлық төбені «көрілмеген» деп белгілеп, сосын **әр** төбеден DFS іске қосады. Бұл граф бірнеше бөлікке бөлінген жағдайда керек (келесі бет).

# Мысал

Оқулықтағы Practice коды осындай. Бірақ ондағы граф \`{0: [1, 2], 1: [0, 3, 4], 2: [0], 3: [1], 4: [2, 3]}\` бір-біріне сай емес: 4-тің тізімінде 2 мен 3 бар, ал 2 мен 3-тің тізімінде 4 жоқ; 1-дің тізімінде 4 бар, ал 4-те 1 жоқ. Бағытталмаған графта u-дың тізімінде v болса, v-ның тізімінде де u болуы керек.

# Жиі қате

Үлкен графта (мысалы, 10 000 төбелі тізбек) Python «RecursionError» береді: шақыру тереңдігі әдепкіде 1000-ға жуық. Ондай кезде \`sys.setrecursionlimit(100000)\` қосады немесе стекті қолмен жазады.`,
        `# Зачем?

Идея DFS «иди вглубь и возвращайся» очень коротко записывается **рекурсией**. Рекурсия — это вызов функцией самой себя (вспомни merge sort из 3.9).

# Как?

Функция \`dfs(u)\` делает три вещи (рисунок 1):

1. Отмечает u: \`visited[u] = True\`.
2. Перебирает соседей u: \`for v in graph[u]\`.
3. Для непосещённого соседа вызывает **себя**: \`dfs(v)\`.

Когда \`dfs(v)\` заканчивается, программа **возвращается** в цикл внутри u и смотрит следующего соседа. Это и есть «возврат». Python хранит каждый вызов в **стеке вызовов**, поэтому писать стек самим не нужно: dfs(0) → dfs(1) → dfs(2) → dfs(4), потом постепенный возврат и dfs(3).

В псевдокоде учебника есть \`init()\`: он сначала отмечает все вершины как непосещённые, а потом запускает DFS из **каждой** вершины. Это нужно, если граф состоит из нескольких частей (следующая страница).

# Пример

Код Practice из учебника устроен так же. Но его граф \`{0: [1, 2], 1: [0, 3, 4], 2: [0], 3: [1], 4: [2, 3]}\` несогласован: у 4 в списке 2 и 3, а у 2 и 3 в списках нет 4; у 1 в списке есть 4, а у 4 нет 1. В неориентированном графе, если v есть в списке u, то и u должна быть в списке v.

# Частая ошибка

На большом графе (например, цепочке из 10 000 вершин) Python выдаёт «RecursionError»: глубина вызовов по умолчанию около 1000. Тогда добавляют \`sys.setrecursionlimit(100000)\` или пишут стек вручную.`,
        `# Why?

The DFS idea “go in deep, then come back” is very short to write with **recursion**. Recursion is a function calling itself (remember merge sort from 3.9).

# How?

The function \`dfs(u)\` does three things (figure 1):

1. Marks u: \`visited[u] = True\`.
2. Goes through u's neighbours: \`for v in graph[u]\`.
3. Calls **itself** on an unvisited neighbour: \`dfs(v)\`.

When \`dfs(v)\` finishes, the program **returns** to the loop inside u and looks at the next neighbour. That is the “going back”. Python keeps every call on the **call stack**, so we do not have to write a stack ourselves: dfs(0) → dfs(1) → dfs(2) → dfs(4), then back step by step, and dfs(3).

The textbook pseudocode has \`init()\`: it first marks every vertex as not visited, then starts DFS from **every** vertex. This matters when the graph falls into several parts (next page).

# Example

The textbook Practice code works the same way. But its graph \`{0: [1, 2], 1: [0, 3, 4], 2: [0], 3: [1], 4: [2, 3]}\` does not agree with itself: 4's list has 2 and 3, yet the lists of 2 and 3 lack 4; 1's list has 4, yet 4's list lacks 1. In an undirected graph, if v is in u's list, u must be in v's list too.

# Common mistake

On a large graph (say, a chain of 10 000 vertices) Python raises “RecursionError”: the default call depth is about 1000. Then you add \`sys.setrecursionlimit(100000)\` or write the stack by hand.`],
      figs: [{ art: 'py-dfs-code', cap: ['Рекурсивті DFS және шақырулар', 'Рекурсивный DFS и вызовы', 'Recursive DFS and its calls'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: DFS қадамдап', 'Симуляция: DFS по шагам', 'Simulation: DFS step by step'], [
      ['«Қадам» бас: стек қашан өседі, қашан кішірейеді?', 'Нажимай «Шаг»: когда стек растёт, когда уменьшается?', 'Press Step: when does the stack grow and when does it shrink?'],
      ['start = 3 таңда: аралау реті қалай өзгерді?', 'Выбери start = 3: как изменился порядок обхода?', 'Choose start = 3: how did the order change?'],
      ['5-6 қабырғасын қос: 0-ден бастағанда 5 пен 6-ға жете ме?', 'Добавь ребро 5-6: дойдёт ли обход из 0 до 5 и 6?', 'Add the edge 5-6: does a walk from 0 reach 5 and 6?'],
    ], { kind: 'pytraverse', algo: 'dfs', edges: '0-1, 0-2, 0-3, 1-2, 2-4' }, { notes: ['Сары — қазіргі төбе, күлгін — стектегі (ашық шақырулар), қара — толық біткен. Сұраңыз: «Неге 3 ең соңында көрінді?»', 'Жёлтая — текущая вершина, фиолетовые — в стеке (открытые вызовы), чёрные — законченные. Спросите: «Почему 3 посещена последней?»', 'Amber is the current vertex, violet are on the stack (open calls), black are finished. Ask: “Why is 3 visited last?”'] }), 'explain'),
    tag(page('explain', ['Компоненттер және аралдар', 'Компоненты и острова', 'Components and islands'], [
      ['Бір DFS тек бір бөлікті аралайды', 'Один DFS обходит только одну часть', 'One DFS covers only one part'],
      ['Әр көрілмеген төбеден DFS — жаңа компонент', 'DFS из каждой непосещённой вершины — новая компонента', 'DFS from each unvisited vertex starts a new component'],
      ['Тор да — граф: көрші ұяшықтар қабырғамен қосылған', 'Сетка тоже граф: соседние клетки соединены', 'A grid is a graph too: neighbouring cells are joined'],
      ['Аралдар саны = құрлық компоненттерінің саны', 'Число островов = число компонент суши', 'The number of islands is the number of land components'],
    ], {
      code: "count = 0\nfor v in range(n):\n    if not visited[v]:\n        dfs(v)          # marks the whole part of v\n        count += 1\nprint(count, 'components')",
      read: [`# Неге?

Граф бір бөліктен тұрмауы мүмкін: мысалы, сыныптағы достық графында бір-бірімен байланысы жоқ екі топ болуы мүмкін. Мұндай бөліктер **байланыс компоненттері** деп аталады. Бір DFS тек бастаған төбесінің компонентін ғана аралайды.

# Қалай?

Оқулықтағы \`init()\` идеясы (1-сурет): барлық төбені ретімен қараймыз; төбе әлі **көрілмеген** болса, одан DFS іске қосамыз да, санауышты 1-ге арттырамыз. Бұл DFS оның бүкіл компонентін белгілейді, сондықтан сол компоненттің басқа төбелері қайта санауға түспейді. Соңында санауыш — компоненттер саны.

Бұл тәсіл **торда** (кестеде) да жұмыс істейді. Тор — граф: әр ұяшық — төбе, ал жоғары, төмен, солға, оңға көрші ұяшықтар — қабырғамен қосылған. '#' — құрлық, '.' — су болса, **аралдар саны** — құрлық компоненттерінің саны. DFS кірген құрлықты '.'-ке ауыстырып белгілеуге болады, сонда бөлек visited керек емес.

# Мысал

Төбелері 0–8 граф: 0-1-2-3-4 бір бөлік, 5-6-7 екінші, жалғыз 8 — үшінші. Жауабы: **3 компонент**.

# Жиі қате

Тордың шетін тексеруді ұмыту: \`grid[i - 1][j]\` i = 0 болғанда Python-да қате бермейді (теріс индекс соңғы жолды алады!), бірақ нәтижені бұзады. Сондықтан алдымен \`0 <= i < r and 0 <= j < c\` деп тексеру керек.`,
        `# Зачем?

Граф может состоять не из одной части: например, в графе дружбы класса могут быть две группы, никак не связанные между собой. Такие части называются **компонентами связности**. Один DFS обходит только компоненту той вершины, с которой начал.

# Как?

Идея \`init()\` из учебника (рисунок 1): перебираем все вершины по порядку; если вершина ещё **не посещена**, запускаем из неё DFS и увеличиваем счётчик на 1. Этот DFS отмечает всю её компоненту, поэтому другие вершины этой компоненты больше не посчитаются. В конце счётчик — число компонент.

Этот приём работает и на **сетке** (таблице). Сетка — это граф: каждая клетка — вершина, а соседние клетки сверху, снизу, слева, справа соединены рёбрами. Если '#' — суша, а '.' — вода, то **число островов** — это число компонент суши. Посещённую сушу можно отмечать, заменяя на '.', тогда отдельный visited не нужен.

# Пример

Граф с вершинами 0–8: 0-1-2-3-4 — одна часть, 5-6-7 — вторая, одинокая 8 — третья. Ответ: **3 компоненты**.

# Частая ошибка

Забыть проверить край сетки: \`grid[i - 1][j]\` при i = 0 в Python не даёт ошибки (отрицательный индекс берёт последнюю строку!), но портит результат. Поэтому сначала проверяют \`0 <= i < r and 0 <= j < c\`.`,
        `# Why?

A graph may not be all one piece: a class friendship graph might have two groups with no link between them. Such pieces are called **connected components**. One DFS walks only the component of the vertex it starts from.

# How?

The idea of the textbook \`init()\` (figure 1): go through all vertices in order; if a vertex is still **not visited**, start DFS from it and add 1 to a counter. That DFS marks its whole component, so the other vertices of that component are not counted again. At the end the counter is the number of components.

The same trick works on a **grid** (a table). A grid is a graph: each cell is a vertex, and the cells above, below, left and right are joined by edges. If '#' is land and '.' is water, the **number of islands** is the number of land components. Land that DFS has entered can be marked by turning it into '.', so no separate visited list is needed.

# Example

A graph with vertices 0–8: 0-1-2-3-4 is one piece, 5-6-7 a second, and the lonely 8 a third. The answer: **3 components**.

# Common mistake

Forgetting to check the edge of the grid: \`grid[i - 1][j]\` with i = 0 raises no error in Python (a negative index takes the last row!) but spoils the result. So first check \`0 <= i < r and 0 <= j < c\`.`],
      figs: [{ art: 'py-components', cap: ['Үш байланыс компоненті', 'Три компоненты связности', 'Three connected components'] }, { art: 'py-islands', cap: ['Тордағы үш арал', 'Три острова на сетке', 'Three islands on a grid'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: DFS', 'Запусти сам: DFS', 'Run it yourself: DFS'], [
      ['Кіріске өз графыңды жаз (n m, сосын қабырғалар).', 'Введи свой граф (n m, затем рёбра).', 'Type your own graph (n m, then the edges).'],
      ['dfs(0)-ді dfs(3)-ке ауыстыр: рет қалай өзгерді?', 'Замени dfs(0) на dfs(3): как изменился порядок?', 'Change dfs(0) to dfs(3): how did the order change?'],
      ['visited[u] = True жолын өшіріп көр: не болды?', 'Убери строку visited[u] = True: что случилось?', 'Remove the line visited[u] = True: what happens?'],
    ], READ + "visited = [False] * n\n\ndef dfs(u, depth):\n    visited[u] = True\n    print('  ' * depth + 'enter', u)\n    for v in sorted(graph[u]):\n        if not visited[v]:\n            dfs(v, depth + 1)\n    print('  ' * depth + 'leave', u)\n\ndfs(0, 0)", G5,
      ['8 минут (мысал). Шегіністер шақыру тереңдігін көрсетеді: enter — стекке қосылу, leave — стектен шығу.', '8 минут (пример). Отступы показывают глубину вызовов: enter — попадание в стек, leave — выход из стека.', '8 minutes (example). The indents show the call depth: enter is going onto the stack, leave is coming off it.']), 'example'),
    tag(walk(['Шешілген мысал: жол бар ма?', 'Разобранный пример: есть ли путь?', 'Worked example: is there a path?'],
      ['Қалалар: Astana–Karagandy, Karagandy–Zhezkazgan, Almaty–Taldykorgan. Astana-дан Zhezkazgan-ға және Almaty-ға жол бар ма?', 'Города: Astana–Karagandy, Karagandy–Zhezkazgan, Almaty–Taldykorgan. Есть ли путь из Astana в Zhezkazgan и в Almaty?', 'Cities: Astana–Karagandy, Karagandy–Zhezkazgan, Almaty–Taldykorgan. Is there a path from Astana to Zhezkazgan and to Almaty?'], [
      ['Төбелер — қала аттары, сондықтан visited тізім емес, жиын (set) болады.', 'Вершины — названия городов, поэтому visited — не список, а множество (set).', 'The vertices are city names, so visited is a set rather than a list.'],
      ['dfs(\'Astana\') жеткен барлық қаланы visited-ке қосады: Astana, Karagandy, Zhezkazgan.', 'dfs(\'Astana\') добавит в visited все достижимые города: Astana, Karagandy, Zhezkazgan.', 'dfs(\'Astana\') adds every reachable city to visited: Astana, Karagandy, Zhezkazgan.'],
      ['Жауап: қала visited-те бар ма — in операторымен.', 'Ответ: есть ли город в visited — оператором in.', 'The answer: is the city in visited — with the in operator.'],
      ['Тексеру: Zhezkazgan → True, Almaty → False (басқа компонент).', 'Проверка: Zhezkazgan → True, Almaty → False (другая компонента).', 'Check: Zhezkazgan → True, Almaty → False (another component).'],
    ], same("roads = [('Astana', 'Karagandy'), ('Karagandy', 'Zhezkazgan'), ('Almaty', 'Taldykorgan')]\ngraph = {}\nfor a, b in roads:\n    graph.setdefault(a, []).append(b)\n    graph.setdefault(b, []).append(a)\nvisited = set()\ndef dfs(u):\n    visited.add(u)\n    for v in graph[u]:\n        if v not in visited:\n            dfs(v)\ndfs('Astana')\nprint('Zhezkazgan' in visited, 'Almaty' in visited)   # True False")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Көршілер өсу ретімен қаралады. Жауапты бос орынмен жаз.', 'Соседи просматриваются по возрастанию. Пиши ответ через пробел.', 'Neighbours are taken in ascending order. Type the answer with spaces.'], [
      { title: ['DFS реті', 'Порядок DFS', 'DFS order'], prompt: ['Граф: 0-1, 0-2, 0-3, 1-2, 2-4. 0-ден DFS реті?', 'Граф: 0-1, 0-2, 0-3, 1-2, 2-4. Порядок DFS из 0?', 'The graph: 0-1, 0-2, 0-3, 1-2, 2-4. The DFS order from 0?'], accept: ['0 1 2 4 3', '0, 1, 2, 4, 3', '[0, 1, 2, 4, 3]'],
        why: ['0 → 1 → 2 → 4, қайту, 0 → 3.', '0 → 1 → 2 → 4, возврат, 0 → 3.', '0 → 1 → 2 → 4, back, 0 → 3.'] },
      { title: ['Басқа старт', 'Другой старт', 'Another start'], prompt: ['Сол граф. 3-тен DFS реті?', 'Тот же граф. Порядок DFS из 3?', 'The same graph. The DFS order from 3?'], accept: ['3 0 1 2 4', '3, 0, 1, 2, 4', '[3, 0, 1, 2, 4]'],
        why: ['3 → 0 → 1 → 2 → 4: 3-тің жалғыз көршісі 0.', '3 → 0 → 1 → 2 → 4: единственный сосед 3 — это 0.', '3 → 0 → 1 → 2 → 4: the only neighbour of 3 is 0.'] },
      { title: ['★ Компоненттер', '★ Компоненты', '★ Components'], prompt: ['Төбелер 0–5, қабырғалар: 0-1, 2-3, 3-4. Неше компонент?', 'Вершины 0–5, рёбра: 0-1, 2-3, 3-4. Сколько компонент?', 'Vertices 0–5, edges: 0-1, 2-3, 3-4. How many components?'], accept: ['3'],
        why: ['{0, 1}, {2, 3, 4} және жалғыз {5}.', '{0, 1}, {2, 3, 4} и одинокая {5}.', '{0, 1}, {2, 3, 4} and the lonely {5}.'] },
    ], { notes: ['Жауаптар: 0 1 2 4 3; 3 0 1 2 4; 3.', 'Ответы: 0 1 2 4 3; 3 0 1 2 4; 3.', 'Answers: 0 1 2 4 3; 3 0 1 2 4; 3.'] }), 'practice'),
    tag(pyTask(['L1. DFS реті', 'L1. Порядок DFS', 'L1. DFS order'], ['Бірінші жолда n мен m, сосын m бағытталмаған қабырға «u v». 0-төбеден DFS аралау ретін бос орынмен шығар; көршілерді өсу ретімен қара.\nМысал (оқулықтағы граф): 0 1 2 4 3', 'В первой строке n и m, затем m неориентированных рёбер «u v». Выведи через пробел порядок обхода DFS из вершины 0; соседей бери по возрастанию.\nПример (граф учебника): 0 1 2 4 3', 'The first line is n and m, then m undirected edges “u v”. Print the DFS order from vertex 0, separated by spaces, taking neighbours in ascending order.\nExample (the textbook graph): 0 1 2 4 3'], {
      starter: READ + 'visited = [False] * n\norder = []\n', points: 2,
      tests: [{ input: G5, out: '0 1 2 4 3' }, { input: '6 5\n0 5\n5 1\n0 2\n2 3\n1 4', out: '0 2 3 5 1 4' }, { input: '4 3\n0 3\n3 2\n2 1', out: '0 3 2 1', hidden: true }, { input: '3 1\n1 2', out: '0', hidden: true }],
      ref: READ + 'visited = [False] * n\norder = []\ndef dfs(u):\n    visited[u] = True\n    order.append(u)\n    for v in sorted(graph[u]):\n        if not visited[v]:\n            dfs(v)\ndfs(0)\nprint(*order)',
      hints: [['def dfs(u): visited[u] = True; order.append(u); сосын көршілер циклі.', 'def dfs(u): visited[u] = True; order.append(u); затем цикл по соседям.', 'def dfs(u): visited[u] = True; order.append(u); then the loop over neighbours.'], ['Өсу ретімен: for v in sorted(graph[u]).', 'По возрастанию: for v in sorted(graph[u]).', 'In ascending order: for v in sorted(graph[u]).']],
    }), 'practice'),
    tag(pyTask(['L2. Компоненттер', 'L2. Компоненты', 'L2. Components'], ['Кіріс L1-дегідей. Графтың байланыс компоненттерінің санын шығар.\nМысал: 6 3 / 0 1 / 2 3 / 4 5 → 3', 'Ввод как в L1. Выведи число компонент связности графа.\nПример: 6 3 / 0 1 / 2 3 / 4 5 → 3', 'The input is as in L1. Print the number of connected components.\nExample: 6 3 / 0 1 / 2 3 / 4 5 → 3'], {
      starter: READ + 'visited = [False] * n\n', points: 3,
      tests: [{ input: '6 3\n0 1\n2 3\n4 5', out: '3' }, { input: G5, out: '1' }, { input: '5 0', out: '5', hidden: true }, { input: '7 4\n0 6\n6 3\n1 2\n4 2', out: '3', hidden: true }],
      ref: READ + 'visited = [False] * n\ndef dfs(u):\n    visited[u] = True\n    for v in graph[u]:\n        if not visited[v]:\n            dfs(v)\ncount = 0\nfor v in range(n):\n    if not visited[v]:\n        dfs(v)\n        count += 1\nprint(count)',
      hints: [['L1-дегі dfs-ті ал, бірақ order керек емес.', 'Возьми dfs из L1, только order не нужен.', 'Take dfs from L1; order is not needed.'], ['for v in range(n): if not visited[v]: dfs(v); count += 1', 'for v in range(n): if not visited[v]: dfs(v); count += 1', 'for v in range(n): if not visited[v]: dfs(v); count += 1']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Аралдар', 'L3 ★. Острова', 'L3 ★. Islands'], ['Бірінші жолда r мен c, сосын r жол: # — құрлық, . — су. Құрлық ұяшықтары жоғары, төмен, солға, оңға жанасса, бір аралға жатады. Аралдар санын шығар.\nМысал: 4 5 / ##..# / #...# / ..#.. / ..... → 3', 'В первой строке r и c, затем r строк: # — суша, . — вода. Клетки суши, соседние сверху, снизу, слева, справа, — один остров. Выведи число островов.\nПример: 4 5 / ##..# / #...# / ..#.. / ..... → 3', 'The first line is r and c, then r rows: # is land and . is water. Land cells touching up, down, left or right belong to one island. Print the number of islands.\nExample: 4 5 / ##..# / #...# / ..#.. / ..... → 3'], {
      starter: 'r, c = map(int, input().split())\ngrid = [list(input()) for _ in range(r)]\n', points: 4,
      tests: [{ input: '4 5\n##..#\n#...#\n..#..\n.....', out: '3' }, { input: '3 3\n...\n...\n...', out: '0' }, { input: '3 4\n####\n#..#\n####', out: '1', hidden: true }, { input: '5 5\n#.#.#\n.#.#.\n#.#.#\n.#.#.\n#.#.#', out: '13', hidden: true }],
      ref: "r, c = map(int, input().split())\ngrid = [list(input()) for _ in range(r)]\ndef dfs(i, j):\n    if i < 0 or i >= r or j < 0 or j >= c or grid[i][j] != '#':\n        return\n    grid[i][j] = '.'\n    dfs(i + 1, j); dfs(i - 1, j); dfs(i, j + 1); dfs(i, j - 1)\ncount = 0\nfor i in range(r):\n    for j in range(c):\n        if grid[i][j] == '#':\n            dfs(i, j)\n            count += 1\nprint(count)",
      hints: [["dfs(i, j): шекарадан тыс не '#' емес болса — return; әйтпесе '.' қойып, төрт көршіге dfs.", "dfs(i, j): если за границей или не '#' — return; иначе ставим '.' и dfs в четырёх соседей.", "dfs(i, j): if out of bounds or not '#', return; otherwise set '.' and call dfs on the four neighbours."], ["Әр жаңа '#' табылғанда dfs(i, j) және count += 1.", "Для каждой новой найденной '#' — dfs(i, j) и count += 1.", "For each new '#' found: dfs(i, j) and count += 1."]],
    }), 'practice'),

    tag(quiz(['Тест: құрылым', 'Тест: структура', 'Test: structure'], ['DFS «қайда қайту керегін» не арқылы есте сақтайды?', 'Как DFS помнит, «куда возвращаться»?', 'How does DFS remember where to go back to?'],
      [['Кезек (queue)', 'Очередь (queue)', 'A queue'], ['Стек (stack)', 'Стек (stack)', 'A stack'], ['Сөздік', 'Словарь', 'A dict'], ['Сұрыпталған тізім', 'Отсортированный список', 'A sorted list']], 1,
      ['Соңғы кірген төбеден бірінші шығамыз — стек. Рекурсияда оны Python-ның шақырулар стегі атқарады. Кезек — BFS-те.', 'Выходим сначала из последней вошедшей вершины — стек. В рекурсии это стек вызовов Python. Очередь — в BFS.', 'We leave the last vertex we entered first: a stack. With recursion Python’s call stack does it. A queue is for BFS.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: visited', 'Тест: visited', 'Test: visited'], ['visited болмаса, 0-1-2 үшбұрышында DFS не істейді?', 'Что сделает DFS в треугольнике 0-1-2 без visited?', 'What does DFS do on the triangle 0-1-2 without visited?'],
      [['Дұрыс аралайды', 'Обойдёт правильно', 'Walks it correctly'], ['Тек 0-ді көреді', 'Увидит только 0', 'Sees only 0'], ['Шексіз айналады (RecursionError)', 'Зациклится (RecursionError)', 'Loops forever (RecursionError)'], ['Сұрыптайды', 'Отсортирует', 'Sorts it']], 2,
      ['0 → 1 → 0 → 1 … — цикл. Python тереңдік шегінде RecursionError береді.', '0 → 1 → 0 → 1 … — цикл. Python на пределе глубины выдаст RecursionError.', '0 → 1 → 0 → 1 … is a cycle. Python stops at its depth limit with RecursionError.']), 'check'),
    tag(quiz(['Тест: рекурсия', 'Тест: рекурсия', 'Test: recursion'], ['Рекурсивті функция дегеніміз —', 'Рекурсивная функция — это функция, которая', 'A recursive function is a function that'],
      [['өзін-өзі шақырады', 'вызывает саму себя', 'calls itself'], ['тек бір рет шақырылады', 'вызывается только один раз', 'is called only once'], ['ешнәрсе қайтармайды', 'ничего не возвращает', 'returns nothing'], ['цикл ішінде тұрады', 'стоит внутри цикла', 'sits inside a loop']], 0,
      ['dfs(u) ішінде dfs(v) — функция өзін шақырады.', 'Внутри dfs(u) вызывается dfs(v) — функция вызывает себя.', 'dfs(v) is called inside dfs(u): the function calls itself.']), 'check'),
    reflect(),
  ],
};
