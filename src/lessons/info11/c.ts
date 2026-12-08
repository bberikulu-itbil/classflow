// 3.3 Main components of tablets: layers, the motherboard's two sides, resistive vs capacitive touchscreens, screen size / resolution / PPI, battery, case.
// Every number was computed (PPI = √(w² + h²) ÷ d); the textbook's "first widely sold tablet" claim is softened (Newton MessagePad was a PDA).
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H3: LabLesson = {
  id: 'info11-hw-3',
  title: ['3.3 Планшеттің негізгі компоненттері', '3.3 Основные компоненты планшета', '3.3 Main components of tablets'],
  summary: ['Планшет қабаттардан тұрады: сенсорлық әйнек, дисплей, аналық плата, аккумулятор, корпус. Резистивті және сыйымдылықты экран, экранның өлшемі, ажыратымдылығы мен PPI, аккумулятордың сыйымдылығы.',
    'Планшет состоит из слоёв: сенсорное стекло, дисплей, материнская плата, аккумулятор, корпус. Резистивный и ёмкостный экран, размер, разрешение и PPI экрана, ёмкость аккумулятора.',
    'A tablet is a stack of layers: touch glass, display, motherboard, battery, case. Resistive and capacitive screens, screen size, resolution and PPI, battery capacity.'],
  objectives: [
    ['Планшеттің негізгі компоненттерін және олардың міндетін атау', 'Называть основные компоненты планшета и их назначение', 'Name the main components of a tablet and what they do'],
    ['Резистивті және сыйымдылықты сенсорлық экранды салыстыру', 'Сравнивать резистивный и ёмкостный сенсорные экраны', 'Compare resistive and capacitive touchscreens'],
    ['Планшеттерді экран (PPI) және аккумулятор сипаттамалары бойынша салыстыру', 'Сравнивать планшеты по экрану (PPI) и аккумулятору', 'Compare tablets by screen (PPI) and battery'],
  ],
  terms: [
    ['component', 'Компонент — құрылғының құрамдас бөлігі', 'Компонент — составная часть устройства', 'A part of a device'],
    ['fingertip', 'Саусақ ұшы — сенсорлық экранды басатын бөлік', 'Кончик пальца — то, чем касаются экрана', 'The end of the finger that touches the screen'],
    ['resistive', 'Резистивті — басу күшіне сезімтал экран', 'Резистивный — экран, чувствительный к нажатию', 'A screen that senses pressure'],
    ['capacitive', 'Сыйымдылықты — адам денесінің электр қасиетін сезетін экран', 'Ёмкостный — экран, чувствующий электрические свойства тела', 'A screen that senses the body’s electrical properties'],
    ['PPI', 'Бір дюймдегі пиксель саны — экранның анықтығы', 'Пикселей на дюйм — чёткость экрана', 'Pixels per inch: how sharp a screen is'],
  ],
  plan: plan11('3.3', ['Компьютердің негізгі бөліктерін (процессор, жад, диск, енгізу-шығару құрылғылары) біледі; пиксель және ажыратымдылық ұғымдарын біледі.', 'Знают основные части компьютера (процессор, память, диск, устройства ввода-вывода); знают пиксель и разрешение.', 'They know the main parts of a computer (CPU, memory, storage, input and output devices) and what pixels and resolution are.'], {
    aim: ['Барлық оқушылар: планшеттің негізгі бес бөлігін атайды. Көпшілігі: резистивті және сыйымдылықты экранның жұмыс принципін түсіндіріп, қайсысы қолғаппен жұмыс істейтінін айтады. Кейбірі: PPI мен аккумулятордың жұмыс уақытын есептеп, екі планшетті салыстырады (★).',
      'Все ученики: называют пять основных частей планшета. Большинство: объясняют принцип резистивного и ёмкостного экрана и говорят, какой работает в перчатке. Некоторые: рассчитывают PPI и время работы аккумулятора и сравнивают два планшета (★).',
      'All students name the five main parts of a tablet. Most explain how resistive and capacitive screens work and say which works with gloves. Some calculate PPI and battery life and compare two tablets (★).'],
    codes: ['11.1.2.1', '11.1.2.1', '11.1.2.1'],
    diff: ['L1: қолғаппен жұмыс істейтін экран. L2: PPI есептеу. L3 (★): аккумулятордың жұмыс уақыты. Симуляцияда сегіз жағдайды қадаммен көруге болады. Топпен: бір топ аналық тақтаның ішкі, екінші топ сыртқы бетін түсіндіреді (оқулықтағы Activity).',
      'L1: экран, работающий в перчатке. L2: расчёт PPI. L3 (★): время работы аккумулятора. В симуляции восемь случаев проходят по шагам. В группах: одна группа объясняет внутреннюю, другая внешнюю сторону платы (Activity учебника).',
      'L1: the screen that works with gloves. L2: computing PPI. L3 (★): battery life. Eight cases can be stepped through in the simulation. In groups: one explains the inner side of the board, the other the outer side (the textbook Activity).'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «Сенсорлық экрандардың басты айырмасы неде?» (Literacy сұрағы).',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: «В чём главное различие сенсорных экранов?» (вопрос Literacy).',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: “What is the main difference between touchscreen types?” (Literacy question).'],
    d: [['Жоспарды оқып, ажыратымдылық туралы сұраққа жауап береді', 'Читает план и отвечает на вопрос о разрешении', 'Reads the plan and answers a question on resolution'],
      ['Үш бетті оқиды; симуляцияда әр затпен экранды басып көреді', 'Читает три страницы; в симуляции касается экрана разными предметами', 'Reads three pages; touches the screen with different objects in the simulation'],
      ['Мұғаліммен бірге нақты планшеттің PPI-ін есептеп, өндірушінің санымен салыстырады', 'С учителем считает PPI реального планшета и сверяет с числом производителя', 'With the teacher computes a real tablet’s PPI and compares it with the maker’s number'],
      ['L1–L3 тапсырмаларын шешеді (★ — қалауы бойынша)', 'Решает L1–L3 (★ — по желанию)', 'Solves L1–L3 (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, жауаптарды пульттен қарайды', 'Показывает план, смотрит ответы на пульте', 'Shows the plan and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда қолғап пен саусақты салыстырады', 'Объясняет страницы; в симуляции сравнивает перчатку и палец', 'Explains the pages; compares a glove and a finger in the simulation'],
      ['Формуланы тақтада қадаммен қолданады', 'Применяет формулу на доске по шагам', 'Applies the formula on the board step by step'],
      ['Пульттен бақылайды; қиналған оқушыға формуланы көрсетеді', 'Следит на пульте; затрудняющемуся показывает формулу', 'Watches the remote; shows a stuck student the formula'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.3 Планшеттің негізгі компоненттері', '3.3 Основные компоненты планшета', '3.3 Main components of tablets'], 'i11-tab-layers'),
    today([
      ['Планшет неден тұрады: қабаттар және аналық плата.', 'Из чего состоит планшет: слои и материнская плата.', 'What a tablet is made of: layers and the motherboard.'],
      ['Резистивті және сыйымдылықты экран.', 'Резистивный и ёмкостный экран.', 'Resistive and capacitive screens.'],
      ['Экран (өлшем, ажыратымдылық, PPI), аккумулятор, корпус.', 'Экран (размер, разрешение, PPI), аккумулятор, корпус.', 'Screen (size, resolution, PPI), battery, case.'],
      ['Симуляция: қандай зат экранды «басады»?', 'Симуляция: что экран «чувствует»?', 'Simulation: what does a screen feel?'],
    ], ['5 минут. Сұраңыз: «Қыста қолғаппен телефонды неге басқару қиын?» Жауаптарды тақтаға жазып, сабақтың ортасында симуляциямен тексеріңіз.', '5 минут. Спросите: «Почему зимой в перчатках трудно пользоваться телефоном?» Запишите ответы и проверьте их симуляцией в середине урока.', '5 minutes. Ask: “Why is a phone hard to use with gloves in winter?” Write the answers down and check them with the simulation mid-lesson.']),
    tag(quiz(['Қайталау: ажыратымдылық', 'Повторение: разрешение', 'Review: resolution'], ['Экранның ажыратымдылығы 1920 × 1080. Бұл нені білдіреді?', 'Разрешение экрана 1920 × 1080. Что это значит?', 'A screen’s resolution is 1920 × 1080. What does it mean?'],
      [['Экранның ені 1920 мм', 'Ширина экрана 1920 мм', 'The screen is 1920 mm wide'], ['1920 түс және 1080 жарықтық', '1920 цветов и 1080 яркостей', '1920 colours and 1080 brightness levels'], ['Көлденеңінен 1920, тігінен 1080 пиксель', '1920 пикселей по горизонтали и 1080 по вертикали', '1920 pixels across and 1080 down'], ['Экран 1920 сағат жұмыс істейді', 'Экран работает 1920 часов', 'The screen lasts 1920 hours']], 2,
      ['Ажыратымдылық — пиксель саны: ені × биіктігі. Барлығы 1920 × 1080 ≈ 2,07 млн пиксель.', 'Разрешение — число пикселей: ширина × высота. Всего 1920 × 1080 ≈ 2,07 млн пикселей.', 'Resolution is the number of pixels, width × height: 1920 × 1080 ≈ 2.07 million.']), 'warmup'),

    page(['Планшет неден тұрады', 'Из чего состоит планшет', 'What a tablet is made of'], [
      ['Планшет — сенсорлық экраны бар тасымалы компьютер', 'Планшет — переносной компьютер с сенсорным экраном', 'A tablet is a portable computer with a touchscreen'],
      ['Қабаттар: әйнек, дисплей, плата, аккумулятор, корпус', 'Слои: стекло, дисплей, плата, аккумулятор, корпус', 'Layers: glass, display, board, battery, case'],
      ['Аналық плата — бәрін біріктіретін «қаңқа»', 'Материнская плата — «скелет», соединяющий всё', 'The motherboard is the “skeleton” that joins everything'],
      ['Ішкі бетте — ажыратқыштар, сыртқы бетте — микросхемалар', 'Внутри — разъёмы, снаружи — микросхемы', 'Inner side: connectors; outer side: chips'],
    ], {
      read: [`# Неге?

Планшет сатып аларда сатушы «процессор», «жад», «экран», «аккумулятор» дейді. Бұл сөздердің артында не тұрғанын білсең, құрылғыларды өзің салыстырып, артық ақша төлемейсің.

# Қалай?

**Планшет** — сенсорлық экраны бар сымсыз, тасымалы дербес компьютер. Ол бірнеше **қабаттан** тұрады (1-сурет):

- **алдыңғы әйнек және сенсорлық қабат** — саусақтың қай жерге тигенін сезеді;
- **дисплей** (LCD немесе OLED) — суретті көрсетеді;
- **аналық плата** (материнская плата, motherboard) — процессор, жедел жад және флеш-жад орналасқан тақта;
- **аккумулятор**;
- **корпус** — артқы және алдыңғы панель.

Аналық плата — барлық бөлікті біріктіретін «қаңқа». Оның екі беті бар (2-сурет). **Ішкі бетінде** электр тізбектері мен ажыратқыштар: зарядтау, micro-USB, mini-HDMI, жад картасы, құлаққап ұясы, микрофон, динамик, қуат батырмасы, Wi‑Fi антеннасының кабелі. **Сыртқы бетінде** микросхемалар: процессор (CPU), жедел жад (RAM), тұрақты жад (ROM, флеш), қуатты басқару микросхемасы, Wi‑Fi мен Bluetooth модулі, сенсорлық экранның контроллері, камера мен дисплейдің ажыратқыштары.

# Мысал

Тарихтан: планшет идеясын 1970 жылдардың басында Алан Кей (Xerox) «Dynabook» деп сипаттаған. Apple Newton MessagePad (1993) — қолмен жазуды танитын алғашқы танымал қалта компьютерлерінің бірі, ал планшеттер 2010 жылы iPad шыққаннан кейін кең тарады.

# Жиі қате

«Жад» деген бір ғана нәрсе деп ойлау. RAM — жедел жад (бағдарламалар жұмыс істеп тұрғанда), ал флеш (ROM, storage) — файлдар мен ОЖ сақталатын тұрақты жад.`,
        `# Зачем?

При покупке планшета продавец говорит «процессор», «память», «экран», «аккумулятор». Если знать, что за этими словами стоит, можно самому сравнивать устройства и не переплачивать.

# Как?

**Планшет** — беспроводной переносной персональный компьютер с сенсорным экраном. Он состоит из нескольких **слоёв** (рисунок 1):

- **переднее стекло и сенсорный слой** — чувствуют, куда коснулся палец;
- **дисплей** (LCD или OLED) — показывает изображение;
- **материнская плата** (motherboard) — плата с процессором, оперативной и флеш-памятью;
- **аккумулятор**;
- **корпус** — задняя и передняя панели.

Материнская плата — «скелет», который соединяет все части. У неё две стороны (рисунок 2). На **внутренней** — электрические цепи и разъёмы: зарядка, micro-USB, mini-HDMI, карта памяти, гнездо наушников, микрофон, динамик, кнопка питания, кабель антенны Wi‑Fi. На **внешней** — микросхемы: процессор (CPU), оперативная память (RAM), постоянная память (ROM, флеш), микросхема управления питанием, модуль Wi‑Fi и Bluetooth, контроллер сенсорного экрана, разъёмы камеры и дисплея.

# Пример

Из истории: идею планшета в начале 1970-х описал Алан Кей (Xerox) под названием «Dynabook». Apple Newton MessagePad (1993) — один из первых известных карманных компьютеров с распознаванием рукописного ввода, а массовыми планшеты стали после выхода iPad в 2010 году.

# Частая ошибка

Думать, что «память» — это что-то одно. RAM — оперативная память (пока работают программы), а флеш (ROM, storage) — постоянная память, где хранятся файлы и ОС.`,
        `# Why?

When you buy a tablet, the seller talks about “processor”, “memory”, “screen” and “battery”. Knowing what stands behind these words lets you compare devices yourself and not overpay.

# How?

A **tablet** is a wireless, portable personal computer with a touchscreen. It is a stack of **layers** (figure 1):

- **front glass and the touch layer** — sense where the finger touched;
- the **display** (LCD or OLED) — shows the picture;
- the **motherboard** — the board with the CPU, RAM and flash memory;
- the **battery**;
- the **case** — the rear and front panels.

The motherboard is the “skeleton” that joins every part. It has two sides (figure 2). The **inner side** carries circuits and connectors: charging, micro-USB, mini-HDMI, the memory card slot, the headphone jack, microphone, speaker, power button and the Wi‑Fi antenna cable. The **outer side** carries chips: the CPU, RAM, ROM (flash), the power management chip, the Wi‑Fi and Bluetooth module, the touchscreen controller, and the camera and display connectors.

# Example

History: Alan Kay (Xerox) described the idea of a tablet, the “Dynabook”, in the early 1970s. The Apple Newton MessagePad (1993) was one of the first well-known pocket computers that read handwriting; tablets went mass-market after the iPad in 2010.

# Common mistake

Thinking “memory” is one thing. RAM is working memory (while programs run); flash (ROM, storage) is permanent memory where files and the OS live.`],
      figs: [{ art: 'i11-tab-layers', cap: ['Планшеттің бес қабаты', 'Пять слоёв планшета', 'The five layers of a tablet'] },
        { art: 'i11-tab-board', cap: ['Аналық платаның ішкі және сыртқы беті', 'Внутренняя и внешняя сторона платы', 'The inner and outer side of the motherboard'] }],
      notes: ['12 минут: үш бет және симуляция. Сұраңыз: «RAM мен флеш жадтың айырмасы неде?» (Жауабы: RAM қуат өшкенде тазарады, флеш сақтайды.) Топпен (оқулықтағы Activity): 1-топ ішкі беттің, 2-топ сыртқы беттің компоненттерін түсіндіреді — 2 минут.',
        '12 минут: три страницы и симуляция. Спросите: «Чем RAM отличается от флеш-памяти?» (Ответ: RAM очищается при выключении, флеш хранит.) В группах (Activity учебника): группа 1 объясняет компоненты внутренней стороны, группа 2 — внешней, 2 минуты.',
        '12 minutes: three pages and the simulation. Ask: “How is RAM different from flash?” (Answer: RAM is wiped when power goes off; flash keeps data.) In groups (textbook Activity): group 1 explains the inner side, group 2 the outer side — 2 minutes.'],
    }),
    page(['Сенсорлық экранның екі түрі', 'Два типа сенсорных экранов', 'Two kinds of touchscreen'], [
      ['Резистивті — басу күшіне сезімтал', 'Резистивный — чувствует нажатие', 'Resistive: senses pressure'],
      ['Сыйымдылықты — дененің электр өрісін сезеді', 'Ёмкостный — чувствует электрическое поле тела', 'Capacitive: senses the body’s electric field'],
      ['Резистивті қолғаппен де, кез келген стилуспен де жұмыс істейді', 'Резистивный работает в перчатках и с любым стилусом', 'Resistive works with gloves and any stylus'],
      ['Сыйымдылықты — жеңіл тию, мультитач', 'Ёмкостный — лёгкое касание, мультитач', 'Capacitive: a light touch, multi-touch'],
    ], {
      read: [`# Неге?

**Сенсорлық экран** (сенсорный экран, touchscreen) — саусақ ұшының (fingertip) тиюіне жауап беретін енгізу құрылғысы. Ол тінтуір мен пернетақтаның орнын басады. Бірақ барлық экран бірдей жұмыс істемейді: біреуі қолғапты сезеді, біреуі сезбейді (1-сурет).

# Қалай?

**Резистивті экран** (resistive) **басу күшіне** сезімтал. Онда арасында кішкентай аралық нүктелері бар екі өткізгіш қабат бар. Басқанда үстіңгі иілгіш қабықша иіліп, төменгі қабатқа тиеді, тізбек тұйықталады. Контроллер кернеуді өлшеп, нүктенің орнын табады. Сондықтан ол **кез келген** затпен — қолғаппен, пластик стилуспен, тырнақпен — жұмыс істейді, бірақ басу керек.

**Сыйымдылықты экран** (capacitive) **адам денесінің электр қасиетін** пайдаланады. Әйнектің астында мөлдір электродтар торы бар, ол электростатикалық өріс жасайды. Саусақ ток өткізеді, сондықтан тигенде өрісті өзгертеді, ал контроллер өріс қай жерде өзгергенін табады. Басудың керегі жоқ, бірнеше саусақты бірден сезеді (мультитач), сурет анығырақ. Бірақ қарапайым қолғап пен пластик стилус ток өткізбейді — экран оларды сезбейді.

# Мысал

Банкомат пен ескі навигаторларда көбіне резистивті экран тұрады: оны қолғаппен басуға болады. Смартфон мен планшеттің бәрінде дерлік — сыйымдылықты экран. Қыста оларға ұшында ток өткізетін жіп тігілген «сенсорлық қолғап» киеді.

# Жиі қате

Сыйымдылықты экранды қаттырақ бассаң, қолғаппен де жұмыс істейді деп ойлау. Жоқ: оған күш емес, **ток өткізгіштік** керек.`,
        `# Зачем?

**Сенсорный экран** (touchscreen) — устройство ввода, которое реагирует на касание кончика пальца (fingertip). Он заменяет мышь и клавиатуру. Но экраны работают по-разному: один чувствует перчатку, другой нет (рисунок 1).

# Как?

**Резистивный экран** (resistive) чувствителен к **нажатию**. В нём два проводящих слоя с крошечными разделительными точками между ними. При нажатии верхняя гибкая плёнка прогибается и касается нижнего слоя, цепь замыкается. Контроллер измеряет напряжение и находит точку. Поэтому он работает с **любым** предметом — перчаткой, пластиковым стилусом, ногтем, — но нажимать нужно.

**Ёмкостный экран** (capacitive) использует **электрические свойства тела**. Под стеклом сетка прозрачных электродов создаёт электростатическое поле. Палец проводит ток, поэтому при касании меняет поле, а контроллер находит, где оно изменилось. Давить не нужно, экран чувствует несколько пальцев сразу (мультитач), изображение чётче. Но обычная перчатка и пластиковый стилус ток не проводят — экран их не чувствует.

# Пример

В банкоматах и старых навигаторах часто резистивные экраны: их можно нажимать в перчатках. В смартфонах и планшетах почти всегда ёмкостные. Зимой для них носят «сенсорные перчатки» с проводящей нитью на кончиках пальцев.

# Частая ошибка

Думать, что ёмкостный экран сработает в перчатке, если нажать сильнее. Нет: ему нужна не сила, а **проводимость**.`,
        `# Why?

A **touchscreen** is an input device that responds to a fingertip. It replaces the mouse and keyboard. But screens work differently: one feels a glove, another does not (figure 1).

# How?

A **resistive** screen is sensitive to **pressure**. It has two conducting layers with tiny spacer dots between them. A press bends the flexible top film onto the bottom layer and the circuit closes. The controller measures the voltage and finds the point. So it works with **any** object — a glove, a plastic stylus, a fingernail — but you must press.

A **capacitive** screen uses the **electrical properties of the human body**. Under the glass a grid of transparent electrodes makes an electrostatic field. A finger conducts electricity, so a touch changes the field, and the controller finds where. No pressure is needed, several fingers are sensed at once (multi-touch), and the picture is sharper. But an ordinary glove or a plastic stylus does not conduct — the screen does not feel them.

# Example

Cash machines and old sat-navs often have resistive screens you can press with gloves. Smartphones and tablets almost always have capacitive ones; in winter people wear “touch gloves” with conductive thread in the fingertips.

# Common mistake

Thinking a capacitive screen works with a glove if you press harder. It needs **conductivity**, not force.`],
      figs: [{ art: 'i11-touch-types', cap: ['Резистивті экран басуды, сыйымдылықты экран электр өрісін сезеді', 'Резистивный чувствует нажатие, ёмкостный — электрическое поле', 'Resistive feels pressure, capacitive feels the electric field'] }],
    }),
    page(['Экран, аккумулятор, корпус', 'Экран, аккумулятор, корпус', 'Screen, battery, case'], [
      ['Экранның өлшемі — диагональ, дюйммен', 'Размер экрана — диагональ в дюймах', 'Screen size is the diagonal in inches'],
      ['PPI = √(ені² + биіктігі²) ÷ диагональ', 'PPI = √(ширина² + высота²) ÷ диагональ', 'PPI = √(width² + height²) ÷ diagonal'],
      ['Аккумулятор: сыйымдылық (mAh) және кернеу', 'Аккумулятор: ёмкость (mAh) и напряжение', 'Battery: capacity (mAh) and voltage'],
      ['Жұмыс уақыты ≈ сыйымдылық ÷ ток', 'Время работы ≈ ёмкость ÷ ток', 'Running time ≈ capacity ÷ current'],
    ], {
      read: [`# Неге?

Экраны 10 дюйм екі планшет бір-біріне ұқсамауы мүмкін: біреуінде әріптер анық, біреуінде «бұлыңғыр». Біреуі күні бойы, біреуі жарты күн жұмыс істейді. Мұны сандар арқылы салыстыруға болады.

# Қалай?

**Экран** (screen) ақпаратты адам оқитын түрде көрсетеді. Оның екі маңызды сипаттамасы — **өлшемі** (size) мен **ажыратымдылығы** (resolution). Өлшемі — диагональдың ұзындығы, дюймен (1 дюйм = 2,54 см). Ажыратымдылығы — көлденең және тік пиксель саны.

Анықтықты **PPI** (pixels per inch — бір дюймдегі пиксель) көрсетеді (1-сурет):

PPI = √(ені² + биіктігі²) ÷ диагональ

PPI неғұрлым көп болса, сурет соғұрлым анық.

**Аккумулятор** (rechargeable battery) құрылғыны тасымалы етеді. Олар **химиялық құрамымен** (көбіне литий-ионды не литий-полимерлі), **кернеуімен** (V), **сыйымдылығымен** (mAh — миллиампер-сағат) және **өлшемімен** ерекшеленеді. Жұмыс уақытын шамамен былай бағалайды: уақыт (сағ) ≈ сыйымдылық (mAh) ÷ орташа ток (mA).

**Корпус** (case) әдетте екі бөліктен тұрады: **артқы панель** және **алдыңғы панель**.

# Мысал

Экраны 10,1″, ажыратымдылығы 2560 × 1600 планшет: √(2560² + 1600²) ≈ 3019 пиксель диагональ бойымен; 3019 ÷ 10,1 ≈ 299 PPI. Аккумуляторы 8000 mAh, бейне көргенде орташа ток 640 mA болса: 8000 ÷ 640 = 12,5 сағат.

# Жиі қате

PPI-ды тек ені ÷ дюйм деп есептеу. Диагональ дюйммен өлшенеді, сондықтан пиксельдерді де **диагональ бойымен** (Пифагор теоремасымен) санау керек.`,
        `# Зачем?

Два планшета с экраном 10 дюймов могут сильно отличаться: на одном буквы чёткие, на другом «размытые». Один работает весь день, другой полдня. Это можно сравнить числами.

# Как?

**Экран** (screen) показывает информацию в понятном человеку виде. Две важные характеристики — **размер** (size) и **разрешение** (resolution). Размер — длина диагонали в дюймах (1 дюйм = 2,54 см). Разрешение — число пикселей по горизонтали и вертикали.

Чёткость показывает **PPI** (pixels per inch — пикселей на дюйм) (рисунок 1):

PPI = √(ширина² + высота²) ÷ диагональ

Чем больше PPI, тем чётче изображение.

**Аккумулятор** (rechargeable battery) делает устройство переносным. Аккумуляторы различаются **химическим составом** (чаще литий-ионные или литий-полимерные), **напряжением** (V), **ёмкостью** (mAh — миллиампер-часы) и **размером**. Время работы примерно оценивают так: время (ч) ≈ ёмкость (mAh) ÷ средний ток (mA).

**Корпус** (case) обычно состоит из двух частей: **задней панели** и **передней панели**.

# Пример

Планшет с экраном 10,1″ и разрешением 2560 × 1600: √(2560² + 1600²) ≈ 3019 пикселей по диагонали; 3019 ÷ 10,1 ≈ 299 PPI. Аккумулятор 8000 mAh, при просмотре видео средний ток 640 mA: 8000 ÷ 640 = 12,5 часа.

# Частая ошибка

Считать PPI как ширина ÷ дюймы. Диагональ меряют в дюймах, поэтому и пиксели надо считать **по диагонали** (по теореме Пифагора).`,
        `# Why?

Two 10-inch tablets can differ a lot: one shows sharp letters, the other blurry ones; one lasts all day, the other half a day. Numbers let you compare them.

# How?

A **screen** shows information in a form people can read. Its two key characteristics are **size** and **resolution**. Size is the length of the diagonal in inches (1 inch = 2.54 cm). Resolution is the number of pixels across and down.

Sharpness is measured in **PPI** (pixels per inch) (figure 1):

PPI = √(width² + height²) ÷ diagonal

The more PPI, the sharper the picture.

A **rechargeable battery** makes a device portable. Batteries differ in **chemical makeup** (mostly lithium-ion or lithium-polymer), **voltage** (V), **capacity** (mAh, milliamp-hours) and **size**. A rough running time: time (h) ≈ capacity (mAh) ÷ average current (mA).

The **case** usually has two parts: the **rear panel** and the **front panel**.

# Example

A 10.1″ tablet at 2560 × 1600: √(2560² + 1600²) ≈ 3019 pixels along the diagonal; 3019 ÷ 10.1 ≈ 299 PPI. With an 8000 mAh battery and an average 640 mA while playing video: 8000 ÷ 640 = 12.5 hours.

# Common mistake

Computing PPI as width ÷ inches. The diagonal is in inches, so count the pixels **along the diagonal** too (Pythagoras).`],
      figs: [{ art: 'i11-ppi', cap: ['PPI диагональ бойымен есептеледі', 'PPI считают по диагонали', 'PPI is counted along the diagonal'] }],
    }),
    lab(['Симуляция: экран нені сезеді?', 'Симуляция: что чувствует экран?', 'Simulation: what does the screen feel?'], [
      ['«Қадам» бас: сегіз жағдай — қайсысында экран түртуді тіркейді?', 'Нажимай «Шаг»: восемь случаев — когда касание засчитано?', 'Press “Step”: eight cases — when is the touch registered?'],
      ['Басу күшін өзгерт: резистивтіге әсер ете ме? Сыйымдылықтыға ше?', 'Меняй силу нажатия: влияет на резистивный? А на ёмкостный?', 'Change the press: does it matter for resistive? For capacitive?'],
      ['Қолғапты екі экранда салыстыр.', 'Сравни перчатку на двух экранах.', 'Compare the glove on both screens.'],
    ], { kind: 'touch' }, ['Сабақ басындағы «қолғап» сұрағына оралыңыз. Сұраңыз: «Сыйымдылықты экранда қолғаппен қатты бассақ ше?» (Жауабы: бәрібір сезбейді — ток өткізбейді.) Жұппен: біреуі жағдайды айтады, екіншісі нәтижесін болжайды, сосын симуляцияда тексереді.',
      'Вернитесь к вопросу о перчатке из начала урока. Спросите: «А если на ёмкостном экране сильно нажать в перчатке?» (Ответ: всё равно не почувствует — нет проводимости.) В парах: один называет случай, другой предсказывает результат, затем проверяют в симуляции.',
      'Return to the glove question from the start. Ask: “What if you press hard with a glove on a capacitive screen?” (Answer: still nothing — no conductivity.) In pairs: one names a case, the other predicts, then check in the simulation.']),

    tag(walk(['Мысал: нақты планшеттің PPI-і', 'Пример: PPI реального планшета', 'Example: a real tablet’s PPI'],
      ['Планшеттің экраны 10,9″, ажыратымдылығы 2360 × 1640 (iPad 10-буын). PPI-ін тап және өндірушінің санымен (264 ppi) салыстыр.', 'Экран планшета 10,9″, разрешение 2360 × 1640 (iPad 10-го поколения). Найди PPI и сравни с числом производителя (264 ppi).', 'A tablet has a 10.9″ screen at 2360 × 1640 (10th-generation iPad). Find its PPI and compare with the maker’s figure (264 ppi).'],
      [['Ені²: 2360² = 5 569 600.', 'Ширина²: 2360² = 5 569 600.', 'Width²: 2360² = 5,569,600.'],
        ['Биіктігі²: 1640² = 2 689 600.', 'Высота²: 1640² = 2 689 600.', 'Height²: 1640² = 2,689,600.'],
        ['Диагональ бойымен: √(5 569 600 + 2 689 600) = √8 259 200 ≈ 2874 пиксель.', 'По диагонали: √(5 569 600 + 2 689 600) = √8 259 200 ≈ 2874 пикселя.', 'Along the diagonal: √(5,569,600 + 2,689,600) = √8,259,200 ≈ 2874 pixels.'],
        ['PPI = 2874 ÷ 10,9 ≈ 263,7 ≈ 264.', 'PPI = 2874 ÷ 10,9 ≈ 263,7 ≈ 264.', 'PPI = 2874 ÷ 10.9 ≈ 263.7 ≈ 264.']],
      ['≈ 264 PPI — өндірушінің санымен сәйкес келді. Формула дұрыс.', '≈ 264 PPI — совпадает с числом производителя. Формула верна.', '≈ 264 PPI — it matches the maker’s figure. The formula works.'],
      { art: 'i11-ppi' }), 'example',
      ['6 минут. Калькуляторды қолдануға рұқсат етіңіз. Алдымен болжам сұраңыз: «Мұнда PPI 300-ден көп пе, аз ба?» Қадамдарды тақтада шығарып, «Шешімі» батырмасымен ашыңыз. Сұраңыз: «Неге ені ÷ 10,9 дұрыс емес?» (Жауабы: дюйм диагональ бойымен өлшенеді.)',
        '6 минут. Разрешите калькулятор. Сначала прогноз: «PPI здесь больше 300 или меньше?» Решите шаги на доске, ответ откройте кнопкой «Решение». Спросите: «Почему ширина ÷ 10,9 неверно?» (Ответ: дюймы мерят по диагонали.)',
        '6 minutes. Calculators allowed. First a guess: “Is the PPI above or below 300?” Solve on the board and reveal with “Solution”. Ask: “Why is width ÷ 10.9 wrong?” (Answer: the inches are measured along the diagonal.)']),

    tag(levels(['Практика: планшет', 'Практика: планшет', 'Practice: tablets'], ['Үш деңгей. L1 — бір әріп, L2 — бүтін сан (дөңгелектеп), L3 — сан. Калькулятор қолдануға болады.', 'Три уровня. L1 — одна буква, L2 — целое число (округли), L3 — число. Калькулятор можно.', 'Three levels. L1 one letter, L2 a whole number (rounded), L3 a number. A calculator is allowed.'], [
      { title: ['Қолғап', 'Перчатка', 'Gloves'], prompt: ['A — резистивті экран, B — сыйымдылықты экран. Қайсысы кәдімгі қолғаппен жұмыс істейді? Әріпін жаз.', 'A — резистивный экран, B — ёмкостный. Какой работает в обычной перчатке? Напиши букву.', 'A is a resistive screen, B a capacitive one. Which works with an ordinary glove? Write the letter.'],
        accept: ['a'], why: same('A: resistive — pressure is enough.') },
      { title: ['PPI', 'PPI', 'PPI'], prompt: ['Планшеттің экраны 10,1″, ажыратымдылығы 1920 × 1200. PPI-ді тап, бүтін санға дейін дөңгелекте.', 'Экран планшета 10,1″, разрешение 1920 × 1200. Найди PPI, округли до целого.', 'A tablet has a 10.1″ screen at 1920 × 1200. Find the PPI, rounded to a whole number.'],
        accept: ['224'], why: same('√(1920² + 1200²) ≈ 2264.2; 2264.2 ÷ 10.1 ≈ 224.2 → 224') },
      { title: ['★ Аккумулятор', '★ Аккумулятор', '★ Battery'], prompt: ['Аккумулятор 8000 mAh. Бейне көргенде планшет орташа 640 mA ток алады. Бейнені шамамен неше сағат көруге болады?', 'Аккумулятор 8000 mAh. При просмотре видео планшет берёт в среднем 640 mA. Сколько часов примерно можно смотреть видео?', 'The battery is 8000 mAh. Playing video, the tablet draws 640 mA on average. About how many hours of video is that?'],
        accept: ['12.5', '12,5'], why: same('8000 ÷ 640 = 12.5') },
    ]), 'practice', ['15 минут. Әр оқушы өз қарқынымен. L2-де қиналса, мысал слайдына қайтуды ұсыныңыз. Ортасында 1 минут көзге сергіту. Жұппен: екі планшетті (өз телефондарыңның сипаттамасы) PPI бойынша салыстырыңдар.',
      '15 минут. Каждый в своём темпе. На L2 предложите вернуться к слайду с примером. В середине минута гимнастики для глаз. В парах: сравните два устройства (характеристики своих телефонов) по PPI.',
      '15 minutes. Each student at their own pace. On L2 suggest going back to the example slide. A one-minute eye break halfway. In pairs: compare two devices (your own phones’ specs) by PPI.']),

    tag(vquiz(['Тест 1: экран түрлері', 'Тест 1: типы экранов', 'Test 1: screen types'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Резистивті экран нені сезеді?', 'Что чувствует резистивный экран?', 'What does a resistive screen sense?'], o: [['Басу күшін', 'Силу нажатия', 'Pressure'], ['Дене жылуын', 'Тепло тела', 'Body heat'], ['Жарықты', 'Свет', 'Light'], ['Дыбысты', 'Звук', 'Sound']], a: 0, why: ['Басқанда үстіңгі қабықша иіліп, төменгі қабатқа тиеді.', 'При нажатии верхняя плёнка прогибается и касается нижнего слоя.', 'Pressing bends the top film onto the bottom layer.'] },
      { q: ['Сыйымдылықты экран нені пайдаланады?', 'Что использует ёмкостный экран?', 'What does a capacitive screen use?'], o: [['Басу күшін', 'Силу нажатия', 'Pressure'], ['Дененің электр қасиетін', 'Электрические свойства тела', 'The body’s electrical properties'], ['Дыбыс толқынын', 'Звуковые волны', 'Sound waves'], ['Магнитті', 'Магнит', 'A magnet']], a: 1, why: ['Саусақ ток өткізіп, электростатикалық өрісті өзгертеді.', 'Палец проводит ток и меняет электростатическое поле.', 'A finger conducts and changes the electrostatic field.'] },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Нәтижені пульттен көріп, қате көп кеткен сұрақты талдаңыз.', '7 минут: три вопроса и итог. Разберите вопрос с наибольшим числом ошибок.', '7 minutes: three questions and the wrap-up. Go over the hardest question.']),
    tag(vquiz(['Тест 2: аналық плата', 'Тест 2: материнская плата', 'Test 2: motherboard'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Аналық платаның сыртқы бетінде не орналасқан?', 'Что находится на внешней стороне платы?', 'What sits on the outer side of the board?'], o: [['Процессор мен RAM', 'Процессор и RAM', 'The CPU and RAM'], ['Құлаққап ұясы', 'Гнездо наушников', 'The headphone jack'], ['Қуат батырмасы', 'Кнопка питания', 'The power button'], ['Зарядтау ұясы', 'Разъём зарядки', 'The charging port']], a: 0, why: ['Сыртқы бетте микросхемалар: CPU, RAM, ROM, қуатты басқару, Wi‑Fi модулі.', 'Снаружи микросхемы: CPU, RAM, ROM, управление питанием, модуль Wi‑Fi.', 'The outer side holds chips: CPU, RAM, ROM, power management, the Wi‑Fi module.'] },
      { q: ['Аналық платаның ішкі бетінде не орналасқан?', 'Что находится на внутренней стороне платы?', 'What sits on the inner side of the board?'], o: [['Процессор', 'Процессор', 'The CPU'], ['Ажыратқыштар: зарядтау, micro-USB, жад картасы', 'Разъёмы: зарядка, micro-USB, карта памяти', 'Connectors: charging, micro-USB, memory card'], ['Жедел жад', 'Оперативная память', 'RAM'], ['Сенсорлық контроллер', 'Сенсорный контроллер', 'The touch controller']], a: 1, why: ['Ішкі бетте — тізбектер мен ажыратқыштар.', 'Внутри — цепи и разъёмы.', 'The inner side holds circuits and connectors.'] },
    ]), 'check'),
    tag(vquiz(['Тест 3: PPI', 'Тест 3: PPI', 'Test 3: PPI'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Экраны бірдей 10″ екі планшет. Қайсысының суреті анығырақ?', 'Два планшета с экраном 10″. У какого изображение чётче?', 'Two 10″ tablets. Which shows a sharper picture?'], o: [same('1280 × 800'), same('2560 × 1600'), ['Бірдей', 'Одинаково', 'The same'], ['Аккумуляторы үлкені', 'У кого аккумулятор больше', 'The one with the bigger battery']], a: 1, why: ['Өлшем бірдей болса, пиксель көп экранда PPI жоғары.', 'При одинаковом размере у экрана с большим числом пикселей PPI выше.', 'Same size, more pixels → higher PPI.'] },
      { q: ['Экранның өлшемі қалай өлшенеді?', 'Как измеряют размер экрана?', 'How is screen size measured?'], o: [['Ені, сантиметрмен', 'Ширина в сантиметрах', 'Width in centimetres'], ['Диагоналі, дюйммен', 'Диагональ в дюймах', 'The diagonal in inches'], ['Пиксель санымен', 'Числом пикселей', 'By the number of pixels'], ['Салмағымен', 'Весом', 'By weight']], a: 1, why: ['Өлшем — диагональ, дюйммен (1″ = 2,54 см).', 'Размер — диагональ в дюймах (1″ = 2,54 см).', 'Size is the diagonal in inches (1″ = 2.54 cm).'] },
    ]), 'check'),
    reflect(),
  ],
};
