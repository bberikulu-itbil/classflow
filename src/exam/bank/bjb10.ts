// Grade 10 exams of 20 Dec 2026 in the exam builder's form, one variant each:
// БЖБ ch.3 «Бағдарламалау» — 20 points, Bagdaulet's standard (test, matching, short answer, practical × 5 points, levels 6/8/6);
// ТЖБ (term: ch.2 + 3.1–3.5) — 30 points: test, matching, short answer, practical (logic), practical (Python) × 6 points, levels 9/12/9.
// scripts/gen-bjb-10-sql.mjs computes the keys (Python parts run in python3) and writes migration 109.
import { blankVar, type BPart, type Exam, type Var } from '../model';
import type { Tr } from './bjb8_9';

const V = (o: Partial<Var>): Var => ({ ...blankVar('parts'), ...o });
const ch = (text: string, options: string[], answer: number): BPart => ({ kind: 'choice', text, points: 1, options, answer });
const tx = (text: string, accept: string): BPart => ({ kind: 'text', text, points: 1, accept });
const py = (text: string, check: string): BPart => ({ kind: 'check', text, points: 1, check });
const t = (text: string, options?: string[]) => ({ text, ...(options ? { options } : {}) });
const PICK = 'Әр сұраққа бір дұрыс жауапты таңдаңыз.';

/* ---------- БЖБ: 3-тарау «Бағдарламалау» ---------- */

const GRAPH1 = 'Граф қабырғалары:  0–1,  0–2,  1–3,  2–4';
const GRAPH1_RU = 'Рёбра графа:  0–1,  0–2,  1–3,  2–4', GRAPH1_EN = 'Graph edges:  0–1,  0–2,  1–3,  2–4';
const RES2 = ['3', 'ANA', '6', 'NAN', 'A', '2', 'B'];
const SORT3 = 'Тізім:  [5, 3, 8, 1]\nГраф қабырғалары:  0–1,  0–2,  1–3,  2–3,  3–4';
const SORT3_RU = 'Список:  [5, 3, 8, 1]\nРёбра графа:  0–1,  0–2,  1–3,  2–3,  3–4', SORT3_EN = 'List:  [5, 3, 8, 1]\nGraph edges:  0–1,  0–2,  1–3,  2–3,  3–4';
const STARTER4 = 'def double(x):\n    pass\n\ndef last(s):\n    pass\n\ndef count_a(s):\n    pass\n\ndef bubble_pass(a):\n    pass\n\ndef bubble_sort(a):\n    pass\n';
const SOL4 = 'def double(x):\n    return x * 2\n\ndef last(s):\n    return s[-1]\n\ndef count_a(s):\n    return s.count("a")\n\n' +
  'def bubble_pass(a):\n    for i in range(len(a) - 1):\n        if a[i] > a[i + 1]:\n            a[i], a[i + 1] = a[i + 1], a[i]\n    return a\n\n' +
  'def bubble_sort(a):\n    for k in range(len(a) - 1):\n        bubble_pass(a)\n    return a\n';

