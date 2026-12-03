// 3.6 Python-дағы сөздік (dict): кілт пен мән, жасау, қосу, өзгерту, өшіру, in, get, keys / values / items, санау үлгісі.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { lab, levels, page, plan10, play, pyTask, pyTitle, reflect, same, tag } from './lib';

export const P6: LabLesson = {
  id: 'info10-py-6',
  title: ['3.6 Python-дағы сөздік', '3.6 Словарь в Python', '3.6 Dictionary in Python'],
  summary: ['Сөздік (dict) мәнді нөмір бойынша емес, кілт бойынша сақтайды. Жасау, қосу, өзгерту, del, in, get, keys / values / items және сөздік арқылы санау.',
    'Словарь (dict) хранит значения не по номеру, а по ключу. Создание, добавление, изменение, del, in, get, keys / values / items и подсчёт через словарь.',
    'A dictionary (dict) keeps values by a key, not by a number. Creating, adding, changing, del, in, get, keys / values / items, and counting with a dict.'],
  objectives: [
    ['Сөздік жасап, оған кілт бойынша мән қосу, өзгерту және өшіру', 'Создавать словарь, добавлять, менять и удалять значения по ключу', 'Make a dict and add, change and delete values by key'],
    ['Кілттің бар-жоғын in арқылы тексеріп, get арқылы қатесіз оқу', 'Проверять ключ через in и читать без ошибки через get', 'Check a key with in and read it safely with get'],
    ['Сөздік арқылы элементтердің неше рет кездесетінін санау', 'Считать через словарь, сколько раз встречается каждый элемент', 'Count how many times each item occurs using a dict'],
  ],
  terms: [
    ['dict', 'Сөздік — «кілт: мән» жұптарының жиыны', 'Словарь — набор пар «ключ: значение»', 'A collection of key: value pairs'],
    ['key', 'Кілт — мәнді табатын бірегей атау (жол, сан)', 'Ключ — уникальное имя, по которому находят значение (строка, число)', 'The unique name a value is found by (a string or a number)'],
    ['value', 'Мән — кілтке байланған дерек, кез келген тип', 'Значение — данные, привязанные к ключу, любого типа', 'The data tied to a key, of any type'],
    ['KeyError', 'Жоқ кілт бойынша d[кілт] оқығанда шығатын қате', 'Ошибка при чтении d[ключ] по несуществующему ключу', 'The error when d[key] reads a key that is not there'],
  ],
  plan: plan10('3.6', ['Тізіммен, индекспен, циклмен жұмыс істейді; дайын функцияларды (3.5) және split-ті қолданады.', 'Работают со списками, индексами и циклами; используют встроенные функции (3.5) и split.', 'They work with lists, indices and loops, and use built-ins (3.5) and split.'], {
    aim: ['Барлық оқушылар: сөздік жасап, кілт бойынша мәнді оқиды және жоқ кілтті get арқылы өңдейді. Көпшілігі: кілт-мән жұптарын енгізуден оқып, сұраныстарға жауап береді. Кейбірі: тіркеу жүйесін сөздіктегі есептегішпен жазады (★).',
      'Все ученики: создают словарь, читают значение по ключу и обрабатывают отсутствующий ключ через get. Большинство: читают пары ключ-значение из ввода и отвечают на запросы. Некоторые: пишут систему регистрации со счётчиком в словаре (★).',
      'All students make a dict, read a value by its key and handle a missing key with get. Most read key-value pairs from the input and answer requests. Some write a registration system with a counter in a dict (★).'],
    diff: ['L1: ел → астана, жоқ болса unknown. L2: оқулықтағы «Сөздік» тапсырмасы (split(maxsplit=1)). L3 (★): «Тіркеу жүйесі». Симуляцияда кез келген кілтпен әрекетті тексеруге болады; «Кеңес» ашылады.',
      'L1: страна → столица, если нет — unknown. L2: задача «Словарь» из учебника (split(maxsplit=1)). L3 (★): «Система регистрации». В симуляции можно проверить любое действие с любым ключом; открывается «Подсказка».',
      'L1: country → capital, or unknown. L2: the textbook “Dictionary” task (split(maxsplit=1)). L3 (★): “Registration system”. Any action with any key can be tried in the simulation; hints open.'],
    assess: ['Код тапсырмалары: 2 + 3 + 4 ұпай (тесттер, жасырындары да бар). Деңгейлі сұрақтар: 1 + 2 + 3 ұпай. Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «тізім мен сөздіктің айырмасы неде?» (оқулықтағы Literacy сұрағы).',
      'Задачи с кодом: 2 + 3 + 4 балла (тесты, есть скрытые). Уровневые вопросы: 1 + 2 + 3 балла. Тест: 3 вопроса по 1 баллу. Формативное оценивание: «чем список отличается от словаря?» (вопрос Literacy из учебника).',
      'Code tasks: 2 + 3 + 4 points (tests, some hidden). Level questions: 1 + 2 + 3 points. Test: 3 questions, 1 point each. Formative check: “how is a list different from a dict?” (the textbook Literacy question).'],
    d: [['Дайын функциялар туралы сұраққа жауап беріп, деректі сақтау тәсілін таңдайды', 'Отвечает на вопрос о встроенных функциях и выбирает способ хранения данных', 'Answers a question on built-ins and picks a way to store data'],
      ['Беттерді оқиды; симуляцияда кілт қосып, өзгертіп, өшіріп, KeyError-ды өзі шығарады', 'Читает страницы; в симуляции добавляет, меняет, удаляет ключи и сам вызывает KeyError', 'Reads the pages; in the simulation adds, changes and deletes keys and causes a KeyError itself'],
      ['Санау мысалын іске қосады, мұғаліммен ең жиі сөзді табады', 'Запускает пример подсчёта, с учителем находит самое частое слово', 'Runs the counting example; finds the most frequent word with the teacher'],
      ['L1–L3 сұрақтарына жауап беріп, үш бағдарлама жазады (★ — қалауы бойынша)', 'Отвечает на L1–L3 и пишет три программы (★ — по желанию)', 'Answers L1–L3 and writes three programs (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Сұрақтарды шығарып, жауаптарды пульттен көреді', 'Выводит вопросы, смотрит ответы на пульте', 'Shows the questions and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда d["Tokyo"] мен "Tokyo" in d нәтижесін сыныппен болжайды', 'Объясняет страницы; в симуляции вместе с классом предсказывает d["Tokyo"] и "Tokyo" in d', 'Explains the pages; predicts d["Tokyo"] and "Tokyo" in d with the class in the simulation'],
      ['Мысалды тақтада басқа мәтінмен іске қосады; max(counts, key=counts.get) жолын қадамдап түсіндіреді', 'Запускает пример на доске с другим текстом; по шагам объясняет max(counts, key=counts.get)', 'Runs the example on the board with other text; explains max(counts, key=counts.get) step by step'],
      ['Пульттен бақылайды; KeyError алған оқушыға get не in қолдануды ұсынады', 'Следит на пульте; ученику с KeyError предлагает get или in', 'Watches the remote; suggests get or in to a student who hits KeyError'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: [['Тест (автоматты)', 'Тест (автоматически)', 'Test (automatic)'], ['Ауызша сұрақ', 'Устный вопрос', 'Spoken question'], ['Бірге шешу', 'Совместное решение', 'Solving together'],
      ['Тесттер: 1 + 2 + 3 және 2 + 3 + 4 ұпай', 'Тесты: 1 + 2 + 3 и 2 + 3 + 4 балла', 'Tests: 1 + 2 + 3 and 2 + 3 + 4 points'], ['Тест 3 ұпай, рефлексия', 'Тест 3 балла, рефлексия', 'Test 3 points, reflection']],
  }),
  slides: [
    pyTitle(['3.6 Python-дағы сөздік', '3.6 Словарь в Python', '3.6 Dictionary in Python'], 'py-dict'),
    tag(quiz(['Қайталау: len', 'Повторение: len', 'Review: len'], ["print(len('hello')) не шығарады?", "Что выведет print(len('hello'))?", "What does print(len('hello')) print?"],
      [same("'hello'"), same("'h'"), same('5'), same('4')], 2,
      ['len жолдағы символдар санын қайтарады: h, e, l, l, o — 5.', 'len возвращает число символов: h, e, l, l, o — 5.', 'len returns the number of characters: h, e, l, l, o — 5.']), 'warmup',
      ['5 минут. Айтыңыз: «Тізімде мәнді нөмірі бойынша табамыз. Ал телефон кітапшасында адамды атымен іздейміз — бүгін осыны үйренеміз.»', '5 минут. Скажите: «В списке значение ищем по номеру. А в телефонной книге ищем человека по имени — этому и научимся.»', '5 minutes. Say: “In a list we find a value by its number. In a phone book we look a person up by name — that is today’s topic.”']),
    tag(quiz(['Ойлан: қалай сақтаймыз?', 'Подумай: как хранить?', 'Think: how to store it?'], ['Әр оқушының бағасын оның АТЫ бойынша тез табу керек. Қай жазу ыңғайлы?', 'Нужно быстро находить оценку ученика по его ИМЕНИ. Какая запись удобнее?', 'You need to find each student’s mark quickly by NAME. Which is handier?'],
      [same("{'Aru': 5, 'Dias': 4}"), same('[5, 4]'), same("'Aru 5 Dias 4'"), same('54')], 0,
      ['Сөздікте баға атпен байланған: marks[\'Aru\'] → 5. Тізімде кімнің бағасы қай орында екенін бөлек есте сақтау керек.', 'В словаре оценка привязана к имени: marks[\'Aru\'] → 5. В списке пришлось бы отдельно помнить, чья оценка на каком месте.', 'In a dict the mark is tied to the name: marks[\'Aru\'] → 5. With a list you would have to remember separately whose mark is where.']), 'warmup'),

    tag(page('explain', ['Сөздік деген не', 'Что такое словарь', 'What a dictionary is'], [
      ["{'кілт': мән} — жұптар фигуралы жақшада", "{'ключ': значение} — пары в фигурных скобках", "{'key': value} — pairs in curly brackets"],
      ['d[кілт] — мәнді кілт бойынша оқу', 'd[ключ] — значение по ключу', 'd[key] reads a value by its key'],
      ['Жоқ кілт → KeyError', 'Нет ключа → KeyError', 'A missing key gives KeyError'],
      ['{} немесе dict() — бос сөздік', '{} или dict() — пустой словарь', '{} or dict() is an empty dict'],
    ], {
      code: "capitals = {'Kazakhstan': 'Astana', 'USA': 'Washington'}\nprint(capitals['Kazakhstan'])   # Astana\nprint(len(capitals))            # 2\nempty = {}                      # or dict()\nprint(type(empty))              # <class 'dict'>",
      read: [`# Неге?

Тізімде мән **нөмір** (индекс) бойынша табылады: \`cities[2]\`. Бірақ өмірде деректі көбіне **атауы** бойынша іздейміз: сөздікте сөзді, телефон кітапшасында адамды, журналда оқушыны. Ол үшін Python-да **сөздік** (dict, dictionary) бар.

# Қалай?

Сөздік — **«кілт: мән»** жұптарының жиыны. Жұптар фигуралы жақшаға жазылып, үтірмен бөлінеді:

\`capitals = {'Kazakhstan': 'Astana', 'USA': 'Washington'}\`

Мұнда \`'Kazakhstan'\` — **кілт**, \`'Astana'\` — оның **мәні**. Мәнді оқу тізімдегідей төртбұрышты жақшамен жазылады, бірақ ішіне индекс емес, кілт қойылады: \`capitals['Kazakhstan']\` → \`'Astana'\` (1-сурет).

Бос сөздік екі жолмен жасалады: \`{}\` немесе \`dict()\`. Сөздіктің ұзындығы — жұптар саны: \`len(capitals)\` = 2.

# Мысал

Оқушылардың бағалары: \`marks = {'Aru': 5, 'Dias': 4}\`. \`marks['Dias']\` → 4. Кілттер көбіне жол не бүтін сан, ал мән кез келген тип бола алады: сан, жол, тізім, тіпті басқа сөздік. Сөздік пен тізім жиі бірге жүреді: \`{'7A': ['Aru', 'Dias']}\` — сыныптың оқушылар тізімі.

# Жиі қате

Жоқ кілтті оқу: \`capitals['Japan']\` → **KeyError: 'Japan'**. Бағдарлама сол жерде тоқтайды. Келесі беттерде оның алдын алудың екі жолын көреміз: \`in\` және \`get\`.`,
        `# Зачем?

В списке значение находят по **номеру** (индексу): \`cities[2]\`. Но в жизни данные чаще ищут по **названию**: слово в словаре, человека в телефонной книге, ученика в журнале. Для этого в Python есть **словарь** (dict, dictionary).

# Как?

Словарь — набор пар **«ключ: значение»**. Пары пишутся в фигурных скобках через запятую:

\`capitals = {'Kazakhstan': 'Astana', 'USA': 'Washington'}\`

Здесь \`'Kazakhstan'\` — **ключ**, \`'Astana'\` — его **значение**. Значение читают квадратными скобками, как в списке, но внутри не индекс, а ключ: \`capitals['Kazakhstan']\` → \`'Astana'\` (рисунок 1).

Пустой словарь создают двумя способами: \`{}\` или \`dict()\`. Длина словаря — число пар: \`len(capitals)\` = 2.

# Пример

Оценки учеников: \`marks = {'Aru': 5, 'Dias': 4}\`. \`marks['Dias']\` → 4. Ключ обычно строка или целое число, а значение может быть любым: число, строка, список и даже другой словарь. Словарь и список часто используют вместе: \`{'7A': ['Aru', 'Dias']}\` — список учеников класса.

# Частая ошибка

Читать несуществующий ключ: \`capitals['Japan']\` → **KeyError: 'Japan'**. Программа останавливается на этой строке. На следующих страницах увидим два способа этого избежать: \`in\` и \`get\`.`,
        `# Why?

In a list a value is found by its **number** (index): \`cities[2]\`. In real life we usually look data up by **name**: a word in a dictionary, a person in a phone book, a student in the register. For that Python has the **dictionary** (dict).

# How?

A dict is a collection of **key: value** pairs. The pairs go in curly brackets, separated by commas:

\`capitals = {'Kazakhstan': 'Astana', 'USA': 'Washington'}\`

Here \`'Kazakhstan'\` is a **key** and \`'Astana'\` is its **value**. You read a value with square brackets, as in a list, but you put a key inside instead of an index: \`capitals['Kazakhstan']\` → \`'Astana'\` (figure 1).

There are two ways to make an empty dict: \`{}\` or \`dict()\`. The length of a dict is the number of pairs: \`len(capitals)\` is 2.

# Example

Students' marks: \`marks = {'Aru': 5, 'Dias': 4}\`. \`marks['Dias']\` → 4. A key is usually a string or a whole number, while a value can be anything: a number, a string, a list, even another dict. Dicts and lists often go together: \`{'7A': ['Aru', 'Dias']}\` maps a class to its list of students.

# Common mistake

Reading a key that is not there: \`capitals['Japan']\` → **KeyError: 'Japan'**. The program stops on that line. The next pages show two ways to avoid it: \`in\` and \`get\`.`],
      figs: [{ art: 'py-dict', cap: ['Тізім: нөмір → мән. Сөздік: кілт → мән', 'Список: номер → значение. Словарь: ключ → значение', 'A list: number → value. A dict: key → value'] }],
      notes: ['10 минут: үш бет және симуляция. Сұраңыз: «Сөздікте бірдей екі кілт бола ма?» (Жауабы: жоқ, екінші жазу біріншісін ауыстырады.)', '10 минут: три страницы и симуляция. Спросите: «Могут ли в словаре быть два одинаковых ключа?» (Ответ: нет, вторая запись заменит первую.)', '10 minutes: three pages and the simulation. Ask: “Can a dict have two equal keys?” (Answer: no, the second one replaces the first.)'],
    }), 'explain'),
    tag(page('explain', ['Қосу, өзгерту, өшіру, тексеру', 'Добавить, изменить, удалить, проверить', 'Add, change, delete, check'], [
      ["d['Japan'] = 'Tokyo' — жаңа кілт қосылады", "d['Japan'] = 'Tokyo' — добавится новый ключ", "d['Japan'] = 'Tokyo' adds a new key"],
      ['Бар кілтке жазсаң — мәні ауысады', 'Запись в существующий ключ меняет значение', 'Writing to an existing key changes its value'],
      ["del d['USA'] — жұпты өшіреді", "del d['USA'] — удаляет пару", "del d['USA'] removes the pair"],
      ["'Japan' in d — тек кілттерден іздейді", "'Japan' in d — ищет только среди ключей", "'Japan' in d looks only at the keys"],
    ], {
      code: "d = {'Kazakhstan': 'Astana', 'USA': 'Washington'}\nd['Japan'] = 'Tokyo'    # new pair\nd['USA'] = 'DC'         # value replaced\ndel d['USA']\nprint(d)  # {'Kazakhstan': 'Astana', 'Japan': 'Tokyo'}\nprint('Japan' in d, 'Tokyo' in d)   # True False",
      read: [`# Неге?

Сөздік өзгермелі: оқушы келсе — қосамыз, бағасы өзгерсе — жаңартамыз, кетсе — өшіреміз. Жолдан айырмашылығы осы: жолды орнында өзгерту мүмкін емес еді (3.1), ал сөздікті болады.

# Қалай?

Барлығы бір ғана жазумен жасалады — **\`d[кілт] = мән\`** (1-сурет):

- кілт **жоқ** болса — сөздіктің соңына **жаңа жұп** қосылады;
- кілт **бар** болса — оның **мәні ауысады**, жаңа жұп пайда болмайды.

Сондықтан сөздіктегі кілттер әрқашан **бірегей**: бір кілт — бір мән.

Жұпты өшіру: **\`del d[кілт]\`**. Кілт жоқ болса, мұнда да KeyError шығады.

Кілттің бар-жоғын тексеру: **\`кілт in d\`** → True не False. Есте сақта: \`in\` тек **кілттерден** іздейді. \`'Tokyo' in d\` → False, себебі 'Tokyo' — мән, кілт емес.

# Мысал

\`if name in marks: print(marks[name])\` — кілт бар болғанда ғана оқиды, сондықтан KeyError болмайды.

# Жиі қате

Қосу үшін тізімдегідей \`append\` іздеу. Сөздікте \`append\` жоқ: жаңа кілтке мән беру жеткілікті. Тағы бір қате — кілтті тырнақшасыз жазу: \`d[Japan]\` — Python Japan деген айнымалыны іздеп, NameError береді.`,
        `# Зачем?

Словарь изменяемый: пришёл ученик — добавляем, изменилась оценка — обновляем, ушёл — удаляем. В этом отличие от строки: строку нельзя изменить на месте (3.1), а словарь можно.

# Как?

Всё делается одной записью — **\`d[ключ] = значение\`** (рисунок 1):

- если ключа **нет**, в конец словаря добавляется **новая пара**;
- если ключ **есть**, его **значение меняется**, новой пары не появляется.

Поэтому ключи в словаре всегда **уникальны**: один ключ — одно значение.

Удалить пару: **\`del d[ключ]\`**. Если ключа нет, здесь тоже будет KeyError.

Проверить, есть ли ключ: **\`ключ in d\`** → True или False. Запомни: \`in\` ищет только среди **ключей**. \`'Tokyo' in d\` → False, потому что 'Tokyo' — значение, а не ключ.

# Пример

\`if name in marks: print(marks[name])\` — читает, только если ключ есть, поэтому KeyError не будет.

# Частая ошибка

Искать \`append\`, как у списка. У словаря нет \`append\`: достаточно присвоить значение новому ключу. Ещё одна ошибка — ключ без кавычек: \`d[Japan]\` — Python ищет переменную Japan и выдаёт NameError.`,
        `# Why?

A dict can change: a student arrives, so we add them; a mark changes, so we update it; someone leaves, so we delete them. That is the difference from a string: a string cannot be changed in place (3.1), but a dict can.

# How?

All of it is done with one line, **\`d[key] = value\`** (figure 1):

- if the key is **not there**, a **new pair** is added at the end of the dict;
- if the key **is there**, its **value is replaced** and no new pair appears.

So the keys of a dict are always **unique**: one key, one value.

To delete a pair: **\`del d[key]\`**. If the key is not there, this gives KeyError too.

To check whether a key is there: **\`key in d\`** → True or False. Remember: \`in\` only looks at the **keys**. \`'Tokyo' in d\` is False because 'Tokyo' is a value, not a key.

# Example

\`if name in marks: print(marks[name])\` reads only when the key exists, so there is no KeyError.

# Common mistake

Looking for \`append\` as with a list. A dict has no \`append\`: giving a new key a value is enough. Another mistake is a key without quotes: \`d[Japan]\` makes Python look for a variable called Japan and fail with NameError.`],
      figs: [{ art: 'py-dict-ops', cap: ['Бір жазу — қосу да, өзгерту де', 'Одна запись — и добавить, и изменить', 'One line both adds and changes'] }],
    }), 'explain'),
    tag(lab('explain', ['Симуляция: сөздікпен әрекеттер', 'Симуляция: действия со словарём', 'Simulation: working with a dict'], [
      ["Кілтке Japan жазып, d['Japan'] бас: не шықты? Сосын d[...] = ... басып, қайта байқа.", "Впиши ключ Japan и нажми d['Japan']: что вышло? Потом нажми d[...] = ... и попробуй снова.", "Type the key Japan and press d['Japan']: what happens? Then press d[...] = ... and try again."],
      ['Кілтке Tokyo жазып, in батырмасын бас. Неге False?', 'Впиши ключ Tokyo и нажми in. Почему False?', 'Type the key Tokyo and press in. Why is it False?'],
      ['USA кілтіне екі түрлі мән жаз: жұптар саны өсті ме?', 'Запиши в ключ USA два разных значения: выросло ли число пар?', 'Write two different values to the key USA: did the number of pairs grow?'],
    ], { kind: 'pydict', d: [['Kazakhstan', 'Astana'], ['USA', 'Washington']], k: 'Japan', v: 'Tokyo' }, { notes: ['Симуляция Python-ның өз ережесімен жұмыс істейді (CPython-мен тексерілген). Сұраңыз: «get пен d[кілт] айырмасы неде?»', 'Симуляция работает по правилам самого Python (проверено на CPython). Спросите: «Чем get отличается от d[ключ]?»', 'The simulation follows Python’s own rules (checked against CPython). Ask: “How is get different from d[key]?”'] }), 'explain'),
    tag(page('explain', ['get, keys, values, items және санау', 'get, keys, values, items и подсчёт', 'get, keys, values, items and counting'], [
      ['d.get(k) — жоқ болса None, d.get(k, 0) — жоқ болса 0', 'd.get(k) — нет ключа: None, d.get(k, 0) — нет ключа: 0', 'd.get(k) gives None when missing, d.get(k, 0) gives 0'],
      ['keys(), values(), items() — кілттер, мәндер, жұптар', 'keys(), values(), items() — ключи, значения, пары', 'keys(), values(), items() — keys, values, pairs'],
      ['for k, v in d.items(): — барлық жұпты аралау', 'for k, v in d.items(): — обойти все пары', 'for k, v in d.items(): walks over every pair'],
      ['counts[w] = counts.get(w, 0) + 1 — санау', 'counts[w] = counts.get(w, 0) + 1 — подсчёт', 'counts[w] = counts.get(w, 0) + 1 counts'],
    ], {
      code: "d = {'A1': '123', 'A2': '456'}\nprint(d.get('A3'))        # None\nprint(d.get('A3', -1))    # -1\nfor k, v in d.items():\n    print(k, v)           # A1 123 / A2 456\nd.update({'A1': '333', 'A3': '789'})\nprint(d)  # {'A1': '333', 'A2': '456', 'A3': '789'}",
      read: [`# Неге?

\`d[кілт]\` жоқ кілтте бағдарламаны тоқтатады. Ал \`in\` арқылы тексеру екі жол алады. Python мұны бір әдіспен шешеді. Сонымен қатар сөздіктің барлық жұбын аралау және санау — ең жиі кездесетін есептер.

# Қалай?

- **\`d.get(k)\`** — кілт бар болса мәні, жоқ болса **None**; қате болмайды. **\`d.get(k, әдепкі)\`** — жоқ болса екінші аргумент қайтады (1-сурет).
- **\`d.keys()\`**, **\`d.values()\`**, **\`d.items()\`** — кілттер, мәндер және (кілт, мән) жұптары, қосылған ретімен.
- **\`for k, v in d.items():\`** — әр жұпты кезекпен алады.
- **\`d.update({...})\`** — бірнеше жұпты бірден қосады не жаңартады; **\`d.pop(k)\`** — жұпты өшіріп, мәнін қайтарады.

**Санау үлгісі** (2-сурет): \`counts[w] = counts.get(w, 0) + 1\`. Сөз алғаш кездессе, \`get\` 0 береді де, мән 1 болады; қайта кездессе, бұрынғы санға 1 қосылады.

# Мысал

\`'red blue red green blue red'\` мәтініндегі сөздер санағаннан кейін: \`{'red': 3, 'blue': 2, 'green': 1}\`. Ең жиі сөз: \`max(counts, key=counts.get)\` → 'red'.

# Жиі қате

\`counts[w] += 1\` деп бірден жазу: сөз бірінші рет келгенде кілт әлі жоқ, сондықтан KeyError шығады.`,
        `# Зачем?

\`d[ключ]\` останавливает программу на отсутствующем ключе. Проверка через \`in\` занимает две строки. Python решает это одним методом. Кроме того, обойти все пары словаря и посчитать что-нибудь — самые частые задачи.

# Как?

- **\`d.get(k)\`** — значение, если ключ есть, иначе **None**; ошибки нет. **\`d.get(k, по_умолчанию)\`** — если ключа нет, вернётся второй аргумент (рисунок 1).
- **\`d.keys()\`**, **\`d.values()\`**, **\`d.items()\`** — ключи, значения и пары (ключ, значение) в порядке добавления.
- **\`for k, v in d.items():\`** — берёт пары по очереди.
- **\`d.update({...})\`** добавляет или обновляет сразу несколько пар; **\`d.pop(k)\`** удаляет пару и возвращает её значение.

**Шаблон подсчёта** (рисунок 2): \`counts[w] = counts.get(w, 0) + 1\`. Если слово встретилось впервые, \`get\` даёт 0 и значение станет 1; если снова — к прежнему числу прибавится 1.

# Пример

После подсчёта слов текста \`'red blue red green blue red'\`: \`{'red': 3, 'blue': 2, 'green': 1}\`. Самое частое слово: \`max(counts, key=counts.get)\` → 'red'.

# Частая ошибка

Сразу писать \`counts[w] += 1\`: когда слово приходит впервые, ключа ещё нет, и будет KeyError.`,
        `# Why?

\`d[key]\` stops the program on a missing key, and checking with \`in\` takes two lines. Python solves this with one method. Walking over all the pairs of a dict and counting things are also the most common tasks.

# How?

- **\`d.get(k)\`** gives the value if the key is there, otherwise **None**, with no error. **\`d.get(k, default)\`** gives the second argument when the key is missing (figure 1).
- **\`d.keys()\`**, **\`d.values()\`**, **\`d.items()\`** — the keys, the values and the (key, value) pairs, in the order they were added.
- **\`for k, v in d.items():\`** takes the pairs one by one.
- **\`d.update({...})\`** adds or updates several pairs at once; **\`d.pop(k)\`** removes a pair and returns its value.

**The counting pattern** (figure 2): \`counts[w] = counts.get(w, 0) + 1\`. When a word is new, \`get\` gives 0 and the value becomes 1; when it comes again, 1 is added to the old number.

# Example

After counting the words of \`'red blue red green blue red'\`: \`{'red': 3, 'blue': 2, 'green': 1}\`. The most frequent word: \`max(counts, key=counts.get)\` → 'red'.

# Common mistake

Writing \`counts[w] += 1\` straight away: when a word comes for the first time its key is not there yet, so you get KeyError.`],
      figs: [{ art: 'py-dict-methods', cap: ['get қате бермейді; keys, values, items', 'get не падает; keys, values, items', 'get does not fail; keys, values, items'] },
        { art: 'py-dict-count', cap: ['Сөздік арқылы санау', 'Подсчёт через словарь', 'Counting with a dict'] }],
    }), 'explain'),

    tag(play(['Өзің іске қос: сөздерді санау', 'Запусти сам: подсчёт слов', 'Run it yourself: counting words'], [
      ['Кіріске өз сөйлеміңді жаз.', 'Впиши своё предложение.', 'Type your own sentence.'],
      ['get(w, 0) орнына counts[w] + 1 жазып көр: не болды?', 'Замени get(w, 0) на counts[w] + 1: что случилось?', 'Replace get(w, 0) with counts[w] + 1: what happens?'],
      ['Сөздерді емес, әріптерді сана: for w in text:', 'Посчитай не слова, а буквы: for w in text:', 'Count letters instead of words: for w in text:'],
    ], "text = input()\ncounts = {}\nfor w in text.split():\n    counts[w] = counts.get(w, 0) + 1\nfor w, n in counts.items():\n    print(w, n)", 'red blue red green blue red',
      ['8 минут (мысал). Сұраңыз: «Сөздер неге осы ретпен шықты?» (Жауабы: сөздік қосылу ретін сақтайды.)', '8 минут (пример). Спросите: «Почему слова вышли в таком порядке?» (Ответ: словарь хранит порядок добавления.)', '8 minutes (example). Ask: “Why do the words come out in this order?” (Answer: a dict keeps the order they were added.)']), 'example'),
    tag(walk(['Шешілген мысал: ең жиі сөз', 'Разобранный пример: самое частое слово', 'Worked example: the most frequent word'],
      ['Бір жолда бос орынмен бөлінген сөздер берілген. Ең жиі кездесетін сөзді шығар (теңдей болса — бірінші кездескені).', 'В строке слова через пробел. Выведи самое частое слово (при равенстве — то, что встретилось раньше).', 'A line holds words separated by spaces. Print the most frequent word (on a tie, the one that came first).'], [
      ['Бос сөздік: counts = {}. Кілт — сөз, мән — неше рет кездескені.', 'Пустой словарь: counts = {}. Ключ — слово, значение — сколько раз встретилось.', 'An empty dict: counts = {}. The key is a word, the value is how many times it occurred.'],
      ['Әр сөз үшін: counts[w] = counts.get(w, 0) + 1 → {\'red\': 3, \'blue\': 2, \'green\': 1}.', 'Для каждого слова: counts[w] = counts.get(w, 0) + 1 → {\'red\': 3, \'blue\': 2, \'green\': 1}.', 'For each word: counts[w] = counts.get(w, 0) + 1 → {\'red\': 3, \'blue\': 2, \'green\': 1}.'],
      ['max(counts, key=counts.get) — кілттерді аралап, мәні бойынша салыстырады (3.5-тегі key). Теңдей болса, біріншісі қалады.', 'max(counts, key=counts.get) перебирает ключи и сравнивает по значению (key из 3.5). При равенстве остаётся первый.', 'max(counts, key=counts.get) goes over the keys and compares them by value (key from 3.5). On a tie the first one stays.'],
      ['Тексеру: red blue red green blue red → red.', 'Проверка: red blue red green blue red → red.', 'Check: red blue red green blue red → red.'],
    ], same("counts = {}\nfor w in input().split():\n    counts[w] = counts.get(w, 0) + 1\nprint(max(counts, key=counts.get))")), 'example'),

    tag(levels(['Ойлан: L1–L3', 'Подумай: L1–L3', 'Think: L1–L3'], ['Бағдарлама не шығарады? Тек нәтижені жаз.', 'Что выведет программа? Пиши только результат.', 'What does the program print? Type only the result.'], [
      { title: same('d[k] = v'), prompt: ["d = {'a': 1, 'b': 2}\nd['a'] = 5\nprint(d['a'] + d['b'])", "d = {'a': 1, 'b': 2}\nd['a'] = 5\nprint(d['a'] + d['b'])", "d = {'a': 1, 'b': 2}\nd['a'] = 5\nprint(d['a'] + d['b'])"], accept: ['7'],
        why: ["d['a'] 5-ке ауысты: 5 + 2 = 7.", "d['a'] стало 5: 5 + 2 = 7.", "d['a'] became 5: 5 + 2 = 7."] },
      { title: same('get'), prompt: ["d = {'x': 1}\nprint(d.get('y', 0) + len(d))", "d = {'x': 1}\nprint(d.get('y', 0) + len(d))", "d = {'x': 1}\nprint(d.get('y', 0) + len(d))"], accept: ['1'],
        why: ["'y' жоқ, get 0 береді; len(d) = 1: 0 + 1 = 1.", "'y' нет, get даёт 0; len(d) = 1: 0 + 1 = 1.", "'y' is missing so get gives 0; len(d) is 1: 0 + 1 = 1."] },
      { title: ['★ Санау', '★ Подсчёт', '★ Counting'], prompt: ["d = {}\nfor c in 'banana':\n    d[c] = d.get(c, 0) + 1\nprint(d['a'] * 10 + len(d))", "d = {}\nfor c in 'banana':\n    d[c] = d.get(c, 0) + 1\nprint(d['a'] * 10 + len(d))", "d = {}\nfor c in 'banana':\n    d[c] = d.get(c, 0) + 1\nprint(d['a'] * 10 + len(d))"], accept: ['33'],
        why: ["d = {'b': 1, 'a': 3, 'n': 2}: 3 · 10 + 3 = 33.", "d = {'b': 1, 'a': 3, 'n': 2}: 3 · 10 + 3 = 33.", "d = {'b': 1, 'a': 3, 'n': 2}: 3 · 10 + 3 = 33."] },
    ], { notes: ['Жауаптар: 7, 1, 33.', 'Ответы: 7, 1, 33.', 'Answers: 7, 1, 33.'] }), 'practice'),
    tag(pyTask(['L1. Астаналар', 'L1. Столицы', 'L1. Capitals'], ['Бағдарламада capitals сөздігі бар. Ел атауын оқып, оның астанасын шығар. Сөздікте ондай ел жоқ болса, unknown деп шығар.\nМысал: Japan → Tokyo', 'В программе есть словарь capitals. Прочитай название страны и выведи её столицу. Если такой страны нет, выведи unknown.\nПример: Japan → Tokyo', 'The program has a dict called capitals. Read a country name and print its capital. If there is no such country, print unknown.\nExample: Japan → Tokyo'], {
      starter: "capitals = {'Kazakhstan': 'Astana', 'Japan': 'Tokyo', 'France': 'Paris', 'Egypt': 'Cairo'}\ncountry = input()\n", points: 2,
      tests: [{ input: 'Japan', out: 'Tokyo' }, { input: 'Kazakhstan', out: 'Astana' }, { input: 'Brazil', out: 'unknown', hidden: true }, { input: 'Egypt', out: 'Cairo', hidden: true }],
      ref: "capitals = {'Kazakhstan': 'Astana', 'Japan': 'Tokyo', 'France': 'Paris', 'Egypt': 'Cairo'}\ncountry = input()\nprint(capitals.get(country, 'unknown'))",
      hints: [["capitals[country] жоқ елде KeyError береді.", "capitals[country] на несуществующей стране даёт KeyError.", "capitals[country] fails with KeyError for a missing country."], ["capitals.get(country, 'unknown') — бір жолмен.", "capitals.get(country, 'unknown') — одной строкой.", "capitals.get(country, 'unknown') does it in one line."]],
    }), 'practice'),
    tag(pyTask(['L2. Сөздік', 'L2. Словарь', 'L2. Dictionary'], ['Бірінші жолда n. Келесі n жолдың әрқайсысында сөз және бос орыннан кейін оның түсіндірмесі (бірнеше сөзден тұруы мүмкін). Сосын m және m сұраныс сөз. Әр сұранысқа түсіндірмесін шығар, сөз жоқ болса -1.\nКеңес: line.split(maxsplit=1)', 'В первой строке n. В каждой из следующих n строк слово и после пробела его толкование (может быть из нескольких слов). Затем m и m слов-запросов. На каждый запрос выведи толкование, а если слова нет — -1.\nПодсказка: line.split(maxsplit=1)', 'The first line is n. Each of the next n lines holds a word and, after a space, its meaning (possibly several words). Then come m and m request words. For each request print the meaning, or -1 if the word is not there.\nTip: line.split(maxsplit=1)'], {
      starter: 'n = int(input())\nterms = {}\n', points: 3,
      tests: [{ input: "3\nApple A spherical fruit\nSmartphone Electronic device that has all computer's functions\nMouse Device to point on items inside a screen\n2\nApple\nBook", out: 'A spherical fruit\n-1' },
        { input: '2\ncat a small animal\ndog a loyal friend\n3\ndog\ncat\ndog', out: 'a loyal friend\na small animal\na loyal friend' },
        { input: '1\nPython a programming language\n2\npython\nPython', out: '-1\na programming language', hidden: true },
        { input: '2\nx first\nx second\n1\nx', out: 'second', hidden: true }],
      ref: "n = int(input())\nterms = {}\nfor _ in range(n):\n    word, meaning = input().split(maxsplit=1)\n    terms[word] = meaning\nm = int(input())\nfor _ in range(m):\n    print(terms.get(input(), -1))",
      hints: [['word, meaning = input().split(maxsplit=1) — бірінші бос орыннан ғана бөледі.', 'word, meaning = input().split(maxsplit=1) — делит только по первому пробелу.', 'word, meaning = input().split(maxsplit=1) splits at the first space only.'], ['Жауап: print(terms.get(word, -1)). Бір сөз екі рет келсе, соңғысы қалады.', 'Ответ: print(terms.get(word, -1)). Если слово пришло дважды, останется последнее.', 'The answer: print(terms.get(word, -1)). A word given twice keeps the last meaning.']],
    }), 'practice'),
    tag(pyTask(['L3 ★. Тіркеу жүйесі', 'L3 ★. Система регистрации', 'L3 ★. Registration system'], ['n пайдаланушы тіркеледі (атаулары тек кіші латын әріптерінен). Әр атау үшін: ол бұрын болмаса OK шығар; бұрын болса, атауға оның қайталану нөмірін жалғап шығар: abs1, abs2, …\nМысал: 5 / abs bcd abs bcd abs → OK OK abs1 bcd1 abs2 (әрқайсысы жеке жолда)', 'Регистрируются n пользователей (имена только из строчных латинских букв). Для каждого имени: если его ещё не было, выведи OK; если было — имя с номером повтора: abs1, abs2, …\nПример: 5 / abs bcd abs bcd abs → OK OK abs1 bcd1 abs2 (каждое с новой строки)', 'n users register (names use small Latin letters only). For each name: if it is new, print OK; otherwise print the name with its repeat number: abs1, abs2, …\nExample: 5 / abs bcd abs bcd abs → OK OK abs1 bcd1 abs2 (one per line)'], {
      starter: 'n = int(input())\nseen = {}\n', points: 4,
      tests: [{ input: '5\nabs\nbcd\nabs\nbcd\nabs', out: 'OK\nOK\nabs1\nbcd1\nabs2' }, { input: '3\nann\nann\nann', out: 'OK\nann1\nann2' },
        { input: '1\nx', out: 'OK', hidden: true }, { input: '6\na\nb\na\na\nb\nc', out: 'OK\nOK\na1\na2\nb1\nOK', hidden: true }],
      ref: "n = int(input())\nseen = {}\nfor _ in range(n):\n    name = input()\n    if name in seen:\n        print(name + str(seen[name]))\n        seen[name] += 1\n    else:\n        print('OK')\n        seen[name] = 1",
      hints: [['seen[name] — бұл атау неше рет келгені (немесе келесі нөмір).', 'seen[name] — сколько раз пришло это имя (или следующий номер).', 'seen[name] is how many times this name came (or the next number).'], ["Бірінші рет: seen[name] = 1, OK. Қайта келсе: name + str(seen[name]), сосын seen[name] += 1.", "Впервые: seen[name] = 1, OK. Повтор: name + str(seen[name]), затем seen[name] += 1.", "The first time: seen[name] = 1 and OK. A repeat: name + str(seen[name]), then seen[name] += 1."]],
    }), 'practice'),

    tag(quiz(['Тест: in', 'Тест: in', 'Test: in'], ["d = {'Japan': 'Tokyo'}\nprint('Tokyo' in d)", "d = {'Japan': 'Tokyo'}\nprint('Tokyo' in d)", "d = {'Japan': 'Tokyo'}\nprint('Tokyo' in d)"],
      [same('True'), same('False'), same('Tokyo'), same('KeyError')], 1,
      ["in тек кілттерден іздейді. 'Tokyo' — мән, сондықтан False.", "in ищет только среди ключей. 'Tokyo' — значение, поэтому False.", "in looks only at the keys. 'Tokyo' is a value, so it is False."]), 'check',
      ['7 минут: үш сұрақ және қорытынды.', '7 минут: три вопроса и итог.', '7 minutes: three questions and the wrap-up.']),
    tag(quiz(['Тест: кілт бірегей', 'Тест: ключ уникален', 'Test: unique keys'], ["d = {'a': 1}\nd['a'] = 2\nd['b'] = 3\nprint(len(d))", "d = {'a': 1}\nd['a'] = 2\nd['b'] = 3\nprint(len(d))", "d = {'a': 1}\nd['a'] = 2\nd['b'] = 3\nprint(len(d))"],
      [same('1'), same('2'), same('3'), same('6')], 1,
      ["d['a'] = 2 жаңа жұп қоспайды, мәнді ауыстырады. Жұптар: 'a' және 'b' — 2.", "d['a'] = 2 не добавляет пару, а меняет значение. Пары: 'a' и 'b' — 2.", "d['a'] = 2 does not add a pair; it changes the value. The pairs are 'a' and 'b': 2."]), 'check'),
    tag(quiz(['Тест: жоқ кілт', 'Тест: нет ключа', 'Test: a missing key'], ["d = {'A1': '123'}\nprint(d['A3'])", "d = {'A1': '123'}\nprint(d['A3'])", "d = {'A1': '123'}\nprint(d['A3'])"],
      [same('None'), same('-1'), same("KeyError: 'A3'"), same("''")], 2,
      ["d[кілт] жоқ кілтте KeyError береді. None қайтаратын — d.get('A3').", "d[ключ] на отсутствующем ключе даёт KeyError. None возвращает d.get('A3').", "d[key] on a missing key raises KeyError. d.get('A3') is what returns None."]), 'check'),
    reflect(),
  ],
};
