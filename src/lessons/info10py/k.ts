// 3.13 BFS алгоритмі: енге іздеу, кезек (deque), ең аз қабырғалы жол, тордағы лабиринт.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

const G5 = '5 5\n0 1\n0 2\n0 3\n1 2\n2 4';
const READ = "from collections import deque\nn, m = map(int, input().split())\ngraph = {v: [] for v in range(n)}\nfor _ in range(m):\n    u, v = map(int, input().split())\n    graph[u].append(v)\n    graph[v].append(u)\n";

export const P13: LabLesson = {
  id: 'info10-py-13',
  title: ['3.13 BFS алгоритмі', '3.13 Алгоритм BFS', '3.13 The BFS algorithm'],
  summary: ['Енге іздеу (BFS): алдымен барлық көршілер, сосын олардың көршілері. Кезек және collections.deque, стек пен кезектің айырмасы, ең аз қабырғалы жол (қашықтық), тордағы лабиринт.',
    'Поиск в ширину (BFS): сначала все соседи, потом их соседи. Очередь и collections.deque, разница стека и очереди, путь с наименьшим числом рёбер (расстояние), лабиринт на сетке.',
    'Breadth-first search (BFS): first all neighbours, then theirs. The queue and collections.deque, stack versus queue, the path with the fewest edges (distance), a maze on a grid.'],
  objectives: [
    ['BFS-тің жұмысын кезек арқылы қадамдап түсіндіру', 'Объяснять по шагам работу BFS через очередь', 'Explain BFS step by step with a queue'],
    ['BFS-ті deque арқылы Python-да жазу', 'Писать BFS на Python через deque', 'Write BFS in Python with deque'],
    ['BFS арқылы ең аз қадамды жолды табу', 'Находить через BFS путь с наименьшим числом шагов', 'Find the path with the fewest steps using BFS'],
  ],
  terms: [
    ['BFS', 'Breadth-First Search — енге іздеу', 'Breadth-First Search — поиск в ширину', 'Breadth-First Search'],
    ['queue', 'Кезек — «бірінші кірген бірінші шығады» құрылымы', 'Очередь — структура «первым пришёл — первым ушёл»', 'A first-in, first-out structure'],
    ['deque', 'collections.deque — екі шетінен де жылдам кезек', 'collections.deque — очередь, быстрая с обоих концов', 'A queue that is fast at both ends'],
    ['distance', 'Қашықтық — ең аз қабырғалы жолдағы қабырға саны', 'Расстояние — число рёбер в кратчайшем пути', 'The number of edges on the shortest path'],
  ],
  plan: plan10('3.13', ['Графты сыбайлас тізіммен сақтайды (3.11); DFS-ті және visited идеясын біледі (3.12).', 'Хранят граф списком смежности (3.11); знают DFS и идею visited (3.12).', 'They store a graph as an adjacency list (3.11) and know DFS and the visited idea (3.12).'], {
    aim: ['Барлық оқушылар: 0-төбеден BFS аралау ретін шығаратын бағдарлама жазады. Көпшілігі: BFS арқылы бір төбеден барлық төбеге дейінгі қашықтықты табады. Кейбірі: тордағы лабиринттің ең қысқа жолын табады (★).',
      'Все ученики: пишут программу, выводящую порядок обхода BFS из вершины 0. Большинство: находят через BFS расстояния от одной вершины до всех. Некоторые: находят кратчайший путь в лабиринте на сетке (★).',
      'All students write a program that prints the BFS order from vertex 0. Most find the distances from one vertex to all others with BFS. Some find the shortest way through a grid maze (★).'],
    diff: ['L1: BFS реті. L2: қашықтықтар (-1 — жетпейді). L3 (★): лабиринт. Симуляцияда DFS пен BFS-ті бір графта салыстыруға болады; «Кеңес» ашылады.',
      'L1: порядок BFS. L2: расстояния (-1 — недостижима). L3 (★): лабиринт. В симуляции можно сравнить DFS и BFS на одном графе; открывается «Подсказка».',
      'L1: the BFS order. L2: distances (-1 when unreachable). L3 (★): a maze. The simulation compares DFS and BFS on one graph; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «стек пен кезектің айырмасы неде?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «чем стек отличается от очереди?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “how is a stack different from a queue?” (the textbook Literacy question).'],
    d: [['DFS реті және кезек туралы екі сұраққа жауап береді', 'Отвечает на два вопроса о порядке DFS и об очереди', 'Answers two questions on the DFS order and queues'],
      ['Беттерді оқиды; симуляцияда бір графта DFS пен BFS ретін салыстырады', 'Читает страницы; в симуляции сравнивает порядок DFS и BFS на одном графе', 'Reads the pages; compares the DFS and BFS orders on one graph in the simulation'],
      ['Мысалды іске қосады, мұғаліммен қалалар арасындағы ең аз ауысымды табады', 'Запускает пример, с учителем находит наименьшее число пересадок между городами', 'Runs the example; finds the fewest transfers between cities with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; асхана кезегі мен табақтар бумасы арқылы кезек пен стекті салыстырады', 'Объясняет страницы; сравнивает очередь и стек на примере очереди в столовой и стопки тарелок', 'Explains the pages; compares a queue and a stack with a canteen line and a pile of plates'],
      ['Оқулықтағы қалалар есебін талқылайды: BFS км емес, ауысым санын табады', 'Обсуждает задачу о городах из учебника: BFS находит число пересадок, а не километры', 'Discusses the textbook city task: BFS finds the number of transfers, not kilometres'],
      ['Пульттен бақылайды; лабиринтте шектен шыққан оқушыға шекараны тексеруді ұсынады', 'Следит на пульте; ученику, вышедшему за край сетки, предлагает проверить границы', 'Watches the remote; a student who steps off the grid is asked to check the bounds'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.13 BFS алгоритмі', '3.13 Алгоритм BFS', '3.13 The BFS algorithm'], 'py-bfs-layers'),
    tag(quiz(['Қайталау: DFS', 'Повторение: DFS', 'Review: DFS'], ['Граф: 0-1, 0-2, 0-3, 1-2, 2-4. 0-ден DFS реті (көршілер өсу ретімен)?', 'Граф: 0-1, 0-2, 0-3, 1-2, 2-4. Порядок DFS из 0 (соседи по возрастанию)?', 'The graph: 0-1, 0-2, 0-3, 1-2, 2-4. The DFS order from 0 (neighbours ascending)?'],
      [same('0 1 2 3 4'), same('0 1 2 4 3'), same('0 3 2 1 4'), same('0 2 4 1 3')], 1,
      ['DFS тереңге кіреді: 0 → 1 → 2 → 4, сосын 3.', 'DFS идёт вглубь: 0 → 1 → 2 → 4, потом 3.', 'DFS goes deep: 0 → 1 → 2 → 4, then 3.']), 'warmup',
      ['5 минут. Айтыңыз: «DFS алысқа тез кетеді. Ал бізге ең ЖАҚЫН төбелерден бастау керек болса ше?»', '5 минут. Скажите: «DFS быстро уходит далеко. А если нужно начинать с самых БЛИЗКИХ вершин?»', '5 minutes. Say: “DFS runs far away fast. What if we need to start with the NEAREST vertices?”']),
    tag(quiz(['Ойлан: кезек', 'Подумай: очередь', 'Think: a queue'], ['Асханадағы кезекке Aru, сосын Dias, сосын Mira тұрды. Бірінші кім тамақ алады?', 'В очередь в столовой встали Aru, потом Dias, потом Mira. Кто первым получит обед?', 'Aru, then Dias, then Mira joined the canteen line. Who gets lunch first?'],
      [same('Aru'), same('Dias'), same('Mira'), [`Кездейсоқ`, 'Случайно', 'Anyone']], 0,
      ['Кезек: бірінші келген — бірінші кетеді. BFS дәл осы құрылымды қолданады.', 'Очередь: первым пришёл — первым ушёл. BFS использует именно её.', 'A queue: first in, first out. BFS uses exactly this.']), 'warmup'),

    tag(page('explain', ['Енге іздеу', 'Поиск в ширину', 'Breadth-first search'], [
      ['Алдымен барлық көрші, сосын олардың көршілері', 'Сначала все соседи, потом их соседи', 'First all neighbours, then their neighbours'],
      ['Кезектің басынан ал, жаңа көршілерді соңына қос', 'Бери из начала очереди, новых соседей — в конец', 'Take from the front, add new neighbours to the back'],
      ['Кезекке қосқанда-ақ белгіле', 'Отмечай сразу при добавлении в очередь', 'Mark a vertex as soon as it joins the queue'],
      ['Кезек бос — аралау бітті', 'Очередь пуста — обход окончен', 'The queue is empty: the walk is over'],
    ], {
      code: "# the textbook graph, BFS from 0\n# queue [0]       -> take 0, add 1 2 3\n# queue [1, 2, 3] -> take 1 (nothing new)\n# queue [2, 3]    -> take 2, add 4\n# queue [3, 4]    -> take 3, take 4\n# order: 0 1 2 3 4",
      read: [`# Неге?

DFS бір жолмен тереңге кетеді, сондықтан ол **жақын** төбені кеш табуы мүмкін. Ал навигаторға, әлеуметтік желіге («2-деңгейлі таныстар») ең жақындары алдымен керек. Мұны **BFS** (Breadth-First Search, енге іздеу) жасайды: бастапқы төбенің **барлық** көршісі, сосын **олардың** көршілері, т.с.с. — су бетіндегі толқын сияқты.

# Қалай?

BFS **кезекті** (queue) қолданады (1-сурет):

1. Бастапқы төбені кезекке қойып, белгілейміз.
2. Кезектің **басынан** төбені аламыз.
3. Оның әлі белгіленбеген көршілерін белгілеп, кезектің **соңына** қосамыз.
4. Кезек бос болғанша 2–3 қадамды қайталаймыз.

Төбені кезекке **қосқан сәтте** белгілеген дұрыс: сонда бір төбе кезекке екі рет түспейді.

# Мысал

Оқулықтағы граф, 0-ден: кезек [0] → 0-ді аламыз, 1, 2, 3 қосылады → 1-ді аламыз (жаңа көрші жоқ) → 2-ні аламыз, 4 қосылады → 3, 4. Реті: **0 1 2 3 4**. DFS-те 0 1 2 4 3 еді: BFS 3-ке (0-ге жақын) 4-тен бұрын барды.

# Жиі қате

Оқулықтағы мәтінде BFS қадамдары DFS-тен көшірілген: «BFS алгоритмі» тақырыбы астында «A standard DFS implementation», соңында «Depth First Traversal» деп жазылған, ал 2-суретте көршілер «стекке» қойылған. BFS-те стек емес, **кезек** қолданылады.`,
        `# Зачем?

DFS уходит вглубь по одному пути, поэтому может поздно найти **близкую** вершину. А навигатору или соцсети («знакомые 2-го уровня») сначала нужны ближайшие. Это делает **BFS** (Breadth-First Search, поиск в ширину): **все** соседи начальной вершины, потом **их** соседи и т. д. — как волна на воде.

# Как?

BFS использует **очередь** (queue) (рисунок 1):

1. Ставим начальную вершину в очередь и отмечаем её.
2. Берём вершину из **начала** очереди.
3. Её ещё не отмеченных соседей отмечаем и добавляем в **конец** очереди.
4. Повторяем шаги 2–3, пока очередь не опустеет.

Вершину лучше отмечать **в момент добавления** в очередь: тогда она не попадёт в очередь дважды.

# Пример

Граф из учебника, из 0: очередь [0] → берём 0, добавляются 1, 2, 3 → берём 1 (новых нет) → берём 2, добавляется 4 → 3, 4. Порядок: **0 1 2 3 4**. В DFS было 0 1 2 4 3: BFS дошёл до 3 (близкой к 0) раньше, чем до 4.

# Частая ошибка

В тексте учебника шаги BFS скопированы с DFS: под заголовком «алгоритм BFS» написано «A standard DFS implementation», в конце — «Depth First Traversal», а на рисунке 2 соседи кладутся «в стек». В BFS используется не стек, а **очередь**.`,
        `# Why?

DFS dives deep along one path, so it may find a **nearby** vertex late. A navigator or a social network (“friends of friends”) needs the nearest ones first. That is what **BFS** (Breadth-First Search) does: **all** neighbours of the start vertex, then **their** neighbours, and so on — like a ripple on water.

# How?

BFS uses a **queue** (figure 1):

1. Put the start vertex in the queue and mark it.
2. Take the vertex at the **front** of the queue.
3. Mark its unmarked neighbours and add them to the **back** of the queue.
4. Repeat steps 2–3 until the queue is empty.

It is best to mark a vertex **the moment it joins** the queue, so it never gets into the queue twice.

# Example

The textbook graph from 0: queue [0] → take 0, add 1, 2, 3 → take 1 (nothing new) → take 2, add 4 → 3, 4. The order is **0 1 2 3 4**. DFS gave 0 1 2 4 3: BFS reached 3 (close to 0) before 4.

# Common mistake

The textbook text copies the BFS steps from DFS: under the heading “BFS algorithm” it says “A standard DFS implementation”, it ends with “Depth First Traversal”, and figure 2 puts the neighbours “in the stack”. BFS uses a **queue**, not a stack.`],
      figs: [{ art: 'py-bfs-steps', cap: ['BFS қадамдары: кезек', 'Шаги BFS: очередь', 'BFS steps: the queue'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «Неге BFS 3-ке 4-тен бұрын жетеді?» (3 — 0-дің көршісі, 4 — көршісінің көршісі.)', '10 минут: три страницы и симуляция. Спросите: «Почему BFS приходит в 3 раньше, чем в 4?» (3 — сосед 0, 4 — сосед соседа.)', '10 minutes: three pages and the simulation. Ask: “Why does BFS reach 3 before 4?” (3 is a neighbour of 0; 4 is a neighbour’s neighbour.)'],
    }), 'explain'),
    tag(page('explain', ['Кезек Python-да', 'Очередь в Python', 'A queue in Python'], [
      ['Стек — соңғысы бірінші шығады; кезек — біріншісі', 'Стек — первым уходит последний; очередь — первый', 'Stack: the last leaves first; queue: the first does'],
      ['from collections import deque', 'from collections import deque', 'from collections import deque'],
      ['q.append(v) — соңына, q.popleft() — басынан', 'q.append(v) — в конец, q.popleft() — из начала', 'q.append(v) to the back, q.popleft() from the front'],
      ['list.pop(0) баяу: бүкіл тізім жылжиды', 'list.pop(0) медленный: сдвигается весь список', 'list.pop(0) is slow: the whole list shifts'],
    ], {
      code: "from collections import deque\ngraph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1, 4], 3: [0], 4: [2]}\nvisited = [False] * len(graph)\nvisited[0] = True\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    print(u, end=' ')\n    for v in graph[u]:\n        if not visited[v]:\n            visited[v] = True\n            q.append(v)\n# 0 1 2 3 4",
      read: [`# Неге?

DFS пен BFS-тің айырмасы — бір ғана құрылымда: DFS **стекті**, BFS **кезекті** қолданады. Олардың айырмасын білу — оқулықтағы Literacy сұрағы.

# Қалай?

- **Стек** (stack) — табақтар бумасы: соңғы қойылған табақ бірінші алынады (LIFO — last in, first out).
- **Кезек** (queue) — асхана кезегі: бірінші келген бірінші кетеді (FIFO — first in, first out) (1-сурет).

Python-да кезек үшін **\`collections.deque\`** бар: \`q.append(v)\` — соңына қосу, \`q.popleft()\` — басынан алу. Екеуі де бір қадаммен орындалады.

BFS-тің толық коды бір \`while\` циклінен тұрады: кезек бос болмағанша басынан төбені аламыз да, белгіленбеген көршілерін белгілеп, соңына қосамыз. Рекурсия керек емес, сондықтан тереңдік шегі (RecursionError) қорқынышты емес.

# Мысал

\`q = deque([1, 2])\`; \`q.append(3)\` → [1, 2, 3]; \`q.popleft()\` → 1, кезекте [2, 3] қалады.

# Жиі қате

Кезекті кәдімгі тізіммен жасап, \`q.pop(0)\` жазу. Нәтиже дұрыс, бірақ \`pop(0)\` барлық элементті бір орынға жылжытады: 100 000 төбелі графта BFS O(n²) болып кетеді (3.10-ды еске түсір). \`deque.popleft()\` — O(1).`,
        `# Зачем?

DFS и BFS отличаются одной структурой: DFS использует **стек**, BFS — **очередь**. Знать их разницу — вопрос Literacy из учебника.

# Как?

- **Стек** (stack) — стопка тарелок: последнюю положенную берут первой (LIFO — last in, first out).
- **Очередь** (queue) — очередь в столовой: первым пришёл — первым ушёл (FIFO — first in, first out) (рисунок 1).

Для очереди в Python есть **\`collections.deque\`**: \`q.append(v)\` — добавить в конец, \`q.popleft()\` — взять из начала. Оба действия выполняются за один шаг.

Полный код BFS — один цикл \`while\`: пока очередь не пуста, берём вершину из начала, отмечаем её неотмеченных соседей и добавляем их в конец. Рекурсия не нужна, поэтому предел глубины (RecursionError) не страшен.

# Пример

\`q = deque([1, 2])\`; \`q.append(3)\` → [1, 2, 3]; \`q.popleft()\` → 1, в очереди остаётся [2, 3].

# Частая ошибка

Делать очередь обычным списком и писать \`q.pop(0)\`. Результат верный, но \`pop(0)\` сдвигает все элементы на одно место: на графе со 100 000 вершин BFS становится O(n²) (вспомни 3.10). \`deque.popleft()\` — O(1).`,
        `# Why?

DFS and BFS differ in just one structure: DFS uses a **stack**, BFS a **queue**. Knowing the difference is the textbook Literacy question.

# How?

- A **stack** is a pile of plates: the last plate put down is taken first (LIFO — last in, first out).
- A **queue** is a canteen line: first in, first out (FIFO) (figure 1).

For a queue Python has **\`collections.deque\`**: \`q.append(v)\` adds to the back and \`q.popleft()\` takes from the front. Both take one step.

The whole BFS is a single \`while\` loop: while the queue is not empty, take the vertex at the front, mark its unmarked neighbours and add them to the back. There is no recursion, so the depth limit (RecursionError) is no worry.

# Example

\`q = deque([1, 2])\`; \`q.append(3)\` → [1, 2, 3]; \`q.popleft()\` → 1, and [2, 3] is left.

# Common mistake

Making the queue an ordinary list and writing \`q.pop(0)\`. The answer is right, but \`pop(0)\` moves every item one place: on a graph with 100 000 vertices BFS turns into O(n²) (remember 3.10). \`deque.popleft()\` is O(1).`],
      figs: [{ art: 'py-stack-queue', cap: ['Стек пен кезек', 'Стек и очередь', 'A stack and a queue'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: DFS пен BFS', 'Симуляция: DFS и BFS', 'Simulation: DFS and BFS'], [
      ['BFS-ті қадамдап өт: d= белгілері қалай пайда болады?', 'Пройди BFS по шагам: как появляются метки d=?', 'Step through BFS: how do the d= labels appear?'],
      ['DFS-ке ауысып, аралау ретін салыстыр.', 'Переключись на DFS и сравни порядок обхода.', 'Switch to DFS and compare the order.'],
      ['3-4 қабырғасын қос: 4-тің қашықтығы өзгерді ме? Неге?', 'Добавь ребро 3-4: изменилось ли расстояние до 4? Почему?', 'Add the edge 3-4: did the distance to 4 change? Why?'],
    ], { kind: 'pytraverse', algo: 'bfs', edges: '0-1, 0-2, 0-3, 1-2, 2-4' }, { notes: ['Сары — кезектен алынған төбе, күлгін — кезекте тұрғандар, қара — аяқталғандар. d — бастапқы төбеден қабырға саны.', 'Жёлтая — вершина, взятая из очереди, фиолетовые — стоят в очереди, чёрные — законченные. d — число рёбер от начальной вершины.', 'Amber is the vertex taken from the queue, violet are waiting in it, black are finished. d is the number of edges from the start.'] }), 'explain'),
    tag(page('explain', ['Ең қысқа жол', 'Кратчайший путь', 'The shortest path'], [
      ['BFS төбелерге қашықтық ретімен келеді', 'BFS приходит к вершинам по возрастанию расстояния', 'BFS reaches vertices in order of distance'],
      ['dist[v] = dist[u] + 1', 'dist[v] = dist[u] + 1', 'dist[v] = dist[u] + 1'],
      ['Жетпейтін төбе — dist = -1', 'Недостижимая вершина — dist = -1', 'An unreachable vertex keeps dist = -1'],
      ['Қабырға САНЫ ең аз — км ең аз емес', 'Наименьшее ЧИСЛО рёбер — не наименьшие км', 'The fewest EDGES, not the fewest km'],
    ], {
      code: "dist = [-1] * n\ndist[s] = 0\nq = deque([s])\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:          # not reached yet\n            dist[v] = dist[u] + 1\n            q.append(v)\nprint(dist)   # from 0: [0, 1, 1, 1, 2]",
      read: [`# Неге?

BFS-тің басты артықшылығы: ол төбелерге **қашықтық** ретімен жетеді — алдымен 1 қабырғадағылар, сосын 2 қабырғадағылар, т.с.с. Сондықтан BFS бастапқы төбеден әр төбеге дейінгі **ең аз қабырғалы жолды** табады: метродағы ауысымдар, лабиринттегі қадамдар, әлеуметтік желідегі «қол алысу» саны.

# Қалай?

visited орнына \`dist\` тізімін жүргіземіз (1-сурет): басында бәрі −1 («әлі жетпедік»), \`dist[s] = 0\`. u-дан жаңа көрші v табылса, \`dist[v] = dist[u] + 1\`. Соңында −1 болып қалған төбеге s-тен жол жоқ.

Бұл **тор** түріндегі лабиринтте де жұмыс істейді (2-сурет): ұяшық — төбе, жоғары/төмен/солға/оңға көршілер — қабырғалар, '#' — қабырға (өтуге болмайды). S-тен BFS жүргізсек, E-ге дейінгі ең аз қадам саны шығады.

# Мысал

Оқулықтағы граф, 0-ден: dist = [0, 1, 1, 1, 2]. Ал оқулықтағы Practice-те қалалар арасындағы **км** берілген. BFS км-ді ескермейді: ол ең аз **ауысым** санын табады. Ең қысқа км үшін басқа алгоритм керек (Дейкстра алгоритмі, 11-сыныпта және олимпиадада).

# Жиі қате

Төбені кезектен алғанда ғана белгілеу. Сонда бір төбе кезекке бірнеше рет түсіп, қашықтығы қайта жазылуы мүмкін. Белгілеу (\`dist[v] = …\`) кезекке қосқан сәтте жасалады.`,
        `# Зачем?

Главное преимущество BFS: он приходит к вершинам по порядку **расстояния** — сначала на расстоянии 1 ребро, потом 2 и т. д. Поэтому BFS находит **путь с наименьшим числом рёбер** от начальной вершины до каждой: пересадки в метро, шаги в лабиринте, «рукопожатия» в соцсети.

# Как?

Вместо visited ведём список \`dist\` (рисунок 1): вначале все −1 («ещё не дошли»), \`dist[s] = 0\`. Если из u нашли нового соседа v, то \`dist[v] = dist[u] + 1\`. В конце у вершины с −1 пути из s нет.

Это работает и в лабиринте на **сетке** (рисунок 2): клетка — вершина, соседи сверху/снизу/слева/справа — рёбра, '#' — стена (проходить нельзя). BFS из S даёт наименьшее число шагов до E.

# Пример

Граф из учебника, из 0: dist = [0, 1, 1, 1, 2]. А в Practice учебника между городами даны **километры**. BFS километры не учитывает: он находит наименьшее число **пересадок**. Для кратчайших километров нужен другой алгоритм (алгоритм Дейкстры — в 11 классе и на олимпиадах).

# Частая ошибка

Отмечать вершину только при взятии из очереди. Тогда она может попасть в очередь несколько раз, а её расстояние — перезаписаться. Отмечать (\`dist[v] = …\`) нужно в момент добавления в очередь.`,
        `# Why?

The big advantage of BFS: it reaches vertices in order of **distance** — first those 1 edge away, then 2, and so on. So BFS finds the **path with the fewest edges** from the start to every vertex: metro transfers, steps in a maze, “handshakes” in a social network.

# How?

Instead of visited we keep a list \`dist\` (figure 1): at first everything is −1 (“not reached yet”) and \`dist[s] = 0\`. When u finds a new neighbour v, \`dist[v] = dist[u] + 1\`. At the end a vertex still at −1 has no path from s.

This also works in a **grid** maze (figure 2): a cell is a vertex, its neighbours up/down/left/right are edges, and '#' is a wall you cannot cross. BFS from S gives the fewest steps to E.

# Example

The textbook graph from 0: dist = [0, 1, 1, 1, 2]. The textbook Practice, though, gives **kilometres** between cities. BFS ignores kilometres: it finds the fewest **transfers**. The shortest kilometres need another algorithm (Dijkstra's, in grade 11 and at olympiads).

# Common mistake

Marking a vertex only when it leaves the queue. Then it can enter the queue several times and its distance can be overwritten. Mark it (\`dist[v] = …\`) at the moment it joins the queue.`],
      figs: [{ art: 'py-bfs-layers', cap: ['BFS қашықтықтары', 'Расстояния BFS', 'BFS distances'] }, { art: 'py-grid-bfs', cap: ['Тордағы лабиринт: әр ұяшыққа қашықтық', 'Лабиринт на сетке: расстояние до каждой клетки', 'A grid maze: the distance to every cell'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: қашықтықтар', 'Запусти сам: расстояния', 'Run it yourself: distances'], [
      ['Өз графыңды жаз (n m, қабырғалар, соңында s).', 'Введи свой граф (n m, рёбра, в конце s).', 'Type your own graph (n m, the edges, then s).'],
      ['Байланыспаған төбе қос: оның dist-і қандай?', 'Добавь несвязанную вершину: какое у неё dist?', 'Add an unconnected vertex: what is its dist?'],
      ['q.popleft()-ты q.pop()-қа ауыстыр: ол енді BFS пе?', 'Замени q.popleft() на q.pop(): это ещё BFS?', 'Change q.popleft() to q.pop(): is it still BFS?'],
    ], READ + "s = int(input())\ndist = [-1] * n\ndist[s] = 0\nq = deque([s])\nwhile q:\n    u = q.popleft()\n    print('take', u, '  queue now', list(q))\n    for v in sorted(graph[u]):\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)\nprint('dist =', dist)", G5 + '\n0',
      ['8 минут (мысал). q.pop() соңынан алады — кезек стекке айналады, аралау тереңге кетеді, ал dist ең қысқа болмай қалуы мүмкін.', '8 минут (пример). q.pop() берёт с конца — очередь превращается в стек, обход уходит вглубь, а dist может перестать быть кратчайшим.', '8 minutes (example). q.pop() takes from the back, so the queue becomes a stack, the walk goes deep, and dist may no longer be the shortest.']), 'example'),
    tag(walk(['Шешілген мысал: ең аз рейс', 'Разобранный пример: меньше всего рейсов', 'Worked example: the fewest flights'],
      ['Оқулықтағы Practice-тің қалалар картасы (бағыттармен). Astana-дан әр қалаға кемінде неше рейспен жетуге болады?', 'Карта городов из Practice учебника (с направлениями). За сколько рейсов минимум можно долететь из Astana в каждый город?', 'The city map from the textbook Practice (with directions). How few flights from Astana reach each city?'], [
      ['Км-ді алып тастаймыз: бізге тек «қайдан қайда рейс бар» керек — бағытталған граф.', 'Километры убираем: нужно только «откуда куда есть рейс» — ориентированный граф.', 'Drop the kilometres: we only need “where flies to where” — a directed graph.'],
      ['dist сөздігі: {\'Astana\': 0}, кезек [\'Astana\']. Әр жаңа қала: dist[v] = dist[u] + 1.', 'Словарь dist: {\'Astana\': 0}, очередь [\'Astana\']. Каждый новый город: dist[v] = dist[u] + 1.', 'A dict dist: {\'Astana\': 0}, queue [\'Astana\']. Each new city: dist[v] = dist[u] + 1.'],
      ['1 рейс: Oskemen, Karagandy, Aktobe. 2 рейс: Taldykorgan, Zhezkazgan, Oral. 3: Almaty, Kyzylorda, Atyrau. 4: Aktau.', '1 рейс: Oskemen, Karagandy, Aktobe. 2 рейса: Taldykorgan, Zhezkazgan, Oral. 3: Almaty, Kyzylorda, Atyrau. 4: Aktau.', '1 flight: Oskemen, Karagandy, Aktobe. 2: Taldykorgan, Zhezkazgan, Oral. 3: Almaty, Kyzylorda, Atyrau. 4: Aktau.'],
      ['Тексеру: Almaty-ге Astana → Oskemen → Taldykorgan → Almaty, 3 рейс.', 'Проверка: в Almaty: Astana → Oskemen → Taldykorgan → Almaty, 3 рейса.', 'Check: Almaty is Astana → Oskemen → Taldykorgan → Almaty, 3 flights.'],
    ], same("from collections import deque\ngraph = {'Astana': ['Oskemen', 'Karagandy', 'Aktobe'], 'Oskemen': ['Taldykorgan'], 'Taldykorgan': ['Almaty'],\n         'Almaty': ['Karagandy'], 'Karagandy': ['Zhezkazgan'], 'Zhezkazgan': ['Kyzylorda'], 'Kyzylorda': ['Zhezkazgan'],\n         'Aktobe': ['Oral'], 'Oral': ['Atyrau'], 'Atyrau': ['Aktau'], 'Aktau': ['Atyrau']}\ndist = {'Astana': 0}\nq = deque(['Astana'])\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if v not in dist:\n            dist[v] = dist[u] + 1\n            q.append(v)\nfor city, k in dist.items():\n    print(city, k)")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Граф: 0-1, 0-2, 0-3, 1-2, 2-4; көршілер өсу ретімен. Жауабын жаз.', 'Граф: 0-1, 0-2, 0-3, 1-2, 2-4; соседи по возрастанию. Напиши ответ.', 'The graph: 0-1, 0-2, 0-3, 1-2, 2-4; neighbours ascending. Type the answer.'], [
      { title: ['BFS реті', 'Порядок BFS', 'BFS order'], prompt: ['4-тен BFS реті (бос орынмен)?', 'Порядок BFS из 4 (через пробел)?', 'The BFS order from 4 (with spaces)?'], accept: ['4 2 0 1 3', '4, 2, 0, 1, 3', '[4, 2, 0, 1, 3]'],
        why: ['4 → 2; 2-нің жаңа көршілері 0, 1; 0-дің жаңа көршісі 3.', '4 → 2; новые соседи 2: 0, 1; новый сосед 0: 3.', '4 → 2; the new neighbours of 2 are 0 and 1; the new neighbour of 0 is 3.'] },
      { title: ['Қашықтық', 'Расстояние', 'Distance'], prompt: ['4-тен 3-ке дейінгі қашықтық (қабырға саны)?', 'Расстояние (число рёбер) от 4 до 3?', 'The distance (number of edges) from 4 to 3?'], accept: ['3'],
        why: ['4 → 2 → 0 → 3.', '4 → 2 → 0 → 3.', '4 → 2 → 0 → 3.'] },
      { title: ['★ Кезек', '★ Очередь', '★ Queue'], prompt: ['q = deque([5]); q.append(7); q.append(9); q.popleft(); q.append(1); print(q.popleft())', 'q = deque([5]); q.append(7); q.append(9); q.popleft(); q.append(1); print(q.popleft())', 'q = deque([5]); q.append(7); q.append(9); q.popleft(); q.append(1); print(q.popleft())'], accept: ['7'],
        why: ['[5, 7, 9] → 5 кетті → [7, 9, 1] → басынан 7.', '[5, 7, 9] → ушла 5 → [7, 9, 1] → из начала 7.', '[5, 7, 9] → 5 leaves → [7, 9, 1] → 7 from the front.'] },
    ], { notes: ['Жауаптар: 4 2 0 1 3; 3; 7.', 'Ответы: 4 2 0 1 3; 3; 7.', 'Answers: 4 2 0 1 3; 3; 7.'] }), 'practice'),
    tag(pyTask(['L1. BFS реті', 'L1. Порядок BFS', 'L1. BFS order'], ['Бірінші жолда n мен m, сосын m бағытталмаған қабырға «u v». 0-төбеден BFS аралау ретін бос орынмен шығар; көршілерді өсу ретімен қара.\nМысал (оқулықтағы граф): 0 1 2 3 4', 'В первой строке n и m, затем m неориентированных рёбер «u v». Выведи через пробел порядок обхода BFS из вершины 0; соседей бери по возрастанию.\nПример (граф учебника): 0 1 2 3 4', 'The first line is n and m, then m undirected edges “u v”. Print the BFS order from vertex 0, separated by spaces, taking neighbours in ascending order.\nExample (the textbook graph): 0 1 2 3 4'], {
      starter: READ + 'visited = [False] * n\n', points: 2,
      tests: [{ input: G5, out: '0 1 2 3 4' }, { input: '6 5\n0 5\n5 1\n0 2\n2 3\n1 4', out: '0 2 5 3 1 4' }, { input: '4 3\n0 3\n3 2\n2 1', out: '0 3 2 1', hidden: true }, { input: '7 6\n0 1\n0 2\n1 3\n1 4\n2 5\n5 6', out: '0 1 2 3 4 5 6', hidden: true }],
      ref: READ + 'visited = [False] * n\nvisited[0] = True\nq = deque([0])\norder = []\nwhile q:\n    u = q.popleft()\n    order.append(u)\n    for v in sorted(graph[u]):\n        if not visited[v]:\n            visited[v] = True\n            q.append(v)\nprint(*order)',
      hints: [['q = deque([0]); while q: u = q.popleft() …', 'q = deque([0]); while q: u = q.popleft() …', 'q = deque([0]); while q: u = q.popleft() …'], ['Көршіні кезекке қосқанда белгіле: visited[v] = True; q.append(v).', 'Отмечай соседа при добавлении: visited[v] = True; q.append(v).', 'Mark a neighbour when you add it: visited[v] = True; q.append(v).']],
    }), 'practice'),
    tag(pyTask(['L2. Қашықтықтар', 'L2. Расстояния', 'L2. Distances'], ['Кіріс L1-дегідей, соңғы жолда s. s-тен әр төбеге дейінгі қашықтықты (ең аз қабырға саны) бос орынмен шығар; жетпейтін төбеге -1.\nМысал (оқулықтағы граф, s = 4): 2 2 1 3 0', 'Ввод как в L1, в последней строке s. Выведи через пробел расстояние (наименьшее число рёбер) от s до каждой вершины; для недостижимой -1.\nПример (граф учебника, s = 4): 2 2 1 3 0', 'The input is as in L1, with s on the last line. Print the distance (fewest edges) from s to every vertex, separated by spaces; -1 for an unreachable one.\nExample (the textbook graph, s = 4): 2 2 1 3 0'], {
      starter: READ + 's = int(input())\ndist = [-1] * n\n', points: 3,
      tests: [{ input: G5 + '\n4', out: '2 2 1 3 0' }, { input: '4 2\n0 1\n2 3\n0', out: '0 1 -1 -1' }, { input: '6 6\n0 1\n1 2\n2 3\n3 4\n4 5\n5 0\n0', out: '0 1 2 3 2 1', hidden: true }, { input: G5 + '\n0', out: '0 1 1 1 2', hidden: true }],
      ref: READ + 's = int(input())\ndist = [-1] * n\ndist[s] = 0\nq = deque([s])\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)\nprint(*dist)',
      hints: [['dist[s] = 0; q = deque([s]). dist[v] == -1 — әлі жетпеген төбе.', 'dist[s] = 0; q = deque([s]). dist[v] == -1 — ещё не достигнута.', 'dist[s] = 0; q = deque([s]). dist[v] == -1 means not reached yet.'], ['Жаңа көрші: dist[v] = dist[u] + 1; q.append(v).', 'Новый сосед: dist[v] = dist[u] + 1; q.append(v).', 'A new neighbour: dist[v] = dist[u] + 1; q.append(v).']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Лабиринт', 'L3 ★. Лабиринт', 'L3 ★. A maze'], ['Бірінші жолда r мен c, сосын r жол: S — бастау, E — шығу, . — бос, # — қабырға. Бір қадамда жоғары, төмен, солға не оңға жүруге болады. S-тен E-ге дейінгі ең аз қадам санын шығар, жол болмаса -1.\nМысал: 3 4 / S..# / .#.. / ...E → 5', 'В первой строке r и c, затем r строк: S — старт, E — выход, . — свободно, # — стена. За шаг можно пойти вверх, вниз, влево или вправо. Выведи наименьшее число шагов от S до E или -1, если пути нет.\nПример: 3 4 / S..# / .#.. / ...E → 5', 'The first line is r and c, then r rows: S is the start, E the exit, . free and # a wall. One step goes up, down, left or right. Print the fewest steps from S to E, or -1 if there is no way.\nExample: 3 4 / S..# / .#.. / ...E → 5'], {
      starter: 'from collections import deque\nr, c = map(int, input().split())\ngrid = [input() for _ in range(r)]\n', points: 4,
      tests: [{ input: '3 4\nS..#\n.#..\n...E', out: '5' }, { input: '2 3\nS#E\n.#.', out: '-1' }, { input: '5 5\nS....\n####.\n.....\n.####\n....E', out: '16', hidden: true }, { input: '1 2\nSE', out: '1', hidden: true }],
      ref: "from collections import deque\nr, c = map(int, input().split())\ngrid = [input() for _ in range(r)]\nfor i in range(r):\n    for j in range(c):\n        if grid[i][j] == 'S': start = (i, j)\n        if grid[i][j] == 'E': end = (i, j)\ndist = {start: 0}\nq = deque([start])\nwhile q:\n    i, j = q.popleft()\n    for ni, nj in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):\n        if 0 <= ni < r and 0 <= nj < c and grid[ni][nj] != '#' and (ni, nj) not in dist:\n            dist[(ni, nj)] = dist[(i, j)] + 1\n            q.append((ni, nj))\nprint(dist.get(end, -1))",
      hints: [['Төбе — (i, j) жұбы. dist сөздігі: dist[start] = 0.', 'Вершина — пара (i, j). Словарь dist: dist[start] = 0.', 'A vertex is a pair (i, j). A dict dist: dist[start] = 0.'], ["Төрт көрші: (i+1, j), (i-1, j), (i, j+1), (i, j-1); шекараны және '#'-ті тексер. Жауап: dist.get(end, -1).", "Четыре соседа: (i+1, j), (i-1, j), (i, j+1), (i, j-1); проверь границы и '#'. Ответ: dist.get(end, -1).", "Four neighbours: (i+1, j), (i-1, j), (i, j+1), (i, j-1); check the bounds and '#'. The answer: dist.get(end, -1)."]],
    }), 'practice'),

    tag(quiz(['Тест: құрылым', 'Тест: структура', 'Test: structure'], ['BFS қандай құрылымды қолданады?', 'Какую структуру использует BFS?', 'Which structure does BFS use?'],
      [['Стек', 'Стек', 'A stack'], ['Кезек', 'Очередь', 'A queue'], ['Сұрыпталған тізім', 'Отсортированный список', 'A sorted list'], ['Матрица', 'Матрица', 'A matrix']], 1,
      ['BFS — кезек (бірінші кірген бірінші шығады), DFS — стек.', 'BFS — очередь (первым пришёл — первым ушёл), DFS — стек.', 'BFS uses a queue (first in, first out); DFS uses a stack.']), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: не табады', 'Тест: что находит', 'Test: what it finds'], ['Салмақсыз графта BFS бастапқы төбеден әр төбеге дейін нені табады?', 'Что находит BFS от начальной вершины до каждой в невзвешенном графе?', 'In an unweighted graph, what does BFS find from the start to every vertex?'],
      [['Ең ұзын жолды', 'Самый длинный путь', 'The longest path'], ['Ең аз қабырғалы жолды', 'Путь с наименьшим числом рёбер', 'The path with the fewest edges'], ['Ең аз км жолды', 'Путь с наименьшими км', 'The path with the fewest km'], ['Барлық жолды', 'Все пути', 'Every path']], 1,
      ['BFS қашықтық ретімен жүреді, бірақ км-ді (салмақты) ескермейді.', 'BFS идёт по возрастанию расстояния, но км (веса) не учитывает.', 'BFS goes in order of distance but ignores km (weights).']), 'check'),
    tag(quiz(['Тест: deque', 'Тест: deque', 'Test: deque'], ['Кезектің басынан элементті жылдам алатын әдіс?', 'Какой метод быстро берёт элемент из начала очереди?', 'Which method takes an item from the front of a queue quickly?'],
      [same('list.pop(0)'), same('deque.popleft()'), same('deque.pop()'), same('list.remove()')], 1,
      ['deque.popleft() — O(1). list.pop(0) бүкіл тізімді жылжытады — O(n). deque.pop() соңынан алады.', 'deque.popleft() — O(1). list.pop(0) сдвигает весь список — O(n). deque.pop() берёт с конца.', 'deque.popleft() is O(1). list.pop(0) shifts the whole list, O(n). deque.pop() takes from the back.']), 'check'),
    reflect(),
  ],
};