export const BJB10: Exam = {
  title: '10-сынып БЖБ: Бағдарламалау (20 балл)', minutes: 40, tasks: [
    { kind: 'parts', title: '1-тапсырма. Тест', points: 5, vars: [V({
      q: `Еске сал. Жолдағы әріптің нөмірі (индексі) 0-ден басталады: s = "PROGRAM" болса, s[0] = "P". Функция return арқылы жауап қайтарады. Көпіршікті сұрыптауда көрші екі санды салыстырып, сол жағы үлкен болса орнын ауыстырамыз. BFS бастапқы төбенің алдымен барлық көршілерін, сосын көршілердің көршілерін аралайды (кіші нөмірден бастап).\n\n4–5 сұрақтар төмендегі граф бойынша. ${PICK}`,
      code: GRAPH1, ws: 'none', why: 'Жауаптар: 1–B, 2–D, 3–A, 4–C, 5–B',
      parts: [
        ch('s = "PROGRAM". print(s[0]) не шығарады? (оңай)', ['R', 'P', 'O', 'M'], 1),
        ch('Көпіршікті сұрыптауда көрші екі сан қашан орын ауыстырады? (оңай)', ['сол жағы кіші болса', 'екеуі тең болса', 'әрқашан', 'сол жағы үлкен болса'], 3),
        ch('def f(x): return x * 2 + 1. print(f(4)) не шығарады? (орташа)', ['9', '8', '10', '5'], 0),
        ch('Графта неше қабырға бар? (орташа)', ['5', '3', '4', '6'], 2),
        ch('0 төбесінен BFS реті қандай? (қиын)', ['0 1 3 2 4', '0 1 2 3 4', '0 2 1 4 3', '0 1 2 4 3'], 1),
      ] })] },
    { kind: 'parts', title: '2-тапсырма. Сәйкестендіру', points: 5, vars: [V({
      q: 'Еске сал. len(s) — жолдың ұзындығы, s[-1] — соңғы әріп, s.count("A") — "A" неше рет кездеседі, s[1:4] — 1, 2, 3 әріптер (4 кірмейді), s.find("N") — "N" алғаш кездесетін индекс.\nМысал, s = "CAT": len(s) = 3, s[-1] = "T", s[0:2] = "CA", s.find("A") = 1.\n\ns = "BANANA". Әр өрнекке оның нәтижесін таңдаңыз. Екі жауап артық.',
      code: 's = "BANANA"', ws: 'none', why: 'Жауаптар: 1–C (6), 2–E (A), 3–A (3), 4–B (ANA), 5–F (2)',
      parts: [
        ch('len(s) (оңай)', RES2, 2),
        ch('s[-1] (орташа)', RES2, 4),
        ch('s.count("A") (орташа)', RES2, 0),
        ch('s[1:4] (қиын)', RES2, 1),
        ch('s.find("N") (қиын)', RES2, 5),
      ] })] },
    { kind: 'parts', title: '3-тапсырма. Жауап жазу', points: 5, vars: [V({
      q: 'Еске сал. Бір өту — тізімнің басынан соңына дейін көрші жұптарды салыстыру. n сан болса, бір өтуде n − 1 салыстыру болады.\nМысал: [3, 1, 2] → 3 > 1, ауыстыр → [1, 3, 2] → 3 > 2, ауыстыр → [1, 2, 3].\nГрафтағы ең қысқа жол — ең аз қабырғамен жүретін жол.\n\nТізім мен граф төменде берілген. Қысқа жауап жазыңыз (тізімді үтір арқылы: 1,2,3).',
      code: SORT3, ws: 'none', why: 'a) 3 · b) иә · c) 3,5,1,8 · d) 1,2,4 · e) 3 (0–1–3–4)',
      parts: [
        tx('[5, 3, 8, 1] тізімінің бір өтуінде неше салыстыру жасалады? (оңай)', '3'),
        tx('Бірінші салыстыру: 5 пен 3. Орын ауыстыру керек пе? (иә / жоқ) (оңай)', 'иә; ия; да; yes'),
        tx('Бірінші өтуден кейін тізім қандай болады? (орташа)', '3,5,1,8; [3,5,1,8]; 3 5 1 8'),
        tx('3 төбесінің көршілерін өсу ретімен жазыңыз. (орташа)', '1,2,4; 1 2 4'),
        tx('0 төбесінен 4 төбесіне дейінгі ең қысқа жолда неше қабырға бар? (қиын)', '3'),
      ] })] },
    { kind: 'parts', title: '4-тапсырма. Практикалық тапсырма', points: 5, vars: [V({
      q: 'Еске сал. Функция def арқылы жасалады, жауапты return қайтарады.\nМысал:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nТөмендегі бес функцияны толықтырыңыз (pass орнына кодыңызды жазыңыз). «Орындау» батырмасымен тексеріп көріңіз. Әр функция дұрыс жұмыс істесе, 1 балл.',
      ws: 'py', starter: STARTER4, solution: SOL4,
      why: 'a) return x * 2 · b) return s[-1] · c) return s.count("a") · d) көрші жұптарды бір рет салыстырып, орын ауыстыру · e) bubble_pass-ты len(a) − 1 рет қайталау (sorted() де дұрыс нәтиже береді)',
      parts: [
        py('double(x): x-ті 2-ге көбейтіп қайтарады. double(7) → 14 (оңай)', 'print(double(7))\nprint(double(-3))'),
        py('last(s): жолдың соңғы әрпін қайтарады. last("PYTHON") → N (орташа)', 'print(last("PYTHON"))\nprint(last("a"))'),
        py('count_a(s): жолда "a" әрпі неше рет кездесетінін қайтарады. count_a("banana") → 3 (орташа)', 'print(count_a("banana"))\nprint(count_a("kazakhstan"))\nprint(count_a("Python"))'),
        py('bubble_pass(a): көпіршікті сұрыптаудың бір өтуін жасап, тізімді қайтарады. bubble_pass([4, 2, 5, 1]) → [2, 4, 1, 5] (қиын)', 'print(bubble_pass([4, 2, 5, 1]))\nprint(bubble_pass([3, 1, 2]))'),
        py('bubble_sort(a): тізімді көпіршікті сұрыптаумен толық сұрыптап қайтарады. bubble_sort([5, 3, 8, 1]) → [1, 3, 5, 8] (қиын)', 'print(bubble_sort([5, 3, 8, 1]))\nprint(bubble_sort([9, 7, 7, 2, 4]))'),
      ] })] },
  ],
};

