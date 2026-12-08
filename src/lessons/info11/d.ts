// 3.4 Main components of smartphones: LCD vs OLED displays, the system on a chip, storage and battery, the camera (sensor, lens, ISP), five sensors.
// Textbook note: "Northbridge/Southbridge" are old PC chipset names; their jobs now live inside the SoC (said on the page).
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H4: LabLesson = {
  id: 'info11-hw-4',
  title: ['3.4 Смартфонның негізгі компоненттері', '3.4 Основные компоненты смартфона', '3.4 Main components of smartphones'],
  summary: ['Смартфон — компьютері бар ұялы телефон. LCD және OLED дисплей, бір чиптегі жүйе (SoC), ішкі жад пен аккумулятор, камера (сенсор, линза, процессор), бес негізгі сенсор.',
    'Смартфон — сотовый телефон со встроенным компьютером. Дисплеи LCD и OLED, система на кристалле (SoC), внутренняя память и аккумулятор, камера (сенсор, линза, процессор), пять основных датчиков.',
    'A smartphone is a mobile phone with a built-in computer. LCD and OLED displays, the system on a chip (SoC), storage and battery, the camera (sensor, lens, processor), five main sensors.'],
  objectives: [
    ['Смартфонның негізгі компоненттерін және SoC құрамын атау', 'Называть основные компоненты смартфона и состав SoC', 'Name the main components of a smartphone and what is in the SoC'],
    ['LCD және OLED дисплейлерді салыстыру', 'Сравнивать дисплеи LCD и OLED', 'Compare LCD and OLED displays'],
    ['Бес негізгі сенсордың міндетін түсіндіру, смартфондарды сипаттамалары бойынша салыстыру', 'Объяснять назначение пяти основных датчиков, сравнивать смартфоны по характеристикам', 'Explain what the five main sensors do and compare smartphones by their specs'],
  ],
  terms: [
    ['SoC (system on a chip)', 'Бір чиптегі жүйе — CPU, GPU, модем т.б. бір микросхемада', 'Система на кристалле — CPU, GPU, модем и др. в одной микросхеме', 'CPU, GPU, modem and more on one chip'],
    ['lens', 'Линза (объектив) — жарықты сенсорға жинайды', 'Линза (объектив) — собирает свет на сенсор', 'Focuses the light onto the sensor'],
    ['proximity sensor', 'Жақындық сенсоры — жақын затты сезеді', 'Датчик приближения — чувствует близкий предмет', 'Senses something close to the phone'],
    ['ambient light sensor', 'Жарық сенсоры — айналадағы жарықты өлшейді', 'Датчик внешней освещённости — меряет свет вокруг', 'Measures the light around the phone'],
    ['accelerometer', 'Акселерометр — үдеуді және ауырлық күшінің бағытын өлшейді', 'Акселерометр — меряет ускорение и направление силы тяжести', 'Measures acceleration and where gravity points'],
  ],
  plan: plan11('3.4', ['Планшеттің компоненттерін, RAM мен флеш жадты, PPI-ді біледі (3.3).', 'Знают компоненты планшета, RAM и флеш-память, PPI (3.3).', 'They know a tablet’s components, RAM and flash, and PPI (3.3).'], {
    aim: ['Барлық оқушылар: смартфонның негізгі компоненттерін және бес сенсорды атайды. Көпшілігі: LCD мен OLED-ты салыстырып, SoC құрамын түсіндіреді. Кейбірі: камера мен жадты есептеп, екі смартфонды салыстырады (★).',
      'Все ученики: называют основные компоненты смартфона и пять датчиков. Большинство: сравнивают LCD и OLED и объясняют состав SoC. Некоторые: делают расчёты по камере и памяти и сравнивают два смартфона (★).',
      'All students name a smartphone’s main components and the five sensors. Most compare LCD and OLED and explain what is in the SoC. Some do the camera and storage arithmetic and compare two phones (★).'],
    codes: ['11.1.2.1', '11.1.2.1', '11.1.2.1'],
    diff: ['L1: мегапиксель. L2: жадқа неше минут бейне сияды. L3 (★): жатқан телефонның акселерометрі. Симуляцияда бес жағдай қадаммен көрсетіледі, жүгірткіні өзі қозғай алады. Топпен: 1-топ SoC компоненттерін, 2-топ бес сенсорды анықтайды (оқулықтағы Activity).',
      'L1: мегапиксели. L2: сколько минут видео поместится. L3 (★): акселерометр лежащего телефона. В симуляции пять ситуаций по шагам, ползунки можно двигать самому. В группах: группа 1 определяет компоненты SoC, группа 2 — пять датчиков (Activity учебника).',
      'L1: megapixels. L2: how many minutes of video fit. L3 (★): the accelerometer of a phone lying flat. The simulation steps through five situations; the sliders can be moved by hand. In groups: group 1 defines the SoC parts, group 2 the five sensors (textbook Activity).'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: оқулықтағы Practice кестесі (бес смартфон, сипаттамалары) — жұппен интернеттен.',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: таблица Practice учебника (пять смартфонов, характеристики) — в парах по интернету.',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: the textbook Practice table (five phones and their specs) in pairs, from the internet.'],
    d: [['Жоспарды оқып, 3.3 бойынша сұраққа жауап береді', 'Читает план и отвечает на вопрос по 3.3', 'Reads the plan and answers a question on 3.3'],
      ['Үш бетті оқиды; симуляцияда сенсорлардың көрсеткіштерін бақылайды', 'Читает три страницы; в симуляции следит за показаниями датчиков', 'Reads three pages; watches the sensor readings in the simulation'],
      ['Мұғаліммен бірге телефон жадына неше фото сиятынын есептейді', 'С учителем считает, сколько фото поместится в память', 'With the teacher works out how many photos fit in storage'],
      ['L1–L3 тапсырмаларын шешеді, жұппен Practice кестесін толтырады', 'Решает L1–L3, в парах заполняет Practice', 'Solves L1–L3; fills the Practice table in pairs'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, жауаптарды пульттен қарайды', 'Показывает план, смотрит ответы', 'Shows the plan and watches the answers'],
      ['Беттерді түсіндіреді; өз телефонында жақындық сенсорын көрсетеді', 'Объясняет страницы; показывает датчик приближения на своём телефоне', 'Explains the pages; shows the proximity sensor on their own phone'],
      ['Есепті тақтада қадаммен шығарады', 'Решает задачу на доске по шагам', 'Solves the problem on the board step by step'],
      ['Пульттен бақылайды, жұптарға көмектеседі', 'Следит на пульте, помогает парам', 'Watches the remote and helps pairs'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.4 Смартфонның негізгі компоненттері', '3.4 Основные компоненты смартфона', '3.4 Main components of smartphones'], 'i11-ph-soc'),
    today([
      ['Дисплей: LCD және OLED.', 'Дисплей: LCD и OLED.', 'The display: LCD and OLED.'],
      ['Бір чиптегі жүйе (SoC), жад, аккумулятор.', 'Система на кристалле (SoC), память, аккумулятор.', 'The system on a chip (SoC), storage, battery.'],
      ['Камера және бес негізгі сенсор.', 'Камера и пять основных датчиков.', 'The camera and the five main sensors.'],
      ['Симуляция: телефон сенсорлары.', 'Симуляция: датчики телефона.', 'Simulation: phone sensors.'],
    ], ['5 минут. Сұраңыз: «Қоңырау кезінде телефонды құлаққа тақасақ, экран неге өшеді?» Жауабын сабақ ішінде табамыз (жақындық сенсоры).', '5 минут. Спросите: «Почему экран гаснет, когда во время звонка подносишь телефон к уху?» Ответ найдём на уроке (датчик приближения).', '5 minutes. Ask: “Why does the screen go dark when you hold the phone to your ear during a call?” We find out today (the proximity sensor).']),
    tag(quiz(['Қайталау: 3.3', 'Повторение: 3.3', 'Review: 3.3'], ['Смартфондардың сенсорлық экраны көбіне қай түрлі?', 'Какой сенсорный экран обычно у смартфонов?', 'What kind of touchscreen do smartphones usually have?'],
      [['Резистивті', 'Резистивный', 'Resistive'], ['Инфрақызыл', 'Инфракрасный', 'Infrared'], ['Сыйымдылықты', 'Ёмкостный', 'Capacitive'], ['Механикалық', 'Механический', 'Mechanical']], 2,
      ['Сыйымдылықты: жеңіл тию, мультитач, анық сурет.', 'Ёмкостный: лёгкое касание, мультитач, чёткое изображение.', 'Capacitive: a light touch, multi-touch, a sharp picture.']), 'warmup'),

    page(['Смартфон және оның дисплейі', 'Смартфон и его дисплей', 'The smartphone and its display'], [
      ['Смартфон — компьютері бар ұялы телефон', 'Смартфон — сотовый телефон со встроенным компьютером', 'A smartphone is a phone with a built-in computer'],
      ['LCD (IPS): артқы жарық бүкіл экранды жарықтандырады', 'LCD (IPS): подсветка освещает весь экран', 'LCD (IPS): a backlight lights the whole screen'],
      ['OLED (AMOLED): әр пиксель өзі жарқырайды', 'OLED (AMOLED): каждый пиксель светится сам', 'OLED (AMOLED): each pixel glows by itself'],
      ['OLED-та қара түс — сөнген пиксель', 'В OLED чёрный — погасший пиксель', 'In OLED black is a pixel switched off'],
    ], {
      read: [`# Неге?

Смартфон — бүгінгі ең көп қолданылатын компьютер. Оның сипаттамасын түсінсең, «қай телефон жақсы?» деген сұраққа жарнамамен емес, фактімен жауап бересің.

# Қалай?

**Смартфон** (smartphone) — ішіне компьютер біріктірілген ұялы телефон. Алғашқы смартфон көбіне **IBM Simon** деп аталады: ол 1992 жылы COMDEX көрмесінде концепт ретінде көрсетіліп, 1994 жылы сатылымға шықты.

**Дисплей** (display) ақпаратты көрсетеді. Бүгінгі смартфондарда оның **екі түрі** бар (1-сурет):

- **LCD** (IPS технологиясы және оның түрлері). Экранның артында **артқы жарық** (backlight) бар, ал сұйық кристалдар жарықты әр пиксельде өткізеді не жабады. Қара түс толық қара емес: артқы жарық сәл көрінеді.
- **LED/OLED** (AMOLED, Super AMOLED және түрлері). Әр пиксель — кішкентай **жарық шығаратын диод**, ол өзі жарқырайды. Қара пиксель мүлде сөнеді, сондықтан контраст жоғары, ал қара фонда аккумулятор үнемделеді.

# Мысал

Түнгі режимде (қара фон) OLED экранды телефон LCD-ге қарағанда аз қуат жұмсайды: қара пиксельдер жанбайды. LCD-де артқы жарық бәрібір жанып тұрады.

# Жиі қате

«LED экран» мен «LED артқы жарығы бар LCD» шатастыру. Көп теледидар «LED» деп сатылады, бірақ бұл — артқы жарығы LED болған LCD. Нағыз пиксельдері өзі жарқырайтын экран — OLED.`,
        `# Зачем?

Смартфон — самый массовый компьютер сегодня. Понимая его характеристики, ты отвечаешь на вопрос «какой телефон лучше?» фактами, а не рекламой.

# Как?

**Смартфон** (smartphone) — сотовый телефон со встроенным компьютером. Первым смартфоном обычно называют **IBM Simon**: его показали как концепт на выставке COMDEX в 1992 году, а в продажу он вышел в 1994-м.

**Дисплей** (display) показывает информацию. В смартфонах сегодня **два типа** дисплеев (рисунок 1):

- **LCD** (технология IPS и её варианты). За экраном **подсветка** (backlight), а жидкие кристаллы в каждом пикселе пропускают или закрывают свет. Чёрный не полностью чёрный: подсветка немного видна.
- **LED/OLED** (AMOLED, Super AMOLED и варианты). Каждый пиксель — крошечный **светодиод**, который светится сам. Чёрный пиксель полностью гаснет, поэтому контраст выше, а на тёмном фоне экономится аккумулятор.

# Пример

В ночном режиме (чёрный фон) телефон с OLED тратит меньше энергии, чем с LCD: чёрные пиксели не горят. У LCD подсветка горит всё равно.

# Частая ошибка

Путать «LED-экран» и «LCD с LED-подсветкой». Многие телевизоры продают как «LED», но это LCD со светодиодной подсветкой. Экран, где пиксели светятся сами, — это OLED.`,
        `# Why?

The smartphone is today’s most common computer. Understand its specs and you answer “which phone is better?” with facts, not adverts.

# How?

A **smartphone** is a mobile phone with an integrated computer. The first smartphone is usually said to be the **IBM Simon**: it was shown as a concept at the COMDEX show in 1992 and went on sale in 1994.

The **display** shows information. Phones today use **two kinds** (figure 1):

- **LCD** (IPS technology and its variants). A **backlight** sits behind the screen and liquid crystals let light through or block it in each pixel. Black is not fully black: some backlight shows.
- **LED/OLED** (AMOLED, Super AMOLED and variants). Every pixel is a tiny **light-emitting diode** that glows by itself. A black pixel is fully off, so contrast is higher and a dark background saves battery.

# Example

In dark mode an OLED phone uses less power than an LCD one: black pixels are off. On an LCD the backlight stays on anyway.

# Common mistake

Mixing up an “LED screen” and an “LCD with LED backlight”. Many TVs are sold as “LED” but are LCDs with LED backlights. A screen whose pixels glow by themselves is OLED.`],
      figs: [{ art: 'i11-ph-display', cap: ['LCD-де артқы жарық, OLED-та әр пиксель өзі жарқырайды', 'В LCD подсветка, в OLED каждый пиксель светится сам', 'LCD has a backlight; in OLED each pixel glows'] }],
      notes: ['12 минут: үш бет және симуляция. Көрсету: телефонның экранына қара сурет ашып, қараңғы бөлмеде көрсетіңіз — LCD-де сәл жарқырайды, OLED-та жоқ. Сұраңыз: «Түнгі режим қай экранда батареяны үнемдейді?» (Жауабы: OLED.)',
        '12 минут: три страницы и симуляция. Показ: откройте на телефоне чёрную картинку в тёмной комнате — LCD слегка светится, OLED нет. Спросите: «На каком экране тёмная тема экономит батарею?» (Ответ: OLED.)',
        '12 minutes: three pages and the simulation. Show: open a black picture on a phone in a dark room — an LCD glows slightly, an OLED does not. Ask: “On which screen does dark mode save battery?” (Answer: OLED.)'],
    }),
    page(['Бір чиптегі жүйе, жад, аккумулятор', 'Система на кристалле, память, аккумулятор', 'System on a chip, storage, battery'], [
      ['SoC: CPU, GPU, NPU, модем, ISP бір чипте', 'SoC: CPU, GPU, NPU, модем, ISP на одном чипе', 'SoC: CPU, GPU, NPU, modem, ISP on one chip'],
      ['RAM көбіне SoC-тың үстіне орнатылады', 'RAM часто ставят прямо на SoC', 'RAM is often stacked on the SoC'],
      ['Ішкі жад — флеш: 64 GB-тан 1 TB-қа дейін', 'Внутренняя память — флеш: от 64 GB до 1 TB', 'Storage is flash: 64 GB to 1 TB'],
      ['Аккумулятор: химия, кернеу, сыйымдылық, өлшем', 'Аккумулятор: химия, напряжение, ёмкость, размер', 'Battery: chemistry, voltage, capacity, size'],
    ], {
      read: [`# Неге?

Компьютерде процессор, видеокарта, желі картасы — бөлек тақталар. Телефонға олар сыймайды әрі тым көп қуат жұмсайды. Сондықтан бәрін **бір микросхемаға** жинайды.

# Қалай?

**Бір чиптегі жүйе** (система на кристалле, System-on-a-Chip, **SoC**) — бірнеше құрылғыны біріктірген бір микросхема (1-сурет):

- **CPU** — орталық процессор, бағдарламаларды орындайды;
- **GPU** — графикалық процессор, сурет пен ойындарды салады;
- **NPU** — жасанды интеллект есептері үшін процессор;
- **модем** — ұялы байланыс (4G, 5G);
- **ISP** — камераның суретін өңдейтін процессор;
- **жад контроллері** — RAM-мен байланыс.

Оқулықта **Northbridge/Southbridge** да аталады — бұл ескі компьютерлердің аналық платасындағы «көпір» микросхемаларының аты. Қазір олардың жұмысын SoC-тың ішіндегі контроллерлер атқарады. **RAM** көбіне SoC-тың дәл үстіне орнатылады, ал **ROM** — флеш жад.

**Ішкі жад** (internal storage) — флеш жад, қазір 64 GB-тан 1 TB-қа дейін. **Аккумуляторлар** химиялық құрамымен, кернеуімен, сыйымдылығымен (mAh) және өлшемімен ерекшеленеді.

# Мысал

Snapdragon, Apple A, MediaTek Dimensity, Exynos — SoC-тардың атаулары. Телефонның «процессоры» деп көбіне бүкіл SoC айтылады.

# Жиі қате

RAM мен ішкі жадты шатастыру: «8/256 GB» дегенде 8 — RAM (бір уақытта жұмыс істейтін қолданбалар), 256 — ішкі жад (фото, бейне, қолданбалар).`,
        `# Зачем?

В компьютере процессор, видеокарта и сетевая карта — отдельные платы. В телефон они не поместятся и потребляют слишком много энергии. Поэтому всё собирают в **одну микросхему**.

# Как?

**Система на кристалле** (System-on-a-Chip, **SoC**) — одна микросхема, объединяющая несколько устройств (рисунок 1):

- **CPU** — центральный процессор, выполняет программы;
- **GPU** — графический процессор, рисует изображение и игры;
- **NPU** — процессор для задач искусственного интеллекта;
- **модем** — сотовая связь (4G, 5G);
- **ISP** — процессор обработки снимков камеры;
- **контроллер памяти** — связь с RAM.

В учебнике упоминаются и **Northbridge/Southbridge** — так назывались микросхемы-«мосты» на материнских платах старых компьютеров. Сейчас их работу выполняют контроллеры внутри SoC. **RAM** часто ставят прямо поверх SoC, а **ROM** — это флеш-память.

**Внутренняя память** (internal storage) — флеш-память, сейчас от 64 GB до 1 TB. **Аккумуляторы** различаются химическим составом, напряжением, ёмкостью (mAh) и размером.

# Пример

Snapdragon, Apple A, MediaTek Dimensity, Exynos — названия SoC. «Процессором» телефона обычно называют весь SoC.

# Частая ошибка

Путать RAM и внутреннюю память: в «8/256 GB» 8 — это RAM (сколько приложений работает одновременно), 256 — внутренняя память (фото, видео, приложения).`,
        `# Why?

In a computer the CPU, graphics card and network card are separate boards. They would not fit in a phone and would use too much power. So everything goes onto **one chip**.

# How?

A **System-on-a-Chip (SoC)** is a single chip that combines several devices (figure 1):

- **CPU** — the central processor that runs programs;
- **GPU** — the graphics processor that draws pictures and games;
- **NPU** — a processor for artificial intelligence tasks;
- **modem** — mobile networks (4G, 5G);
- **ISP** — the processor that treats camera images;
- **memory controller** — the link to RAM.

The textbook also names **Northbridge/Southbridge** — the “bridge” chips on the motherboards of old computers. Today controllers inside the SoC do their work. **RAM** is often stacked right on top of the SoC, and **ROM** is flash memory.

**Internal storage** is flash memory, today from 64 GB to 1 TB. **Batteries** differ in chemistry, voltage, capacity (mAh) and size.

# Example

Snapdragon, Apple A, MediaTek Dimensity and Exynos are names of SoCs. A phone’s “processor” usually means the whole SoC.

# Common mistake

Mixing up RAM and storage: in “8/256 GB”, 8 is RAM (how many apps run at once) and 256 is storage (photos, videos, apps).`],
      figs: [{ art: 'i11-ph-soc', cap: ['SoC-тың ішінде не бар', 'Что внутри SoC', 'What is inside a SoC'] }],
    }),
    page(['Камера және бес сенсор', 'Камера и пять датчиков', 'The camera and five sensors'], [
      ['Камера: сенсор, линза, сурет процессоры', 'Камера: сенсор, линза, процессор изображения', 'Camera: sensor, lens, image processor'],
      ['Мегапиксель = ені × биіктігі ÷ 1 000 000', 'Мегапиксели = ширина × высота ÷ 1 000 000', 'Megapixels = width × height ÷ 1,000,000'],
      ['Акселерометр, гироскоп, компас', 'Акселерометр, гироскоп, компас', 'Accelerometer, gyroscope, compass'],
      ['Жарық сенсоры және жақындық сенсоры', 'Датчик освещённости и приближения', 'Ambient light and proximity sensors'],
    ], {
      read: [`# Неге?

Телефон тек экран мен процессор емес: ол көреді (камера), өз қалпын сезеді (сенсорлар). Осының арқасында экран өзі бұрылады, карта бағытты көрсетеді, қоңырау кезінде экран өшеді.

# Қалай?

Барлық смартфонда **артқы** (rear-facing) және **алдыңғы** (front) камера бар. Камераның үш негізгі бөлігі (1-сурет):

1. **сенсор** (sensor) — жарықты сезетін пиксельдер матрицасы;
2. **линза** (lens) — жарық өтетін және фокусталатын бөлік;
3. **сурет процессоры** (image processor, ISP) — сигналды фотоға айналдырады.

Сенсордың ажыратымдылығы **мегапиксельмен** өлшенеді: 4000 × 3000 = 12 000 000 пиксель = 12 MP.

Смартфонда **бес негізгі сенсор** бар (2-сурет):

- **акселерометр** — еңкеюді, сілкуді, қадамды сезеді; экранды бұрады;
- **гироскоп** — қаншалықты жылдам айналатынын өлшейді (ойын, AR, бейнені тұрақтандыру);
- **цифрлық компас** (магнитометр) — солтүстікті табады, картаға керек;
- **жарық сенсоры** (ambient light sensor) — айналадағы жарықты өлшеп, экран жарықтығын реттейді;
- **жақындық сенсоры** (proximity sensor) — құлаққа жақындағанда экранды өшіреді.

# Мысал

Телефон үстелде экранымен жоғары жатса, акселерометр z осі бойынша шамамен 9,8 m/s² көрсетеді — бұл ауырлық күшінің үдеуі. Жанына бұрсаң, 9,8 x осіне ауысады, экран жатық күйге бұрылады.

# Жиі қате

Мегапиксель көп болса, фото міндетті түрде жақсы деп ойлау. Сенсордың өлшемі, линза және өңдеу де маңызды: кішкентай сенсордағы 108 MP қараңғыда үлкен сенсордағы 12 MP-тен нашар түсіруі мүмкін.`,
        `# Зачем?

Телефон — это не только экран и процессор: он видит (камера) и чувствует своё положение (датчики). Поэтому экран сам поворачивается, карта показывает направление, а во время звонка экран гаснет.

# Как?

У всех смартфонов есть **основная** (rear-facing) и **фронтальная** (front) камеры. Три главные части камеры (рисунок 1):

1. **сенсор** (sensor) — матрица пикселей, чувствующих свет;
2. **линза** (lens) — через неё проходит и фокусируется свет;
3. **процессор изображения** (image processor, ISP) — превращает сигнал в фотографию.

Разрешение сенсора меряют в **мегапикселях**: 4000 × 3000 = 12 000 000 пикселей = 12 MP.

В смартфоне **пять основных датчиков** (рисунок 2):

- **акселерометр** — чувствует наклон, тряску, шаги; поворачивает экран;
- **гироскоп** — меряет скорость вращения (игры, AR, стабилизация видео);
- **цифровой компас** (магнитометр) — находит север, нужен картам;
- **датчик освещённости** (ambient light sensor) — меряет свет вокруг и регулирует яркость;
- **датчик приближения** (proximity sensor) — гасит экран у уха.

# Пример

Когда телефон лежит на столе экраном вверх, акселерометр показывает по оси z около 9,8 m/s² — это ускорение свободного падения. Поверни его боком — 9,8 перейдёт на ось x, и экран станет горизонтальным.

# Частая ошибка

Думать, что больше мегапикселей — всегда лучше фото. Важны и размер сенсора, и линза, и обработка: 108 MP на крошечном сенсоре в темноте могут снимать хуже, чем 12 MP на большом.`,
        `# Why?

A phone is more than a screen and a processor: it sees (the camera) and feels its position (sensors). That is why the screen turns by itself, maps show your heading and the screen goes dark during a call.

# How?

Every smartphone has a **rear-facing** and a **front** camera. A camera has three main parts (figure 1):

1. the **sensor** — a grid of pixels that detect light;
2. the **lens** — where light comes through and is focused;
3. the **image processor** (ISP) — turns the signal into a photo.

Sensor resolution is measured in **megapixels**: 4000 × 3000 = 12,000,000 pixels = 12 MP.

A smartphone has **five main sensors** (figure 2):

- the **accelerometer** — feels tilt, shaking and steps; rotates the screen;
- the **gyroscope** — measures how fast it turns (games, AR, video stabilisation);
- the **digital compass** (magnetometer) — finds north for maps;
- the **ambient light sensor** — measures the light around and sets the brightness;
- the **proximity sensor** — turns the screen off near your ear.

# Example

A phone lying face up on a desk shows about 9.8 m/s² on the accelerometer’s z axis — the acceleration due to gravity. Turn it on its side and the 9.8 moves to the x axis, and the screen goes landscape.

# Common mistake

Thinking more megapixels always means better photos. Sensor size, the lens and processing matter too: 108 MP on a tiny sensor can shoot worse in the dark than 12 MP on a big one.`],
      figs: [{ art: 'i11-ph-camera', cap: ['Жарықтан файлға дейін', 'От света до файла', 'From light to a file'] }, { art: 'i11-ph-sensors', cap: ['Смартфонның бес негізгі сенсоры', 'Пять основных датчиков смартфона', 'The five main sensors of a smartphone'] }],
    }),
    lab(['Симуляция: телефон сенсорлары', 'Симуляция: датчики телефона', 'Simulation: phone sensors'], [
      ['«Қадам» бас: бес жағдай, әрқайсысында бір сенсор.', 'Нажимай «Шаг»: пять ситуаций, в каждой один датчик.', 'Press “Step”: five situations, one sensor each.'],
      ['Еңкеюді өзгерт: акселерометрдің x пен z мәні қалай ауысады?', 'Меняй наклон: как меняются x и z акселерометра?', 'Change the tilt: how do the accelerometer’s x and z change?'],
      ['Қашықтықты 5 см-ден азайт: экранға не болады?', 'Уменьши расстояние ниже 5 см: что с экраном?', 'Bring the distance under 5 cm: what happens to the screen?'],
    ], { kind: 'sensors' }, ['Сабақ басындағы сұраққа оралыңыз: 3-қадамда жақындық сенсоры экранды өшіреді. Сұраңыз: «Еңкею 90° болса, акселерометрдің z мәні қанша?» (Жауабы: 0, барлық 9,8 x осінде.) Топпен (Activity): 1-топ SoC, 2-топ сенсорлардың анықтамасын жазады.',
      'Вернитесь к вопросу из начала: на шаге 3 датчик приближения гасит экран. Спросите: «Каково z акселерометра при наклоне 90°?» (Ответ: 0, все 9,8 на оси x.) В группах (Activity): группа 1 пишет определения частей SoC, группа 2 — датчиков.',
      'Return to the opening question: at step 3 the proximity sensor turns the screen off. Ask: “What is the accelerometer’s z at a 90° tilt?” (Answer: 0, all 9.8 is on x.) In groups (Activity): group 1 defines the SoC parts, group 2 the sensors.']),

    tag(walk(['Мысал: телефон жадына неше фото сияды?', 'Пример: сколько фото поместится в телефон?', 'Example: how many photos fit in a phone?'],
      ['Смартфонның ішкі жады 128 GB, оның 20 GB-ын ОЖ мен қолданбалар алып тұр. Камера 12 MP, бір фото шамамен 4 MB. Неше фото сияды? (1 GB = 1000 MB деп ал.)', 'Внутренняя память смартфона 128 GB, из них 20 GB занимают ОС и приложения. Камера 12 MP, одно фото примерно 4 MB. Сколько фото поместится? (Считай 1 GB = 1000 MB.)', 'A phone has 128 GB of storage; the OS and apps take 20 GB. The camera is 12 MP and a photo is about 4 MB. How many photos fit? (Take 1 GB = 1000 MB.)'],
      [['Бос жад: 128 − 20 = 108 GB.', 'Свободно: 128 − 20 = 108 GB.', 'Free: 128 − 20 = 108 GB.'],
        ['Мегабайтқа: 108 × 1000 = 108 000 MB.', 'В мегабайтах: 108 × 1000 = 108 000 MB.', 'In megabytes: 108 × 1000 = 108,000 MB.'],
        ['Фото саны: 108 000 ÷ 4 = 27 000.', 'Число фото: 108 000 ÷ 4 = 27 000.', 'Photos: 108,000 ÷ 4 = 27,000.']],
      ['≈ 27 000 фото. Бейне әлдеқайда көп орын алады: 4K бейненің 1 минуты ≈ 400 MB.', '≈ 27 000 фото. Видео занимает гораздо больше: 1 минута 4K ≈ 400 MB.', '≈ 27,000 photos. Video takes far more: 1 minute of 4K ≈ 400 MB.'],
      { art: 'i11-ph-camera' }), 'example',
      ['6 минут. Болжам сұраңыз: «Мың ба, он мың ба, жүз мың ба?» Есепті тақтада шығарып, «Шешімі» батырмасымен ашыңыз. Сұраңыз: «Неге телефон жадын 1000-мен, ал VirtualBox 1024-пен есептейді?» (Жауабы: өндірушілер жадты ондық бірлікпен көрсетеді; бағдарламалар жиі 1024 қолданады — сондықтан «128 GB» телефонда аздау көрінеді.)',
        '6 минут. Спросите прогноз: «Тысяча, десять тысяч или сто тысяч?» Решите на доске, ответ откройте кнопкой «Решение». Спросите: «Почему память телефона считаем по 1000, а VirtualBox по 1024?» (Ответ: производители указывают десятичные единицы, программы часто считают по 1024 — поэтому «128 GB» в телефоне выглядит меньше.)',
        '6 minutes. Ask for a guess: “A thousand, ten thousand or a hundred thousand?” Solve on the board and reveal with “Solution”. Ask: “Why count phone storage in 1000s but VirtualBox in 1024s?” (Answer: makers use decimal units, software often counts in 1024s — so a “128 GB” phone looks smaller.)']),

    tag(levels(['Практика: смартфон', 'Практика: смартфон', 'Practice: smartphones'], ['Үш деңгей. Жауапқа тек санды жаз.', 'Три уровня. В ответе только число.', 'Three levels. Write only the number.'], [
      { title: ['Мегапиксель', 'Мегапиксели', 'Megapixels'], prompt: ['Камера сенсоры 4000 × 3000 пиксель. Бұл неше мегапиксель (MP)?', 'Сенсор камеры 4000 × 3000 пикселей. Сколько это мегапикселей (MP)?', 'A camera sensor is 4000 × 3000 pixels. How many megapixels (MP) is it?'],
        accept: ['12', '12 mp', '12mp'], why: same('4000 × 3000 = 12 000 000 = 12 MP') },
      { title: ['Бейнеге орын', 'Место для видео', 'Room for video'], prompt: ['Телефонның жады 256 GB, оның 30 GB-ы бос емес. 4K бейненің 1 минуты 0,4 GB. Бос жадқа ең көбі неше минут бейне сияды?', 'Память телефона 256 GB, из них 30 GB заняты. 1 минута видео 4K — 0,4 GB. Сколько минут видео максимум поместится в свободную память?', 'A phone has 256 GB, 30 GB already used. One minute of 4K video is 0.4 GB. At most how many minutes of video fit in the free space?'],
        accept: ['565'], why: same('(256 − 30) ÷ 0.4 = 226 ÷ 0.4 = 565') },
      { title: ['★ Акселерометр', '★ Акселерометр', '★ Accelerometer'], prompt: ['Телефон үстелде экранымен жоғары қозғалмай жатыр. Акселерометр z осі бойынша шамамен қанша m/s² көрсетеді? Бір ондық таңбамен жаз.', 'Телефон неподвижно лежит на столе экраном вверх. Сколько примерно m/s² показывает акселерометр по оси z? Запиши с одним знаком после запятой.', 'A phone lies still on a desk, face up. About how many m/s² does the accelerometer show on the z axis? Write it with one decimal place.'],
        accept: ['9.8', '9,8', '9.81', '9,81'], why: same('g ≈ 9.8 m/s² (gravity)') },
    ]), 'practice', ['15 минут. Әр оқушы өз қарқынымен. L3-те қиналса: «Симуляцияда еңкеюді 0-ге қой да, z-ке қара.» Ортасында 1 минут көзге сергіту. Жұппен: оқулықтағы Practice кестесі — бір модельдің OS, CPU, RAM, жад, камера, аккумулятор сипаттамасын өндірушінің сайтынан табыңдар.',
      '15 минут. Каждый в своём темпе. На L3: «Поставь в симуляции наклон 0 и посмотри на z.» В середине минута гимнастики для глаз. В парах: таблица Practice учебника — найдите на сайте производителя OS, CPU, RAM, память, камеры и аккумулятор одной модели.',
      '15 minutes. Each student at their own pace. On L3: “Set the tilt to 0 in the simulation and look at z.” A one-minute eye break halfway. In pairs: the textbook Practice table — find the OS, CPU, RAM, storage, cameras and battery of one model on the maker’s website.']),

    tag(vquiz(['Тест 1: дисплей', 'Тест 1: дисплей', 'Test 1: display'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Қай дисплейде әр пиксель өзі жарқырайды?', 'В каком дисплее каждый пиксель светится сам?', 'In which display does each pixel glow by itself?'], o: [same('OLED (AMOLED)'), same('LCD (IPS)'), ['Резистивті', 'Резистивный', 'Resistive'], ['Екеуінде де', 'В обоих', 'Both']], a: 0, why: ['OLED-та әр пиксель — диод; LCD-ге артқы жарық керек.', 'В OLED каждый пиксель — диод; LCD нужна подсветка.', 'In OLED each pixel is a diode; LCD needs a backlight.'] },
      { q: ['LCD экранға не қажет?', 'Что нужно экрану LCD?', 'What does an LCD screen need?'], o: [['Артқы жарық (backlight)', 'Подсветка (backlight)', 'A backlight'], ['Гироскоп', 'Гироскоп', 'A gyroscope'], ['Модем', 'Модем', 'A modem'], ['Жад картасы', 'Карта памяти', 'A memory card']], a: 0, why: ['Сұйық кристалдар жарық шығармайды, тек өткізеді не жабады.', 'Жидкие кристаллы не светятся, а пропускают или закрывают свет.', 'Liquid crystals give no light; they let it through or block it.'] },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Нәтижені пульттен көріп, қате көп кеткен сұрақты талдаңыз.', '7 минут: три вопроса и итог. Разберите вопрос с наибольшим числом ошибок.', '7 minutes: three questions and the wrap-up. Go over the hardest question.']),
    tag(vquiz(['Тест 2: SoC', 'Тест 2: SoC', 'Test 2: SoC'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['SoC-тың қай бөлігі 4G/5G байланысына жауап береді?', 'Какая часть SoC отвечает за связь 4G/5G?', 'Which part of the SoC handles 4G/5G?'], o: [same('GPU'), ['Модем', 'Модем', 'Modem'], same('ISP'), same('NPU')], a: 1, why: ['Модем — ұялы байланыс.', 'Модем — сотовая связь.', 'The modem does mobile networks.'] },
      { q: ['«8/256 GB» телефонда 8 нені білдіреді?', 'Что значит 8 в телефоне «8/256 GB»?', 'In a “8/256 GB” phone, what is the 8?'], o: [['Ішкі жад', 'Внутренняя память', 'Storage'], ['RAM — жедел жад', 'RAM — оперативная память', 'RAM'], ['Камера мегапиксельдері', 'Мегапиксели камеры', 'Camera megapixels'], ['Ядро саны', 'Число ядер', 'Number of cores']], a: 1, why: ['8 GB — RAM, 256 GB — ішкі флеш жад.', '8 GB — RAM, 256 GB — внутренняя флеш-память.', '8 GB is RAM, 256 GB is flash storage.'] },
    ]), 'check'),
    tag(vquiz(['Тест 3: сенсорлар', 'Тест 3: датчики', 'Test 3: sensors'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Қоңырау кезінде экранды қай сенсор өшіреді?', 'Какой датчик гасит экран во время звонка?', 'Which sensor turns the screen off during a call?'], o: [['Жақындық сенсоры', 'Датчик приближения', 'Proximity sensor'], ['Гироскоп', 'Гироскоп', 'Gyroscope'], ['Цифрлық компас', 'Цифровой компас', 'Digital compass'], ['Акселерометр', 'Акселерометр', 'Accelerometer']], a: 0, why: ['Жақындық сенсоры бетті сезіп, экранды өшіреді.', 'Датчик приближения чувствует лицо и гасит экран.', 'The proximity sensor feels the face and switches the screen off.'] },
      { q: ['Экран жарықтығын автоматты түрде қай сенсор реттейді?', 'Какой датчик автоматически регулирует яркость?', 'Which sensor sets the screen brightness automatically?'], o: [['Акселерометр', 'Акселерометр', 'Accelerometer'], ['Жарық сенсоры', 'Датчик освещённости', 'Ambient light sensor'], ['Гироскоп', 'Гироскоп', 'Gyroscope'], ['Жақындық сенсоры', 'Датчик приближения', 'Proximity sensor']], a: 1, why: ['Жарық сенсоры айналадағы жарықты (lux) өлшейді.', 'Датчик освещённости меряет свет вокруг (lux).', 'The ambient light sensor measures the light around (lux).'] },
    ]), 'check'),
    reflect(),
  ],
};
