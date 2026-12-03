// 3.11 Графтар: төбе мен қабырға, бағытталған және бағытталмаған граф, жол, сыбайлас матрица және сыбайлас тізім.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

const G5 = '5 5\n0 1\n0 2\n0 3\n1 2\n2 4';

export const P11: LabLesson = {
  id: 'info10-py-11',
  title: ['3.11 Графтар', '3.11 Графы', '3.11 Graphs'],
  summary: ['Граф — төбелер мен оларды байланыстыратын қабырғалар. Терминдер: сыбайлас, жол, бағытталған граф. Графты Python-да сақтаудың екі тәсілі: сыбайлас матрица және сыбайлас тізім (сөздік).',
    'Граф — вершины и соединяющие их рёбра. Термины: смежность, путь, ориентированный граф. Два способа хранить граф в Python: матрица смежности и список смежности (словарь).',
    'A graph is vertices and the edges that join them. Terms: adjacency, path, directed graph. Two ways to keep a graph in Python: an adjacency matrix and an adjacency list (a dict).'],
  objectives: [
    ['Графтың төбелерін, қабырғаларын, сыбайлас төбелерін және жолын атау', 'Называть вершины, рёбра, смежные вершины и путь графа', 'Name a graph’s vertices, edges, adjacent vertices and paths'],
    ['Графты сыбайлас матрица және сыбайлас тізім түрінде Python-да жазу', 'Записывать граф в Python матрицей смежности и списком смежности', 'Write a graph in Python as an adjacency matrix and an adjacency list'],
    ['Екі тәсілдің артықшылығы мен кемшілігін салыстыру', 'Сравнивать плюсы и минусы двух способов', 'Compare the pros and cons of the two ways'],
  ],
  terms: [
    ['vertex / edge', 'Төбе — нысан (адам, қала); қабырға — екі төбенің байланысы', 'Вершина — объект (человек, город); ребро — связь двух вершин', 'A vertex is an object (a person, a city); an edge links two vertices'],
    ['adjacent', 'Сыбайлас — қабырғамен тікелей қосылған екі төбе', 'Смежные — две вершины, соединённые ребром', 'Two vertices joined directly by an edge'],
    ['adjacency matrix', 'Сыбайлас матрица — n × n кесте, a[i][j] = 1 болса, i мен j қосылған', 'Матрица смежности — таблица n × n, a[i][j] = 1, если i и j соединены', 'An n × n table: a[i][j] = 1 when i and j are joined'],
    ['adjacency list', 'Сыбайлас тізім — әр төбенің көршілер тізімі', 'Список смежности — у каждой вершины список её соседей', 'Each vertex keeps a list of its neighbours'],
  ],
  plan: plan10('3.11', ['Тізімдер, тізімдер тізімі, сөздік (3.6) және кірістірілген циклдермен жұмыс істейді.', 'Работают со списками, списками списков, словарями (3.6) и вложенными циклами.', 'They work with lists, lists of lists, dicts (3.6) and nested loops.'], {
    aim: ['Барлық оқушылар: қабырғалар тізімінен сыбайлас матрицаны құрып шығарады. Көпшілігі: сыбайлас тізімді сөздікпен жасап, әр төбенің көршілерін шығарады. Кейбірі: «дос досын» (2 қабырға қашықтықтағы төбелерді) табады (★).',
      'Все ученики: строят и выводят матрицу смежности по списку рёбер. Большинство: делают список смежности словарём и выводят соседей каждой вершины. Некоторые: находят «друзей друзей» (вершины на расстоянии 2 ребра) (★).',
      'All students build and print the adjacency matrix from a list of edges. Most make the adjacency list with a dict and print each vertex’s neighbours. Some find “friends of friends” (vertices two edges away) (★).'],
    diff: ['L1: сыбайлас матрица. L2: сыбайлас тізім. L3 (★): дос досы. Симуляцияда өз графыңды жазып, матрица мен тізімді бірден көруге болады; «Кеңес» ашылады.',
      'L1: матрица смежности. L2: список смежности. L3 (★): друзья друзей. В симуляции можно ввести свой граф и сразу увидеть матрицу и список; открывается «Подсказка».',
      'L1: the adjacency matrix. L2: the adjacency list. L3 (★): friends of friends. In the simulation you type your own graph and see its matrix and list at once; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «графты бағдарламада қалай көрсетеміз?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «как представить граф в программе?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “how do we represent a graph in a program?” (the textbook Literacy question).'],
    d: [['Сөздік және әлеуметтік желі туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о словаре и социальной сети', 'Answers two questions on dicts and social networks'],
      ['Беттерді оқиды; симуляцияда қабырға қосып, матрица мен тізімнің өзгеруін бақылайды', 'Читает страницы; в симуляции добавляет рёбра и следит, как меняются матрица и список', 'Reads the pages; adds edges in the simulation and watches the matrix and list change'],
      ['Мысалды іске қосады, мұғаліммен достар графын құрады', 'Запускает пример, с учителем строит граф друзей', 'Runs the example; builds a friends graph with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; тақтада сыныптағы 5 оқушының достық графын салады', 'Объясняет страницы; рисует на доске граф дружбы 5 учеников класса', 'Explains the pages; draws a friendship graph of 5 students on the board'],
      ['Мысалды тақтада өзгертіп, бағытталған графқа айналдырады', 'Меняет пример на доске, превращая граф в ориентированный', 'Changes the example on the board into a directed graph'],
      ['Пульттен бақылайды; матрицасы симметриялы емес оқушыға a[v][u]-ды еске салады', 'Следит на пульте; ученику с несимметричной матрицей напоминает про a[v][u]', 'Watches the remote; reminds a student whose matrix is not symmetric about a[v][u]'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.11 Графтар', '3.11 Графы', '3.11 Graphs'], 'py-graph'),
    tag(quiz(['Қайталау: сөздік', 'Повторение: словарь', 'Review: dict'], ['graph = {0: [1, 2], 1: [0]}\nprint(len(graph[0]))', 'graph = {0: [1, 2], 1: [0]}\nprint(len(graph[0]))', 'graph = {0: [1, 2], 1: [0]}\nprint(len(graph[0]))'],
      [same('1'), same('2'), same('3'), same('KeyError')], 1,
      ['graph[0] — [1, 2] тізімі, ұзындығы 2.', 'graph[0] — список [1, 2], его длина 2.', 'graph[0] is the list [1, 2], and its length is 2.']), 'warmup',
      ['5 минут. Айтыңыз: «Бүгін сөздік пен тізімді әлеуметтік желіні, қала жолдарын сақтауға қолданамыз.»', '5 минут. Скажите: «Сегодня словарь и список пригодятся, чтобы хранить соцсеть и дороги между городами.»', '5 minutes. Say: “Today dicts and lists will store a social network and the roads between cities.”']),
    tag(quiz(['Ойлан: әлеуметтік желі', 'Подумай: соцсеть', 'Think: a social network'], ['Facebook-ты граф деп елестетсек, «достық» неге сәйкес?', 'Если представить Facebook графом, чему соответствует «дружба»?', 'If Facebook is a graph, what is a “friendship”?'],
      [['Төбе', 'Вершина', 'A vertex'], ['Қабырға', 'Ребро', 'An edge'], ['Матрица', 'Матрица', 'A matrix'], ['Сөздік', 'Словарь', 'A dict']], 1,
      ['Пайдаланушы — төбе, ал екі адамның достығы — оларды қосатын қабырға.', 'Пользователь — вершина, а дружба двух людей — соединяющее их ребро.', 'A user is a vertex; the friendship of two people is the edge between them.']), 'warmup'),

    tag(page('explain', ['Граф деген не', 'Что такое граф', 'What a graph is'], [
      ['G = (V, E): төбелер V және қабырғалар E', 'G = (V, E): вершины V и рёбра E', 'G = (V, E): vertices V and edges E'],
      ['Сыбайлас — қабырғамен тікелей қосылған', 'Смежные — соединены ребром напрямую', 'Adjacent means joined directly by an edge'],
      ['Жол — бір төбеден екіншісіне қабырғалар тізбегі', 'Путь — цепочка рёбер от одной вершины к другой', 'A path is a chain of edges from one vertex to another'],
      ['Бағытталған граф: u → v бар, бірақ v → u болмауы мүмкін', 'Ориентированный граф: есть u → v, но может не быть v → u', 'In a directed graph u → v may exist without v → u'],
    ], {
      code: "V = [0, 1, 2, 3, 4]\nE = [(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)]\nprint(len(V), 'vertices,', len(E), 'edges')\nprint((2, 3) in E or (3, 2) in E)   # False: 2 and 3 are not adjacent",
      read: [`# Неге?

Әлеуметтік желі, қалалар арасындағы жолдар, метро, интернеттегі сілтемелер — бәрінде **нысандар** және олардың арасындағы **байланыстар** бар. Мұндай деректерді сақтайтын құрылым — **граф**. Мысалы, Facebook-та адам, фото, топ, парақша — бәрі төбе, ал әр «лайк», «дос болу» — жаңа қабырға.

# Қалай?

Граф екі жиыннан тұрады: **төбелер** V (vertices) және **қабырғалар** E (edges). Қабырға — төбелер жұбы (u, v). Оқулықтағы граф (1-сурет):

- V = {0, 1, 2, 3, 4};
- E = {(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)};
- G = (V, E).

Негізгі терминдер:

- **Сыбайлас** төбелер — қабырғамен тікелей қосылған: 0 мен 2 сыбайлас, ал 2 мен 3 сыбайлас емес.
- **Жол** — бір төбеден екіншісіне апаратын қабырғалар тізбегі: 0 → 1 → 2 немесе тікелей 0 → 2.
- **Бағытталған граф** (2-сурет): (u, v) қабырғасы v → u қабырғасы бар дегенді білдірмейді. Мысалы, Instagram-дағы «жазылу». Ал бағытталмаған графта (Facebook-тағы достық) байланыс екі жаққа бірдей.

# Мысал

2-төбенің көршілері: 0, 1, 4. Демек, 2-төбенің **дәрежесі** (қабырғалар саны) — 3.

# Жиі қате

Төбе мен қабырғаны шатастыру. Төбе — нысанның өзі, қабырға — екі нысанның арасындағы байланыс.`,
        `# Зачем?

Соцсеть, дороги между городами, метро, ссылки в интернете — везде есть **объекты** и **связи** между ними. Структура, которая хранит такие данные, — **граф**. Например, в Facebook человек, фото, группа, страница — всё вершины, а каждый «лайк» или «дружба» — новое ребро.

# Как?

Граф состоит из двух множеств: **вершин** V (vertices) и **рёбер** E (edges). Ребро — пара вершин (u, v). Граф из учебника (рисунок 1):

- V = {0, 1, 2, 3, 4};
- E = {(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)};
- G = (V, E).

Основные термины:

- **Смежные** вершины соединены ребром напрямую: 0 и 2 смежные, а 2 и 3 — нет.
- **Путь** — цепочка рёбер от одной вершины к другой: 0 → 1 → 2 или напрямую 0 → 2.
- **Ориентированный граф** (рисунок 2): ребро (u, v) не означает, что есть ребро v → u. Например, «подписка» в Instagram. А в неориентированном графе (дружба в Facebook) связь одинакова в обе стороны.

# Пример

Соседи вершины 2: 0, 1, 4. Значит, **степень** вершины 2 (число рёбер) — 3.

# Частая ошибка

Путать вершину и ребро. Вершина — сам объект, ребро — связь между двумя объектами.`,
        `# Why?

Social networks, roads between cities, the metro, links on the internet — all of them have **objects** and **links** between them. The structure that stores such data is a **graph**. On Facebook, for example, a person, a photo, a group and a page are all vertices, and every “like” or “friendship” is a new edge.

# How?

A graph is two sets: **vertices** V and **edges** E. An edge is a pair of vertices (u, v). The textbook graph (figure 1):

- V = {0, 1, 2, 3, 4};
- E = {(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)};
- G = (V, E).

The key terms:

- **Adjacent** vertices are joined directly by an edge: 0 and 2 are adjacent, 2 and 3 are not.
- A **path** is a chain of edges from one vertex to another: 0 → 1 → 2, or straight 0 → 2.
- A **directed graph** (figure 2): an edge (u, v) does not mean there is an edge v → u. Following someone on Instagram is like that. In an undirected graph (friendship on Facebook) the link is the same both ways.

# Example

The neighbours of vertex 2 are 0, 1 and 4. So the **degree** of vertex 2 (its number of edges) is 3.

# Common mistake

Mixing up vertices and edges. A vertex is the object itself; an edge is the link between two objects.`],
      figs: [{ art: 'py-graph', cap: ['Оқулықтағы граф: 5 төбе, 5 қабырға', 'Граф из учебника: 5 вершин, 5 рёбер', 'The textbook graph: 5 vertices, 5 edges'] },
        { art: 'py-graph-kinds', cap: ['Бағытталмаған және бағытталған граф', 'Неориентированный и ориентированный граф', 'Undirected and directed graphs'] }],
      notes: ['10 минут: үш бет және симуляция. Тақтада 5 оқушының достық графын салыңыз: кім кіммен дос?', '10 минут: три страницы и симуляция. Нарисуйте на доске граф дружбы 5 учеников: кто с кем дружит?', '10 minutes: three pages and the simulation. Draw a friendship graph of 5 students on the board: who is friends with whom?'],
    }), 'explain'),
    tag(page('explain', ['Сыбайлас матрица', 'Матрица смежности', 'Adjacency matrix'], [
      ['n × n кесте: a[i][j] = 1 — i мен j қосылған', 'Таблица n × n: a[i][j] = 1 — i и j соединены', 'An n × n table: a[i][j] = 1 means i and j are joined'],
      ['Бағытталмаған графта симметриялы: a[i][j] = a[j][i]', 'В неориентированном графе симметрична: a[i][j] = a[j][i]', 'Symmetric in an undirected graph: a[i][j] = a[j][i]'],
      ['Қабырға бар-жоғын тексеру — бір қадам', 'Проверка ребра — один шаг', 'Checking an edge takes one step'],
      ['Бірақ n² ұяшық жад алады', 'Но занимает n² ячеек памяти', 'But it takes n² cells of memory'],
    ], {
      code: "n = 5\nedges = [(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)]\na = [[0] * n for _ in range(n)]\nfor u, v in edges:\n    a[u][v] = 1\n    a[v][u] = 1      # undirected: both ways\nfor row in a:\n    print(*row)",
      read: [`# Неге?

Графты суретпен салу оңай, бірақ бағдарламаға оны сандармен беру керек. Бірінші тәсіл — **сыбайлас матрица** (adjacency matrix).

# Қалай?

n төбелі граф үшін n × n кесте (тізімдер тізімі) жасаймыз. Әр жол мен баған — бір төбе. **a[i][j] = 1** болса, i мен j арасында қабырға бар, 0 болса — жоқ (1-сурет).

Python-да: \`a = [[0] * n for _ in range(n)]\`, сосын әр (u, v) қабырғасы үшін \`a[u][v] = 1\`. Граф **бағытталмаған** болса, (0, 2) қабырғасы (2, 0)-ді де білдіреді, сондықтан \`a[v][u] = 1\` деп те жазамыз. Нәтижесінде матрица бас диагональға қатысты **симметриялы** болады.

**Артықшылығы:** «i мен j қосылған ба?» сұрағына бір қадаммен жауап береміз: \`a[i][j] == 1\`. **Кемшілігі:** барлық мүмкін байланысқа орын керек — n² ұяшық. 1000 төбеге — миллион ұяшық, тіпті қабырға аз болса да.

# Мысал

Оқулықтағы граф үшін 0-жол: 0 1 1 1 0 — 0-төбе 1, 2, 3-пен қосылған. 1-лер саны жолда — сол төбенің **дәрежесі**.

# Жиі қате

\`a = [[0] * n] * n\` деп жазу. Бұл бір жолдың n көшірмесі емес, **бір ғана** жолға n сілтеме: бір ұяшықты өзгертсең, барлық жолда өзгереді. Дұрысы — \`for _ in range(n)\` арқылы әр жолды бөлек жасау.`,
        `# Зачем?

Нарисовать граф легко, но программе его нужно дать числами. Первый способ — **матрица смежности** (adjacency matrix).

# Как?

Для графа с n вершинами делаем таблицу n × n (список списков). Каждая строка и столбец — вершина. Если **a[i][j] = 1**, между i и j есть ребро, если 0 — нет (рисунок 1).

В Python: \`a = [[0] * n for _ in range(n)]\`, затем для каждого ребра (u, v) — \`a[u][v] = 1\`. Если граф **неориентированный**, ребро (0, 2) означает и (2, 0), поэтому пишем ещё \`a[v][u] = 1\`. В итоге матрица **симметрична** относительно главной диагонали.

**Плюс:** на вопрос «соединены ли i и j?» отвечаем за один шаг: \`a[i][j] == 1\`. **Минус:** нужно место под каждую возможную связь — n² ячеек. Для 1000 вершин — миллион ячеек, даже если рёбер мало.

# Пример

Для графа из учебника строка 0: 0 1 1 1 0 — вершина 0 соединена с 1, 2, 3. Число единиц в строке — **степень** вершины.

# Частая ошибка

Писать \`a = [[0] * n] * n\`. Это не n копий строки, а n ссылок на **одну** строку: изменишь одну ячейку — изменится во всех строках. Правильно — создавать каждую строку отдельно через \`for _ in range(n)\`.`,
        `# Why?

Drawing a graph is easy, but a program needs it as numbers. The first way is an **adjacency matrix**.

# How?

For a graph with n vertices we make an n × n table (a list of lists). Each row and each column is a vertex. If **a[i][j] = 1** there is an edge between i and j; if it is 0 there is not (figure 1).

In Python: \`a = [[0] * n for _ in range(n)]\`, then \`a[u][v] = 1\` for each edge (u, v). If the graph is **undirected**, the edge (0, 2) also means (2, 0), so we also write \`a[v][u] = 1\`. As a result the matrix is **symmetric** about its main diagonal.

**The plus:** “are i and j joined?” is answered in one step: \`a[i][j] == 1\`. **The minus:** it needs room for every possible link — n² cells. 1000 vertices need a million cells, even when there are few edges.

# Example

For the textbook graph, row 0 is 0 1 1 1 0: vertex 0 is joined to 1, 2 and 3. The number of 1s in a row is the vertex's **degree**.

# Common mistake

Writing \`a = [[0] * n] * n\`. That is not n copies of a row but n references to **one** row: change one cell and it changes in every row. The right way is to make each row separately with \`for _ in range(n)\`.`],
      figs: [{ art: 'py-adj-matrix', cap: ['Сыбайлас матрица', 'Матрица смежности', 'The adjacency matrix'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: граф, матрица, тізім', 'Симуляция: граф, матрица, список', 'Simulation: graph, matrix, list'], [
      ['Матрицадағы 2 санын бас: оның көршілері қайсы? Тізімдегі graph[2]-мен салыстыр.', 'Нажми 2 в матрице: кто её соседи? Сравни с graph[2] в списке.', 'Press 2 in the matrix: who are its neighbours? Compare with graph[2] in the list.'],
      ['Қабырғаларға 3-4 қос: матрицаның қай екі ұяшығы өзгерді?', 'Добавь ребро 3-4: какие две ячейки матрицы изменились?', 'Add the edge 3-4: which two matrix cells changed?'],
      ['«Бағытталған» белгісін қой: матрица неге симметриялы емес?', 'Включи «Ориентированный»: почему матрица перестала быть симметричной?', 'Tick “Directed”: why is the matrix no longer symmetric?'],
    ], { kind: 'pygraph', edges: '0-1, 0-2, 0-3, 1-2, 2-4' }, { notes: ['Сұраңыз: «Матрицадағы 1-лер саны мен қабырғалар санының байланысы қандай?» (Жауабы: бағытталмаған графта 1-лер саны = 2 · қабырға.)', 'Спросите: «Как связаны число единиц в матрице и число рёбер?» (Ответ: в неориентированном графе единиц = 2 · рёбер.)', 'Ask: “How is the number of 1s in the matrix related to the number of edges?” (Answer: in an undirected graph, 1s = 2 · edges.)'] }), 'explain'),
    tag(page('explain', ['Сыбайлас тізім', 'Список смежности', 'Adjacency list'], [
      ['Әр төбеде — көршілер тізімі', 'У каждой вершины — список соседей', 'Each vertex has a list of neighbours'],
      ['Python-да: сөздік {төбе: [көршілер]}', 'В Python: словарь {вершина: [соседи]}', 'In Python: a dict {vertex: [neighbours]}'],
      ['Тек бар қабырғалар сақталады — жад үнемді', 'Хранятся только существующие рёбра — экономно', 'Only real edges are stored, so it saves memory'],
      ['Көршілерді аралау — for v in graph[u]', 'Обход соседей — for v in graph[u]', 'Walking the neighbours: for v in graph[u]'],
    ], {
      code: "n = 5\nedges = [(0, 1), (0, 2), (0, 3), (1, 2), (2, 4)]\ngraph = {v: [] for v in range(n)}\nfor u, v in edges:\n    graph[u].append(v)\n    graph[v].append(u)\nprint(graph)\n# {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nfor v in graph[2]:\n    print('2 -', v)",
      read: [`# Неге?

Шын өмірдегі графтарда төбелер өте көп, ал әр төбенің көршісі аз. Facebook-та миллиардтаған адам бар, бірақ әрқайсысының досы бірнеше жүз ғана. Матрица миллиард × миллиард ұяшық алар еді, ал оның басым бөлігі 0 болар еді.

# Қалай?

**Сыбайлас тізімде** (adjacency list) әр төбе үшін тек оның **көршілерін** сақтаймыз (1-сурет). Python-да ыңғайлысы — сөздік (3.6): кілт — төбе, мән — көршілер тізімі.

\`graph = {v: [] for v in range(n)}\` — әр төбеге бос тізім. Әр (u, v) қабырғасы үшін \`graph[u].append(v)\`, ал граф бағытталмаған болса, \`graph[v].append(u)\` да.

**Артықшылығы:** тек бар қабырғалар сақталады, яғни жад шамамен төбелер + қабырғалар санына тең. Көршілерді аралау оңай: \`for v in graph[u]\`. Келесі сабақтардағы DFS пен BFS дәл осыны қолданады. **Кемшілігі:** «i мен j қосылған ба?» деп тексеру үшін graph[i] тізімін қарап шығу керек.

# Мысал

Оқулықтағы граф: \`{0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\`. 2-төбенің дәрежесі — \`len(graph[2])\` = 3.

# Жиі қате

Бағытталмаған графта екінші бағытты қосуды ұмыту: \`graph[v].append(u)\` болмаса, 4-төбе 2-ні «көрмейді». Ал бағытталған графта керісінше — екінші бағытты қоспау керек.`,
        `# Зачем?

В реальных графах вершин очень много, а соседей у каждой мало. В Facebook миллиарды людей, но у каждого всего несколько сотен друзей. Матрица заняла бы миллиард × миллиард ячеек, почти все из них — нули.

# Как?

В **списке смежности** (adjacency list) для каждой вершины храним только её **соседей** (рисунок 1). В Python удобно взять словарь (3.6): ключ — вершина, значение — список соседей.

\`graph = {v: [] for v in range(n)}\` — каждой вершине пустой список. Для каждого ребра (u, v) — \`graph[u].append(v)\`, а если граф неориентированный, ещё и \`graph[v].append(u)\`.

**Плюс:** хранятся только существующие рёбра, то есть памяти нужно примерно столько, сколько вершин плюс рёбер. Обходить соседей легко: \`for v in graph[u]\`. Именно это используют DFS и BFS на следующих уроках. **Минус:** чтобы проверить «соединены ли i и j?», нужно просмотреть список graph[i].

# Пример

Граф из учебника: \`{0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\`. Степень вершины 2 — \`len(graph[2])\` = 3.

# Частая ошибка

Забыть второе направление в неориентированном графе: без \`graph[v].append(u)\` вершина 4 «не видит» 2. А в ориентированном графе наоборот — второе направление добавлять не нужно.`,
        `# Why?

Real graphs have a huge number of vertices, but each vertex has few neighbours. Facebook has billions of people, yet each one has only a few hundred friends. A matrix would take a billion × a billion cells, almost all of them zeros.

# How?

In an **adjacency list** each vertex keeps only its **neighbours** (figure 1). In Python the handy choice is a dict (3.6): the key is a vertex, the value is its list of neighbours.

\`graph = {v: [] for v in range(n)}\` gives every vertex an empty list. For each edge (u, v): \`graph[u].append(v)\`, and if the graph is undirected, \`graph[v].append(u)\` too.

**The plus:** only real edges are stored, so the memory is about the number of vertices plus edges. Walking the neighbours is easy: \`for v in graph[u]\`. DFS and BFS in the next lessons use exactly this. **The minus:** to check “are i and j joined?” you must look through the list graph[i].

# Example

The textbook graph: \`{0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\`. The degree of vertex 2 is \`len(graph[2])\` = 3.

# Common mistake

Forgetting the second direction in an undirected graph: without \`graph[v].append(u)\`, vertex 4 “does not see” 2. In a directed graph it is the other way round: you must not add the second direction.`],
      figs: [{ art: 'py-adj-list', cap: ['Сыбайлас тізім — сөздік', 'Список смежности — словарь', 'The adjacency list as a dict'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: кірістен граф', 'Запусти сам: граф из ввода', 'Run it yourself: a graph from input'], [
      ['Кірісте бірінші жол — n мен m, сосын m қабырға. Өз графыңды жаз.', 'В первой строке ввода n и m, затем m рёбер. Введи свой граф.', 'The first input line is n and m, then m edges. Type your own graph.'],
      ['Ең көп көршісі бар төбені тап: max(graph, key=lambda v: len(graph[v])).', 'Найди вершину с наибольшим числом соседей: max(graph, key=lambda v: len(graph[v])).', 'Find the vertex with the most neighbours: max(graph, key=lambda v: len(graph[v])).'],
      ['graph[v].append(u) жолын өшіріп көр: не өзгерді?', 'Убери строку graph[v].append(u): что изменилось?', 'Remove the line graph[v].append(u): what changed?'],
    ], "n, m = map(int, input().split())\ngraph = {v: [] for v in range(n)}\nfor _ in range(m):\n    u, v = map(int, input().split())\n    graph[u].append(v)\n    graph[v].append(u)\nprint(graph)\nfor v in range(n):\n    print(v, 'degree', len(graph[v]))", G5,
      ['8 минут (мысал). Сұраңыз: «Барлық дәрежелердің қосындысы неге қабырға санының екі еселенгеніне тең?»', '8 минут (пример). Спросите: «Почему сумма всех степеней равна удвоенному числу рёбер?»', '8 minutes (example). Ask: “Why is the sum of all degrees twice the number of edges?”']), 'example'),
    tag(walk(['Шешілген мысал: ортақ достар', 'Разобранный пример: общие друзья', 'Worked example: common friends'],
      ['Достық графы: Aru–Dias, Aru–Erlan, Dias–Erlan, Dias–Mira, Erlan–Mira. Aru мен Mira-ның ортақ достарын тап.', 'Граф дружбы: Aru–Dias, Aru–Erlan, Dias–Erlan, Dias–Mira, Erlan–Mira. Найди общих друзей Aru и Mira.', 'A friendship graph: Aru–Dias, Aru–Erlan, Dias–Erlan, Dias–Mira, Erlan–Mira. Find the common friends of Aru and Mira.'], [
      ['Төбелер — аттар, сондықтан сөздіктің кілті ретінде жолдар аламыз.', 'Вершины — имена, поэтому ключами словаря берём строки.', 'The vertices are names, so the dict keys are strings.'],
      ['Әр жұп үшін екі бағытта қосамыз: friends.setdefault(a, set()).add(b) және керісінше.', 'Для каждой пары добавляем в обе стороны: friends.setdefault(a, set()).add(b) и наоборот.', 'For each pair add both ways: friends.setdefault(a, set()).add(b) and back.'],
      ['Ортақ достар — көршілер жиындарының қиылысуы: friends[\'Aru\'] & friends[\'Mira\'].', 'Общие друзья — пересечение множеств соседей: friends[\'Aru\'] & friends[\'Mira\'].', 'Common friends are the intersection of the neighbour sets: friends[\'Aru\'] & friends[\'Mira\'].'],
      ['Тексеру: Dias, Erlan.', 'Проверка: Dias, Erlan.', 'Check: Dias, Erlan.'],
    ], same("pairs = [('Aru', 'Dias'), ('Aru', 'Erlan'), ('Dias', 'Erlan'), ('Dias', 'Mira'), ('Erlan', 'Mira')]\nfriends = {}\nfor a, b in pairs:\n    friends.setdefault(a, set()).add(b)\n    friends.setdefault(b, set()).add(a)\nprint(sorted(friends['Aru'] & friends['Mira']))   # ['Dias', 'Erlan']")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Оқулықтағы граф: 0-1, 0-2, 0-3, 1-2, 2-4. Жауабын жаз.', 'Граф из учебника: 0-1, 0-2, 0-3, 1-2, 2-4. Напиши ответ.', 'The textbook graph: 0-1, 0-2, 0-3, 1-2, 2-4. Type the answer.'], [
      { title: ['Дәреже', 'Степень', 'Degree'], prompt: ['2-төбенің дәрежесі (көршілер саны) неше?', 'Какова степень вершины 2 (число соседей)?', 'What is the degree of vertex 2 (its number of neighbours)?'], accept: ['3'],
        why: ['2-нің көршілері: 0, 1, 4.', 'Соседи 2: 0, 1, 4.', 'The neighbours of 2 are 0, 1 and 4.'] },
      { title: ['Матрица', 'Матрица', 'Matrix'], prompt: ['Осы графтың сыбайлас матрицасында неше 1 бар?', 'Сколько единиц в матрице смежности этого графа?', 'How many 1s are in this graph’s adjacency matrix?'], accept: ['10'],
        why: ['Әр қабырға екі ұяшыққа 1 қояды: 5 · 2 = 10.', 'Каждое ребро ставит 1 в две ячейки: 5 · 2 = 10.', 'Each edge puts a 1 in two cells: 5 · 2 = 10.'] },
      { title: ['★ Жад', '★ Память', '★ Memory'], prompt: ['1000 төбе, 3000 қабырға. Сыбайлас матрицада неше ұяшық болады?', '1000 вершин, 3000 рёбер. Сколько ячеек в матрице смежности?', '1000 vertices, 3000 edges. How many cells does the adjacency matrix have?'], accept: ['1000000', '1 000 000', '10**6'],
        why: ['1000 · 1000 = 1 000 000. Сыбайлас тізімде тек 2 · 3000 = 6000 көрші сақталады.', '1000 · 1000 = 1 000 000. В списке смежности хранится всего 2 · 3000 = 6000 соседей.', '1000 · 1000 = 1 000 000. The adjacency list keeps only 2 · 3000 = 6000 neighbours.'] },
    ], { notes: ['Жауаптар: 3, 10, 1 000 000.', 'Ответы: 3, 10, 1 000 000.', 'Answers: 3, 10, 1 000 000.'] }), 'practice'),
    tag(pyTask(['L1. Сыбайлас матрица', 'L1. Матрица смежности', 'L1. Adjacency matrix'], ['Бірінші жолда n (төбелер, 0-ден n − 1-ге дейін) және m (қабырғалар). Келесі m жолда бағытталмаған қабырға «u v». Сыбайлас матрицаны n жолға, сандарды бос орынмен шығар.', 'В первой строке n (вершины от 0 до n − 1) и m (рёбра). В следующих m строках неориентированное ребро «u v». Выведи матрицу смежности в n строк, числа через пробел.', 'The first line holds n (vertices 0 to n − 1) and m (edges). Each of the next m lines is an undirected edge “u v”. Print the adjacency matrix in n lines, numbers separated by spaces.'], {
      starter: 'n, m = map(int, input().split())\na = [[0] * n for _ in range(n)]\n', points: 2,
      tests: [{ input: G5, out: '0 1 1 1 0\n1 0 1 0 0\n1 1 0 0 1\n1 0 0 0 0\n0 0 1 0 0' }, { input: '3 0', out: '0 0 0\n0 0 0\n0 0 0' },
        { input: '4 3\n0 1\n1 2\n2 3', out: '0 1 0 0\n1 0 1 0\n0 1 0 1\n0 0 1 0', hidden: true }, { input: '2 1\n1 0', out: '0 1\n1 0', hidden: true }],
      ref: 'n, m = map(int, input().split())\na = [[0] * n for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    a[u][v] = a[v][u] = 1\nfor row in a:\n    print(*row)',
      hints: [['Әр қабырға үшін: a[u][v] = 1 және a[v][u] = 1.', 'Для каждого ребра: a[u][v] = 1 и a[v][u] = 1.', 'For each edge: a[u][v] = 1 and a[v][u] = 1.'], ['Жолды шығару: for row in a: print(*row)', 'Вывод строки: for row in a: print(*row)', 'Printing a row: for row in a: print(*row)']],
    }), 'practice'),
    tag(pyTask(['L2. Сыбайлас тізім', 'L2. Список смежности', 'L2. Adjacency list'], ['Кіріс L1-дегідей. Әр төбе үшін «v: көршілері» шығар, көршілер өсу ретімен. Көршісі жоқ болса — тек «v:».\nМысал: 0: 1 2 3', 'Ввод как в L1. Для каждой вершины выведи «v: соседи», соседи по возрастанию. Если соседей нет — просто «v:».\nПример: 0: 1 2 3', 'The input is as in L1. For each vertex print “v: neighbours” with the neighbours in ascending order. If it has none, print just “v:”.\nExample: 0: 1 2 3'], {
      starter: 'n, m = map(int, input().split())\ngraph = {v: [] for v in range(n)}\n', points: 3,
      tests: [{ input: G5, out: '0: 1 2 3\n1: 0 2\n2: 0 1 4\n3: 0\n4: 2' }, { input: '4 2\n0 3\n3 1', out: '0: 3\n1: 3\n2:\n3: 0 1' },
        { input: '3 0', out: '0:\n1:\n2:', hidden: true }, { input: '6 4\n5 0\n0 2\n2 5\n4 1', out: '0: 2 5\n1: 4\n2: 0 5\n3:\n4: 1\n5: 0 2', hidden: true }],
      ref: "n, m = map(int, input().split())\ngraph = {v: [] for v in range(n)}\nfor _ in range(m):\n    u, v = map(int, input().split())\n    graph[u].append(v)\n    graph[v].append(u)\nfor v in range(n):\n    print(str(v) + ':', *sorted(graph[v]))",
      hints: [['graph[u].append(v) және graph[v].append(u).', 'graph[u].append(v) и graph[v].append(u).', 'graph[u].append(v) and graph[v].append(u).'], ["print(str(v) + ':', *sorted(graph[v])) — бос тізімде тек «v:» шығады.", "print(str(v) + ':', *sorted(graph[v])) — для пустого списка выйдет просто «v:».", "print(str(v) + ':', *sorted(graph[v])) prints just “v:” for an empty list."]],
    }), 'practice'),
    tag(pyTask(['L3 ★. Дос досы', 'L3 ★. Друзья друзей', 'L3 ★. Friends of friends'], ['Кіріс L1-дегідей, соңғы жолда s төбесі. s-тің досы емес, бірақ досының досы болатын төбелерді (s-тің өзінсіз) өсу ретімен шығар. Ондай жоқ болса — none.\nМысал (оқулықтағы граф, s = 3): 1 2', 'Ввод как в L1, в последней строке вершина s. Выведи по возрастанию вершины, которые не друзья s, но друзья его друзей (без самой s). Если таких нет — none.\nПример (граф учебника, s = 3): 1 2', 'The input is as in L1, with a vertex s on the last line. Print, in ascending order, the vertices that are not friends of s but are friends of its friends (not s itself). If there are none, print none.\nExample (the textbook graph, s = 3): 1 2'], {
      starter: 'n, m = map(int, input().split())\ngraph = {v: set() for v in range(n)}\n', points: 4,
      tests: [{ input: G5 + '\n3', out: '1 2' }, { input: G5 + '\n4', out: '0 1' }, { input: '4 3\n0 1\n1 2\n2 3\n0', out: '2', hidden: true },
        { input: '3 1\n0 1\n2', out: 'none', hidden: true }, { input: '5 4\n0 1\n0 2\n1 3\n2 3\n0', out: '3', hidden: true }],
      ref: "n, m = map(int, input().split())\ngraph = {v: set() for v in range(n)}\nfor _ in range(m):\n    u, v = map(int, input().split())\n    graph[u].add(v)\n    graph[v].add(u)\ns = int(input())\nres = set()\nfor f in graph[s]:\n    res |= graph[f]\nres -= graph[s] | {s}\nprint(*sorted(res) if res else ['none'])",
      hints: [['Көршілерді жиын (set) ретінде сақта: res |= graph[f] — досының барлық досын қосады.', 'Храни соседей множеством (set): res |= graph[f] добавляет всех друзей друга.', 'Keep neighbours as sets: res |= graph[f] adds all of a friend’s friends.'], ['Соңында s-тің өзін және оның тікелей достарын алып таста: res -= graph[s] | {s}.', 'В конце убери саму s и её прямых друзей: res -= graph[s] | {s}.', 'At the end remove s and its direct friends: res -= graph[s] | {s}.']],
    }), 'practice'),

    tag(quiz(['Тест: симметрия', 'Тест: симметрия', 'Test: symmetry'], ['Бағытталмаған графта a[0][2] = 1. a[2][0] неге тең?', 'В неориентированном графе a[0][2] = 1. Чему равно a[2][0]?', 'In an undirected graph a[0][2] = 1. What is a[2][0]?'],
      [same('0'), same('1'), same('2'), [`Белгісіз`, 'Неизвестно', 'Unknown']], 1,
      ['Бағытталмаған қабырға екі жаққа бірдей: матрица симметриялы.', 'Неориентированное ребро одинаково в обе стороны: матрица симметрична.', 'An undirected edge works both ways: the matrix is symmetric.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: тізім', 'Тест: список', 'Test: list'], ["graph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nprint(graph[3])", "graph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nprint(graph[3])", "graph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nprint(graph[3])"],
      [same('[0]'), same('[1, 2, 3]'), same('3'), same('[0, 1, 4]')], 0,
      ['graph[3] — 3-төбенің көршілері: тек 0.', 'graph[3] — соседи вершины 3: только 0.', 'graph[3] is the neighbours of vertex 3: just 0.']), 'check'),
    tag(quiz(['Тест: таңдау', 'Тест: выбор', 'Test: choosing'], ['Миллион төбе, әрқайсысында 10-ға жуық көрші. Қай тәсіл жадты үнемдейді?', 'Миллион вершин, у каждой около 10 соседей. Какой способ экономит память?', 'A million vertices, each with about 10 neighbours. Which way saves memory?'],
      [['Сыбайлас матрица', 'Матрица смежности', 'An adjacency matrix'], ['Сыбайлас тізім', 'Список смежности', 'An adjacency list'], ['Екеуі бірдей', 'Одинаково', 'They are the same'], ['Жол (str)', 'Строка (str)', 'A string']], 1,
      ['Матрица — 10¹² ұяшық, тізім — шамамен 10⁷ көрші.', 'Матрица — 10¹² ячеек, список — около 10⁷ соседей.', 'A matrix needs 10¹² cells; a list about 10⁷ neighbours.']), 'check'),
    reflect(),
  ],
};