export const BJB10_TR: Tr = {
  ru: [
    { title: 'Задание 1. Тест', code: GRAPH1_RU,
      q: 'Вспомни. Номер (индекс) буквы в строке начинается с 0: если s = "PROGRAM", то s[0] = "P". Функция возвращает ответ через return. В сортировке пузырьком сравниваем два соседних числа и меняем их местами, если левое больше. BFS сначала обходит всех соседей начальной вершины, затем соседей соседей (начиная с меньшего номера).\n\nВопросы 4–5 — по графу ниже. Выберите один правильный ответ в каждом вопросе.',
      parts: [t('s = "PROGRAM". Что выведет print(s[0])? (лёгкий)'),
        t('Когда в сортировке пузырьком два соседних числа меняются местами? (лёгкий)', ['если левое меньше', 'если они равны', 'всегда', 'если левое больше']),
        t('def f(x): return x * 2 + 1. Что выведет print(f(4))? (средний)'), t('Сколько рёбер в графе? (средний)'), t('Какой порядок BFS из вершины 0? (сложный)')] },
    { title: 'Задание 2. Установление соответствия', code: 's = "BANANA"',
      q: 'Вспомни. len(s) — длина строки, s[-1] — последняя буква, s.count("A") — сколько раз встречается "A", s[1:4] — буквы 1, 2, 3 (4 не входит), s.find("N") — индекс первого "N".\nПример, s = "CAT": len(s) = 3, s[-1] = "T", s[0:2] = "CA", s.find("A") = 1.\n\ns = "BANANA". Для каждого выражения выберите его результат. Два ответа лишние.',
      parts: [t('len(s) (лёгкий)'), t('s[-1] (средний)'), t('s.count("A") (средний)'), t('s[1:4] (сложный)'), t('s.find("N") (сложный)')] },
    { title: 'Задание 3. Краткий ответ', code: SORT3_RU,
      q: 'Вспомни. Один проход — сравнение соседних пар от начала до конца списка. Если чисел n, за один проход n − 1 сравнений.\nПример: [3, 1, 2] → 3 > 1, меняем → [1, 3, 2] → 3 > 2, меняем → [1, 2, 3].\nКратчайший путь в графе — путь с наименьшим числом рёбер.\n\nСписок и граф даны ниже. Запишите краткий ответ (список через запятую: 1,2,3).',
      parts: [t('Сколько сравнений делается за один проход списка [5, 3, 8, 1]? (лёгкий)'),
        { text: 'Первое сравнение: 5 и 3. Нужно ли менять их местами? (да / нет) (лёгкий)', also: ['да'] },
        t('Каким станет список после первого прохода? (средний)'), t('Запишите соседей вершины 3 по возрастанию. (средний)'),
        t('Сколько рёбер в кратчайшем пути от вершины 0 до вершины 4? (сложный)')] },
    { title: 'Задание 4. Практическое задание',
      q: 'Вспомни. Функция создаётся через def, ответ возвращает return.\nПример:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nДопишите пять функций ниже (вместо pass напишите свой код). Проверьте кнопкой «Запустить». Каждая правильно работающая функция — 1 балл.',
      parts: [t('double(x): возвращает x, умноженное на 2. double(7) → 14 (лёгкий)'), t('last(s): возвращает последнюю букву строки. last("PYTHON") → N (средний)'),
        t('count_a(s): возвращает, сколько раз в строке встречается буква "a". count_a("banana") → 3 (средний)'),
        t('bubble_pass(a): делает один проход сортировки пузырьком и возвращает список. bubble_pass([4, 2, 5, 1]) → [2, 4, 1, 5] (сложный)'),
        t('bubble_sort(a): полностью сортирует список пузырьком и возвращает его. bubble_sort([5, 3, 8, 1]) → [1, 3, 5, 8] (сложный)')] },
  ],
  en: [
    { title: 'Task 1. Multiple choice', code: GRAPH1_EN,
      q: 'Remember. The number (index) of a letter in a string starts at 0: if s = "PROGRAM", then s[0] = "P". A function gives back its answer with return. In bubble sort we compare two neighbouring numbers and swap them if the left one is larger. BFS first visits all neighbours of the start vertex, then the neighbours’ neighbours (smaller numbers first).\n\nQuestions 4–5 use the graph below. Choose one correct answer for each question.',
      parts: [t('s = "PROGRAM". What does print(s[0]) print? (easy)'),
        t('In bubble sort, when do two neighbouring numbers swap places? (easy)', ['if the left one is smaller', 'if they are equal', 'always', 'if the left one is larger']),
        t('def f(x): return x * 2 + 1. What does print(f(4)) print? (medium)'), t('How many edges does the graph have? (medium)'), t('What is the BFS order from vertex 0? (hard)')] },
    { title: 'Task 2. Matching', code: 's = "BANANA"',
      q: 'Remember. len(s) is the length of the string, s[-1] the last letter, s.count("A") how many times "A" appears, s[1:4] letters 1, 2, 3 (4 is not included), s.find("N") the index of the first "N".\nExample, s = "CAT": len(s) = 3, s[-1] = "T", s[0:2] = "CA", s.find("A") = 1.\n\ns = "BANANA". Choose the result of each expression. Two answers are extra.',
      parts: [t('len(s) (easy)'), t('s[-1] (medium)'), t('s.count("A") (medium)'), t('s[1:4] (hard)'), t('s.find("N") (hard)')] },
    { title: 'Task 3. Short answer', code: SORT3_EN,
      q: 'Remember. One pass compares the neighbouring pairs from the start of the list to the end. With n numbers, one pass makes n − 1 comparisons.\nExample: [3, 1, 2] → 3 > 1, swap → [1, 3, 2] → 3 > 2, swap → [1, 2, 3].\nThe shortest path in a graph is the path with the fewest edges.\n\nThe list and the graph are below. Write a short answer (a list with commas: 1,2,3).',
      parts: [t('How many comparisons are made in one pass of the list [5, 3, 8, 1]? (easy)'),
        { text: 'The first comparison is 5 and 3. Do they need to swap? (yes / no) (easy)', also: ['yes'] },
        t('What is the list after the first pass? (medium)'), t('Write the neighbours of vertex 3 in increasing order. (medium)'),
        t('How many edges are on the shortest path from vertex 0 to vertex 4? (hard)')] },
    { title: 'Task 4. Practical task',
      q: 'Remember. A function is made with def, and return gives back the answer.\nExample:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nComplete the five functions below (write your code instead of pass). Try them with the «Run» button. Each function that works correctly is 1 point.',
      parts: [t('double(x): returns x multiplied by 2. double(7) → 14 (easy)'), t('last(s): returns the last letter of the string. last("PYTHON") → N (medium)'),
        t('count_a(s): returns how many times the letter "a" appears in the string. count_a("banana") → 3 (medium)'),
        t('bubble_pass(a): does one pass of bubble sort and returns the list. bubble_pass([4, 2, 5, 1]) → [2, 4, 1, 5] (hard)'),
        t('bubble_sort(a): sorts the list fully with bubble sort and returns it. bubble_sort([5, 3, 8, 1]) → [1, 3, 5, 8] (hard)')] },
  ],
};

/* ---------- ТЖБ: 2-тарау «Деректерді көрсету» + 3.1–3.5, 5 тапсырма × 6 балл ---------- */

const RES_T2 = ['65', '7', '99', 'F', '10', '16', '8', '6'];
const T4 = ' A | B | NOT A | X = (NOT A) AND B\n---+---+-------+------------------\n 0 | 0 |  (a)  |\n 0 | 1 |       |  (b)\n 1 | 0 |       |  (c)\n 1 | 1 |       |  (d)';
const STARTER5 = 'def plus5(x):\n    pass\n\ndef ends(s):\n    pass\n\ndef shout(s):\n    pass\n\ndef middle(s):\n    pass\n\ndef vowels(s):\n    pass\n\ndef to_bin(n):\n    pass\n';
const SOL5 = 'def plus5(x):\n    return x + 5\n\ndef ends(s):\n    return s[0] + s[-1]\n\ndef shout(s):\n    return s.upper() + "!"\n\ndef middle(s):\n    return s[1:4]\n\n' +
  'def vowels(s):\n    n = 0\n    for c in s.lower():\n        if c in "aeiou":\n            n += 1\n    return n\n\n' +
  'def to_bin(n):\n    b = ""\n    while n > 0:\n        b = str(n % 2) + b\n        n = n // 2\n    return b\n';

export const TJB10: Exam = {
  title: '10-сынып ТЖБ: Деректерді көрсету және Python (30 балл)', minutes: 40, tasks: [
    { kind: 'parts', title: '1-тапсырма. Тест', points: 6, vars: [V({
      q: `Еске сал. Екілік жүйеде тек 0 мен 1 бар, орындардың салмағы оңнан солға 1, 2, 4, 8: 1011₂ = 8 + 2 + 1 = 11. ASCII-де 1 таңба = 1 байт = 8 бит. AND — екеуі де 1 болса ғана 1, NOT — керісінше. s[2:5] — 2, 3, 4 әріптер (5 кірмейді).\n\n${PICK}`,
      ws: 'none', why: 'Жауаптар: 1–B, 2–C, 3–D, 4–A, 5–C, 6–D',
      parts: [
        ch('Екілік жүйеде қандай цифрлар қолданылады? (оңай)', ['0–9', '0 және 1', '1 және 2', '0–7'], 1),
        ch('1 байт неше бит? (оңай)', ['4', '16', '8', '2'], 2),
        ch('1101₂ ондық жүйеде неше? (орташа)', ['11', '12', '14', '13'], 3),
        ch('A = 1, B = 1. A AND (NOT B) = ? (орташа)', ['0', '1'], 0),
        ch('s = "INFORMATICS". print(s[2:6]) не шығарады? (қиын)', ['NFOR', 'FORMA', 'FORM', 'ORMA'], 2),
        ch('8 таңбалы мәтін ASCII-де неше бит алады? (қиын)', ['8', '16', '32', '64'], 3),
      ] })] },
    { kind: 'parts', title: '2-тапсырма. Сәйкестендіру', points: 6, vars: [V({
      q: 'Еске сал. Екілік санды ондыққа аудару үшін 1 тұрған орындардың салмақтарын қосамыз. 16-лық жүйеде 10 = A, 11 = B, …, 15 = F. ASCII: A = 65, B = 66, …, a = 97, b = 98, …\nМысал: 110₂ = 4 + 2 = 6; "B" коды = 66.\n\nӘр сұраққа оның жауабын таңдаңыз. Екі жауап артық.',
      ws: 'none', why: 'Жауаптар: 1–E (10), 2–G (8), 3–A (65), 4–D (F), 5–C (99), 6–B (7)',
      parts: [
        ch('1010₂ ондық жүйеде (оңай)', RES_T2, 4),
        ch('1 байттағы бит саны (оңай)', RES_T2, 6),
        ch('"A" әрпінің ASCII коды (орташа)', RES_T2, 0),
        ch('15 санының 16-лық жүйеде жазылуы (орташа)', RES_T2, 3),
        ch('"c" әрпінің ASCII коды (орташа)', RES_T2, 2),
        ch('100₂ + 11₂ қосындысы ондық жүйеде (қиын)', RES_T2, 1),
      ] })] },
    { kind: 'parts', title: '3-тапсырма. Жауап жазу', points: 6, vars: [V({
      q: 'Еске сал. Ондық санды екілікке аудару: 2-ге бөліп, қалдықтарды төменнен жоғары қарай жазамыз: 6 → 6:2 = 3 (0), 3:2 = 1 (1), 1:2 = 0 (1) → 110₂.\nЕкілік қосу: 0+0 = 0, 0+1 = 1, 1+1 = 10 (0 жазамыз, 1 келесі бағанға). 16-лық санда әр орынның салмағы 1, 16, 256: 2B₁₆ = 2·16 + 11 = 43. ASCII-де бір таңба = 8 бит.\n\nҚысқа жауап жазыңыз (екілік санды ₂ белгісіз жазыңыз, мысалы 101).',
      ws: 'none', why: 'a) 9 · b) 101 · c) 1000 · d) 40 · e) 11001 · f) 26',
      parts: [
        tx('1001₂ ондық жүйеде неше? (оңай)', '9'),
        tx('5 санын екілік жүйеге аударыңыз. (орташа)', '101'),
        tx('101₂ + 11₂ = ? (жауапты екілік жүйеде жазыңыз) (орташа)', '1000'),
        tx('"HELLO" сөзі ASCII-де неше бит алады? (орташа)', '40'),
        tx('25 санын екілік жүйеге аударыңыз. (қиын)', '11001'),
        tx('1A₁₆ ондық жүйеде неше? (қиын)', '26'),
      ] })] },
    { kind: 'parts', title: '4-тапсырма. Практикалық тапсырма: логикалық элементтер', points: 6, vars: [V({
      q: 'Еске сал. AND — екі кіріс те 1 болса ғана 1. OR — бір кіріс 1 болса да 1. NOT — керісінше: 1 → 0, 0 → 1. Жақша ішіндегіні бірінші есептейміз.\nМысал: A = 1, B = 0 болса, (NOT A) OR B = 0 OR 0 = 0.\n\nX = (NOT A) AND B схемасының шындық кестесін толтырыңыз: әр жолға 0 немесе 1 жазыңыз. Соңғы екі сұрақ — басқа схемалар.',
      code: T4, ws: 'none', why: 'a) 1 · b) 1 · c) 0 · d) 0 · e) 0 ((1 AND 0) OR (NOT 1) = 0 OR 0) · f) 1 ((0 OR 1) AND (NOT 0) = 1 AND 1)',
      parts: [
        tx('(a) A = 0 болғанда NOT A = ? (оңай)', '1'),
        tx('(b) A = 0, B = 1 болғанда X = ? (оңай)', '1'),
        tx('(c) A = 1, B = 0 болғанда X = ? (орташа)', '0'),
        tx('(d) A = 1, B = 1 болғанда X = ? (орташа)', '0'),
        tx('A = 1, B = 0, C = 1. Y = (A AND B) OR (NOT C) = ? (қиын)', '0'),
        tx('A = 0, B = 1, C = 0. Z = (A OR B) AND (NOT C) = ? (қиын)', '1'),
      ] })] },
    { kind: 'parts', title: '5-тапсырма. Практикалық тапсырма: Python', points: 6, vars: [V({
      q: 'Еске сал. Функция def арқылы жасалады, жауапты return қайтарады. s[0] — бірінші әріп, s[-1] — соңғы, s[1:4] — 1, 2, 3 әріптер. Жолдарды + арқылы қосамыз, upper() — бас әріптер. 2-ге бөлгендегі қалдық n % 2, бүтін бөлігі n // 2.\nМысал:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nТөмендегі алты функцияны толықтырыңыз (pass орнына кодыңызды жазыңыз). «Орындау» батырмасымен тексеріп көріңіз. Әр функция дұрыс жұмыс істесе, 1 балл.',
      ws: 'py', starter: STARTER5, solution: SOL5,
      why: 'a) return x + 5 · b) return s[0] + s[-1] · c) return s.upper() + "!" · d) return s[1:4] · e) a, e, i, o, u әріптерін санау (кіші/бас әріп бәрібір) · f) 2-ге бөліп, қалдықтарды кері тәртіппен жинау (bin(n)[2:] де дұрыс)',
      parts: [
        py('plus5(x): x + 5 қайтарады. plus5(2) → 7 (оңай)', 'print(plus5(2))\nprint(plus5(-5))'),
        py('ends(s): жолдың бірінші және соңғы әрпін қосып қайтарады. ends("PYTHON") → PN (оңай)', 'print(ends("PYTHON"))\nprint(ends("Astana"))'),
        py('shout(s): жолды бас әріппен жазып, соңына ! қосып қайтарады. shout("hi") → HI! (орташа)', 'print(shout("hi"))\nprint(shout("Python"))'),
        py('middle(s): жолдың 1, 2, 3 әріптерін қайтарады. middle("PYTHON") → YTH (орташа)', 'print(middle("PYTHON"))\nprint(middle("KAZAKHSTAN"))'),
        py('vowels(s): жолдағы a, e, i, o, u дауысты әріптерінің санын қайтарады (бас әріп те саналады). vowels("informatics") → 4 (қиын)', 'print(vowels("informatics"))\nprint(vowels("PYTHON"))\nprint(vowels("Aisulu"))'),
        py('to_bin(n): n санын екілік жүйедегі жол етіп қайтарады. to_bin(6) → 110 (қиын)', 'print(to_bin(6))\nprint(to_bin(13))\nprint(to_bin(1))'),
      ] })] },
  ],
};

export const TJB10_TR: Tr = {
  ru: [
    { title: 'Задание 1. Тест',
      q: 'Вспомни. В двоичной системе только 0 и 1, веса позиций справа налево 1, 2, 4, 8: 1011₂ = 8 + 2 + 1 = 11. В ASCII 1 символ = 1 байт = 8 бит. AND — 1, только если оба входа 1, NOT — наоборот. s[2:5] — буквы 2, 3, 4 (5 не входит).\n\nВыберите один правильный ответ в каждом вопросе.',
      parts: [t('Какие цифры используются в двоичной системе? (лёгкий)', ['0–9', '0 и 1', '1 и 2', '0–7']), t('Сколько бит в 1 байте? (лёгкий)'),
        t('Сколько будет 1101₂ в десятичной системе? (средний)'), t('A = 1, B = 1. A AND (NOT B) = ? (средний)'), t('s = "INFORMATICS". Что выведет print(s[2:6])? (сложный)'),
        t('Сколько бит занимает текст из 8 символов в ASCII? (сложный)')] },
    { title: 'Задание 2. Установление соответствия',
      q: 'Вспомни. Чтобы перевести двоичное число в десятичное, складываем веса позиций, где стоит 1. В шестнадцатеричной системе 10 = A, 11 = B, …, 15 = F. ASCII: A = 65, B = 66, …, a = 97, b = 98, …\nПример: 110₂ = 4 + 2 = 6; код "B" = 66.\n\nДля каждого вопроса выберите ответ. Два ответа лишние.',
      parts: [t('1010₂ в десятичной системе (лёгкий)'), t('Число бит в 1 байте (лёгкий)'), t('ASCII-код буквы "A" (средний)'), t('Число 15 в шестнадцатеричной системе (средний)'),
        t('ASCII-код буквы "c" (средний)'), t('Сумма 100₂ + 11₂ в десятичной системе (сложный)')] },
    { title: 'Задание 3. Краткий ответ',
      q: 'Вспомни. Перевод десятичного числа в двоичное: делим на 2 и записываем остатки снизу вверх: 6 → 6:2 = 3 (0), 3:2 = 1 (1), 1:2 = 0 (1) → 110₂.\nДвоичное сложение: 0+0 = 0, 0+1 = 1, 1+1 = 10 (пишем 0, 1 переносим). В шестнадцатеричном числе веса позиций 1, 16, 256: 2B₁₆ = 2·16 + 11 = 43. В ASCII один символ = 8 бит.\n\nЗапишите краткий ответ (двоичное число без знака ₂, например 101).',
      parts: [t('Сколько будет 1001₂ в десятичной системе? (лёгкий)'), t('Переведите число 5 в двоичную систему. (средний)'),
        t('101₂ + 11₂ = ? (ответ в двоичной системе) (средний)'), t('Сколько бит занимает слово "HELLO" в ASCII? (средний)'), t('Переведите число 25 в двоичную систему. (сложный)'),
        t('Сколько будет 1A₁₆ в десятичной системе? (сложный)')] },
    { title: 'Задание 4. Практическое задание: логические элементы',
      q: 'Вспомни. AND — 1, только если оба входа 1. OR — 1, если хотя бы один вход 1. NOT — наоборот: 1 → 0, 0 → 1. Сначала считаем то, что в скобках.\nПример: если A = 1, B = 0, то (NOT A) OR B = 0 OR 0 = 0.\n\nЗаполните таблицу истинности схемы X = (NOT A) AND B: в каждую строку запишите 0 или 1. Последние два вопроса — другие схемы.',
      parts: [t('(a) При A = 0 NOT A = ? (лёгкий)'), t('(b) При A = 0, B = 1 X = ? (лёгкий)'), t('(c) При A = 1, B = 0 X = ? (средний)'), t('(d) При A = 1, B = 1 X = ? (средний)'),
        t('A = 1, B = 0, C = 1. Y = (A AND B) OR (NOT C) = ? (сложный)'), t('A = 0, B = 1, C = 0. Z = (A OR B) AND (NOT C) = ? (сложный)')] },
    { title: 'Задание 5. Практическое задание: Python',
      q: 'Вспомни. Функция создаётся через def, ответ возвращает return. s[0] — первая буква, s[-1] — последняя, s[1:4] — буквы 1, 2, 3. Строки складываются через +, upper() — заглавные буквы. Остаток от деления на 2 — n % 2, целая часть — n // 2.\nПример:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nДопишите шесть функций ниже (вместо pass напишите свой код). Проверьте кнопкой «Запустить». Каждая правильно работающая функция — 1 балл.',
      parts: [t('plus5(x): возвращает x + 5. plus5(2) → 7 (лёгкий)'), t('ends(s): возвращает первую и последнюю буквы строки вместе. ends("PYTHON") → PN (лёгкий)'),
        t('shout(s): возвращает строку заглавными буквами с ! в конце. shout("hi") → HI! (средний)'), t('middle(s): возвращает буквы 1, 2, 3 строки. middle("PYTHON") → YTH (средний)'),
        t('vowels(s): возвращает число гласных a, e, i, o, u в строке (заглавные тоже считаются). vowels("informatics") → 4 (сложный)'),
        t('to_bin(n): возвращает число n в двоичной системе как строку. to_bin(6) → 110 (сложный)')] },
  ],
  en: [
    { title: 'Task 1. Multiple choice',
      q: 'Remember. Binary has only 0 and 1, and the place weights from right to left are 1, 2, 4, 8: 1011₂ = 8 + 2 + 1 = 11. In ASCII 1 character = 1 byte = 8 bits. AND is 1 only if both inputs are 1, NOT is the opposite. s[2:5] is letters 2, 3, 4 (5 is not included).\n\nChoose one correct answer for each question.',
      parts: [t('Which digits does binary use? (easy)', ['0–9', '0 and 1', '1 and 2', '0–7']), t('How many bits are in 1 byte? (easy)'),
        t('What is 1101₂ in decimal? (medium)'), t('A = 1, B = 1. A AND (NOT B) = ? (medium)'), t('s = "INFORMATICS". What does print(s[2:6]) print? (hard)'),
        t('How many bits does a text of 8 characters take in ASCII? (hard)')] },
    { title: 'Task 2. Matching',
      q: 'Remember. To convert binary to decimal, add the weights of the places that hold a 1. In hexadecimal 10 = A, 11 = B, …, 15 = F. ASCII: A = 65, B = 66, …, a = 97, b = 98, …\nExample: 110₂ = 4 + 2 = 6; the code of "B" = 66.\n\nChoose the answer to each question. Two answers are extra.',
      parts: [t('1010₂ in decimal (easy)'), t('The number of bits in 1 byte (easy)'), t('The ASCII code of "A" (medium)'), t('15 written in hexadecimal (medium)'),
        t('The ASCII code of "c" (medium)'), t('The sum 100₂ + 11₂ in decimal (hard)')] },
    { title: 'Task 3. Short answer',
      q: 'Remember. To convert decimal to binary, divide by 2 and write the remainders from bottom to top: 6 → 6:2 = 3 (0), 3:2 = 1 (1), 1:2 = 0 (1) → 110₂.\nBinary addition: 0+0 = 0, 0+1 = 1, 1+1 = 10 (write 0, carry 1). In a hexadecimal number the place weights are 1, 16, 256: 2B₁₆ = 2·16 + 11 = 43. In ASCII one character = 8 bits.\n\nWrite a short answer (a binary number without ₂, e.g. 101).',
      parts: [t('What is 1001₂ in decimal? (easy)'), t('Convert 5 to binary. (medium)'),
        t('101₂ + 11₂ = ? (answer in binary) (medium)'), t('How many bits does the word "HELLO" take in ASCII? (medium)'), t('Convert 25 to binary. (hard)'),
        t('What is 1A₁₆ in decimal? (hard)')] },
    { title: 'Task 4. Practical task: logic gates',
      q: 'Remember. AND is 1 only if both inputs are 1. OR is 1 if at least one input is 1. NOT is the opposite: 1 → 0, 0 → 1. Work out the brackets first.\nExample: if A = 1, B = 0, then (NOT A) OR B = 0 OR 0 = 0.\n\nFill in the truth table of X = (NOT A) AND B: write 0 or 1 in each row. The last two questions are other circuits.',
      parts: [t('(a) When A = 0, NOT A = ? (easy)'), t('(b) When A = 0, B = 1, X = ? (easy)'), t('(c) When A = 1, B = 0, X = ? (medium)'), t('(d) When A = 1, B = 1, X = ? (medium)'),
        t('A = 1, B = 0, C = 1. Y = (A AND B) OR (NOT C) = ? (hard)'), t('A = 0, B = 1, C = 0. Z = (A OR B) AND (NOT C) = ? (hard)')] },
    { title: 'Task 5. Practical task: Python',
      q: 'Remember. A function is made with def, and return gives back the answer. s[0] is the first letter, s[-1] the last, s[1:4] letters 1, 2, 3. Strings are joined with +, upper() makes capital letters. The remainder of dividing by 2 is n % 2, the whole part is n // 2.\nExample:\ndef add10(a):\n    return a + 10\nadd10(5) → 15\n\nComplete the six functions below (write your code instead of pass). Try them with the «Run» button. Each function that works correctly is 1 point.',
      parts: [t('plus5(x): returns x + 5. plus5(2) → 7 (easy)'), t('ends(s): returns the first and the last letter of the string together. ends("PYTHON") → PN (easy)'),
        t('shout(s): returns the string in capital letters with ! at the end. shout("hi") → HI! (medium)'), t('middle(s): returns letters 1, 2, 3 of the string. middle("PYTHON") → YTH (medium)'),
        t('vowels(s): returns the number of vowels a, e, i, o, u in the string (capitals count too). vowels("informatics") → 4 (hard)'),
        t('to_bin(n): returns n in binary as a string. to_bin(6) → 110 (hard)')] },
  ],
};
