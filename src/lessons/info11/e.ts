// 3.5 Trends in the development of mobile hardware: six periods 1999–2022, "firsts" of the textbook (data: src/components/sims/hw.ts HW_EVENTS),
// flagship vs budget. Firsts that sources dispute (Motorola Atrix fingerprint, Oppo Find 5 Full HD) are called "one of the first";
// the textbook's 2005 waterproof and quad-band claims are left out (sources disagree).
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H5: LabLesson = {
  id: 'info11-hw-5',
  title: ['3.5 Мобильді құрылғылар жабдығының даму үрдістері', '3.5 Тенденции развития мобильного оборудования', '3.5 Trends in the development of mobile hardware'],
  summary: ['1999–2022 жылдардағы мобильді жабдықтың алты кезеңі: камера, GPS, жад картасы, Wi‑Fi, NFC, сыйымдылықты экран, сымсыз зарядтау, саусақ ізі, ойық, бүктелетін экран, 5G. Флагман және бюджеттік телефон.',
    'Шесть периодов мобильного оборудования 1999–2022: камера, GPS, карта памяти, Wi‑Fi, NFC, ёмкостный экран, беспроводная зарядка, отпечаток пальца, вырез, складной экран, 5G. Флагман и бюджетный телефон.',
    'Six periods of mobile hardware, 1999–2022: cameras, GPS, memory cards, Wi‑Fi, NFC, capacitive screens, wireless charging, fingerprints, the notch, foldables, 5G. Flagship versus budget phones.'],
  objectives: [
    ['Мобильді жабдықтың даму кезеңдерін атау', 'Называть периоды развития мобильного оборудования', 'Name the periods of mobile hardware development'],
    ['Әр кезеңнің негізгі жаңалықтарына мысал келтіру', 'Приводить примеры главных новинок каждого периода', 'Give examples of the key new features of each period'],
    ['Флагман мен бюджеттік смартфонды салыстыру', 'Сравнивать флагманский и бюджетный смартфон', 'Compare a flagship and a budget smartphone'],
  ],
  terms: [
    ['feature phone', 'Кнопкалы телефон — смартфонға дейінгі қарапайым телефон', 'Кнопочный телефон — простой телефон до смартфонов', 'A simple pre-smartphone phone'],
    ['flagship', 'Флагман — өндірушінің ең озық әрі қымбат моделі', 'Флагман — самая передовая и дорогая модель производителя', 'A maker’s most advanced, most expensive model'],
    ['notch', 'Ойық — экранның жоғарғы жағындағы камераға арналған кесік', 'Вырез («чёлка») — вырез в экране сверху для камеры', 'A cut-out at the top of the screen for the camera'],
    ['NFC', 'Жақын қашықтықтағы байланыс — телефонмен төлеуге керек', 'Связь ближнего поля — нужна для оплаты телефоном', 'Near Field Communication, used to pay with a phone'],
    ['foldable', 'Бүктелетін — экраны иілетін смартфон', 'Складной — смартфон с гибким экраном', 'A smartphone with a bending screen'],
  ],
  plan: plan11('3.5', ['Смартфон мен планшеттің компоненттерін біледі (3.3–3.4).', 'Знают компоненты смартфона и планшета (3.3–3.4).', 'They know the components of smartphones and tablets (3.3–3.4).'], {
    aim: ['Барлық оқушылар: алты кезеңді ретімен атайды. Көпшілігі: әр кезеңге 2–3 жабдық жаңалығын келтіреді. Кейбірі: даму үрдістерін түсіндіріп, флагман мен бюджеттік телефонды негіздеп салыстырады (★).',
      'Все ученики: называют шесть периодов по порядку. Большинство: приводят по 2–3 новинки оборудования для каждого периода. Некоторые: объясняют тенденции и обоснованно сравнивают флагман и бюджетный телефон (★).',
      'All students name the six periods in order. Most give 2–3 hardware novelties for each. Some explain the trends and compare a flagship with a budget phone with reasons (★).'],
    codes: ['11.1.2.2', '11.1.2.2', '11.1.2.2'],
    diff: ['L1: LG Prada шыққан жыл. L2: экран астындағы саусақ сканерінің кезеңі. L3 (★): екі жаңалықтың арасындағы жылдар. Симуляцияда жылды жүгірткімен таңдап, телефонның «өсуін» көруге болады. Жұппен: оқулықтағы Practice кестесі (кезең → жаңалықтар).',
      'L1: год выхода LG Prada. L2: период сканера под экраном. L3 (★): годы между двумя новинками. В симуляции год выбирают ползунком и видят, как «растёт» телефон. В парах: таблица Practice учебника (период → новинки).',
      'L1: the year of the LG Prada. L2: the period of the on-screen fingerprint sensor. L3 (★): years between two novelties. In the simulation a slider picks the year and the phone “grows”. In pairs: the textbook Practice table (period → novelties).'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: Literacy сұрақтары (кезеңдер, алғашқы жад картасы, сыйымдылықты экран).',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: вопросы Literacy (периоды, первая карта памяти, ёмкостный экран).',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: the Literacy questions (periods, the first memory card, the capacitive screen).'],
    d: [['Жоспарды оқып, 3.4 бойынша сұраққа жауап береді', 'Читает план и отвечает на вопрос по 3.4', 'Reads the plan and answers a question on 3.4'],
      ['Үш бетті оқиды; симуляцияда кезеңдерді қадаммен ашады', 'Читает три страницы; в симуляции открывает периоды по шагам', 'Reads three pages; opens the periods step by step in the simulation'],
      ['Мұғаліммен бірге Practice кестесінің бір жолын толтырады', 'С учителем заполняет одну строку Practice', 'Fills one row of the Practice table with the teacher'],
      ['L1–L3 тапсырмаларын шешеді, жұппен кестені аяқтайды', 'Решает L1–L3, в парах заканчивает таблицу', 'Solves L1–L3 and finishes the table in pairs'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, жауаптарды пульттен қарайды', 'Показывает план, смотрит ответы', 'Shows the plan and watches the answers'],
      ['Беттерді түсіндіреді, «алғашқы» деген сөзге сын көзбен қарауды үйретеді', 'Объясняет страницы, учит критически смотреть на слово «первый»', 'Explains the pages; teaches a critical eye on the word “first”'],
      ['Кестенің жолын тақтада бірге толтырады', 'Заполняет строку таблицы на доске вместе с классом', 'Fills a table row on the board with the class'],
      ['Пульттен бақылайды, жұптарға көмектеседі', 'Следит на пульте, помогает парам', 'Watches the remote and helps pairs'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.5 Мобильді жабдықтың даму үрдістері', '3.5 Тенденции развития мобильного оборудования', '3.5 Trends in mobile hardware'], 'i11-notch'),
    today([
      ['1999–2006: кнопкалы телефон және мобильді деректер.', '1999–2006: кнопочный телефон и мобильные данные.', '1999–2006: feature phones and mobile data.'],
      ['2007–2022: смартфон, биометрия, көп камера, 5G.', '2007–2022: смартфон, биометрия, много камер, 5G.', '2007–2022: smartphones, biometrics, many cameras, 5G.'],
      ['Флагман және бюджеттік телефон.', 'Флагман и бюджетный телефон.', 'Flagship and budget phones.'],
      ['Симуляция: телефон жыл сайын қалай «өсті».', 'Симуляция: как телефон «рос» год за годом.', 'Simulation: how the phone “grew” year by year.'],
    ], ['5 минут. Сұраңыз: «Ата-анаңның алғашқы телефонында камера болды ма? Сенсорлық экран ше?» 2–3 оқушыны тыңдап, жылдарды тақтаға жазыңыз — сабақтың соңында тексересіз.', '5 минут. Спросите: «Была ли камера в первом телефоне ваших родителей? А сенсорный экран?» Выслушайте 2–3 учеников, запишите годы на доске — в конце урока проверите.', '5 minutes. Ask: “Did your parents’ first phone have a camera? A touchscreen?” Hear 2–3 students and write the years on the board to check at the end.']),
    tag(quiz(['Қайталау: 3.4', 'Повторение: 3.4', 'Review: 3.4'], ['Смартфонда қай компонент жарықты сезетін пиксельдерден тұрады?', 'Какой компонент смартфона состоит из пикселей, чувствующих свет?', 'Which smartphone part is made of pixels that detect light?'],
      [['Камера сенсоры', 'Сенсор камеры', 'The camera sensor'], ['Модем', 'Модем', 'The modem'], ['Аккумулятор', 'Аккумулятор', 'The battery'], ['GPU', 'GPU', 'The GPU']], 0,
      ['Сенсор жарықты сезеді, линза оны жинайды, ISP фотоға айналдырады.', 'Сенсор чувствует свет, линза собирает его, ISP делает фото.', 'The sensor detects light, the lens focuses it, the ISP makes the photo.']), 'warmup'),

    page(['1999–2006: телефон жаңа мүмкіндіктер алады', '1999–2006: телефон получает новые возможности', '1999–2006: the phone gains new abilities'], [
      ['1999–2002: кнопкалы телефонның өсуі', '1999–2002: рост кнопочного телефона', '1999–2002: growth of the feature phone'],
      ['Алғашқы камералар, GPS, жад картасы', 'Первые камеры, GPS, карта памяти', 'The first cameras, GPS, memory cards'],
      ['2003–2006: мобильді деректер төңкерісі', '2003–2006: революция мобильных данных', '2003–2006: the mobile data revolution'],
      ['Телефонда Wi‑Fi пайда болды', 'В телефоне появился Wi‑Fi', 'Wi‑Fi arrives in phones'],
    ], {
      read: [`# Неге?

Бүгінгі смартфонның әр бөлігі бір кездері «алғашқы» болған. Тарихты білу келешекті болжауға көмектеседі: жаңалық алдымен бір қымбат модельде шығып, бірнеше жылдан кейін барлық телефонда болады.

# Қалай?

Оқулық 1999–2022 жылдарды **алты кезеңге** бөледі. Алғашқы екеуі (1-сурет):

**Кнопкалы телефонның өсуі (1999–2002)**
- **Motorola Timeport L7089** (1999) — үш жиілікті (tri-band) GSM антеннасы бар алғашқы телефондардың бірі: 900, 1800 және 1900 MHz желілерінде жұмыс істеді, яғни әр елде.
- **Kyocera VP-210** (1999) — бейнеқоңырауға арналған **алдыңғы камерасы** бар телефон.
- **Benefon Esc!** (1999) — **GPS** навигаторы бар телефон.
- **Sharp J-SH04** (2000) — **артқы камерасы** бар алғашқы телефон.
- **Siemens SL45** (2001) — 32 MB **жад картасы** бар телефон.

**Мобильді деректер төңкерісі (2003–2006)**
- **Calypso C1250i** (2003) — интернет арқылы қоңырау шалуға арналған **Wi‑Fi** бар телефон.
- Бұл жылдары камера, MP3, Bluetooth кнопкалы телефондарда да әдеттегі нәрсеге айналды.

# Мысал

1999 жылы камера тек бір-екі модельде болды. 2005 жылға қарай камерасыз телефон табу қиындады. Жаңалық 5–6 жылда «эксклюзивтен» «әдеттегіге» айналды.

# Жиі қате

«Алғашқы» деген сөзге толық сену. Әр ел мен компания өзін алғашқы деп атауы мүмкін: біреуі концепт көрсетеді, біреуі сатылымға шығарады. Сондықтан кейде «алғашқылардың бірі» деп айту дұрыс.`,
        `# Зачем?

Каждая часть сегодняшнего смартфона когда-то была «первой». История помогает предсказывать будущее: новинка сначала появляется в одной дорогой модели, а через несколько лет — во всех телефонах.

# Как?

Учебник делит 1999–2022 годы на **шесть периодов**. Первые два (рисунок 1):

**Рост кнопочного телефона (1999–2002)**
- **Motorola Timeport L7089** (1999) — один из первых телефонов с трёхдиапазонной (tri-band) антенной GSM: работал в сетях 900, 1800 и 1900 MHz, то есть почти в любой стране.
- **Kyocera VP-210** (1999) — телефон с **фронтальной камерой** для видеозвонков.
- **Benefon Esc!** (1999) — телефон с навигатором **GPS**.
- **Sharp J-SH04** (2000) — первый телефон с **основной (задней) камерой**.
- **Siemens SL45** (2001) — телефон с **картой памяти** на 32 MB.

**Революция мобильных данных (2003–2006)**
- **Calypso C1250i** (2003) — телефон с **Wi‑Fi** для звонков через интернет.
- В эти годы камера, MP3 и Bluetooth стали обычными даже в кнопочных телефонах.

# Пример

В 1999 году камера была лишь в одной-двух моделях. К 2005 году найти телефон без камеры стало трудно. Новинка за 5–6 лет из «эксклюзива» превратилась в «обычное».

# Частая ошибка

Слепо верить слову «первый». Разные страны и компании могут называть себя первыми: одна показывает концепт, другая начинает продажи. Поэтому иногда правильнее сказать «один из первых».`,
        `# Why?

Every part of today’s smartphone was once “the first”. History helps predict the future: a novelty appears in one expensive model first and in every phone a few years later.

# How?

The textbook splits 1999–2022 into **six periods**. The first two (figure 1):

**Growth of the feature phone (1999–2002)**
- **Motorola Timeport L7089** (1999) — one of the first phones with a tri-band GSM antenna: it worked on 900, 1800 and 1900 MHz networks, so almost anywhere.
- **Kyocera VP-210** (1999) — a phone with a **front camera** for video calls.
- **Benefon Esc!** (1999) — a phone with a **GPS** navigator.
- **Sharp J-SH04** (2000) — the first phone with a **rear camera**.
- **Siemens SL45** (2001) — a phone with a 32 MB **memory card**.

**Mobile data revolution (2003–2006)**
- **Calypso C1250i** (2003) — a phone with **Wi‑Fi** for internet calls.
- In these years cameras, MP3 and Bluetooth became normal even in feature phones.

# Example

In 1999 only one or two models had a camera. By 2005 a phone without one was hard to find. In 5–6 years a novelty went from “exclusive” to “normal”.

# Common mistake

Trusting the word “first” blindly. Different countries and companies may each call themselves first: one shows a concept, another starts selling. Sometimes “one of the first” is the honest phrase.`],
      figs: [{ art: 'i11-hw-time-a', cap: ['Мобильді жабдық 1999–2010', 'Мобильное оборудование 1999–2010', 'Mobile hardware 1999–2010'] }],
      notes: ['12 минут: үш бет және симуляция. Сұраңыз: «Неліктен камера алдымен алдыңғы (бейнеқоңырау), сосын артқы болып шықты деп ойлайсың?» Жұппен: 1 минутта бір кезеңнің ең маңызды жаңалығын таңдап, негіздеңдер.',
        '12 минут: три страницы и симуляция. Спросите: «Как думаете, почему сначала появилась фронтальная камера (видеозвонки), а потом задняя?» В парах: за минуту выберите главную новинку одного периода и обоснуйте.',
        '12 minutes: three pages and the simulation. Ask: “Why do you think the front camera (video calls) came before the rear one?” In pairs: in one minute pick the key novelty of one period and justify it.'],
    }),
    page(['2007–2022: смартфон дәуірі', '2007–2022: эпоха смартфонов', '2007–2022: the smartphone era'], [
      ['2007–2010: NFC, сыйымдылықты экран, сымсыз зарядтау', '2007–2010: NFC, ёмкостный экран, беспроводная зарядка', '2007–2010: NFC, capacitive screens, wireless charging'],
      ['2011–2014: 3D, саусақ ізі, Full HD', '2011–2014: 3D, отпечаток пальца, Full HD', '2011–2014: 3D, fingerprints, Full HD'],
      ['2015–2018: көз сканері, ойық, көп камера, бүктелу', '2015–2018: радужка, вырез, много камер, складные', '2015–2018: iris, notch, many cameras, foldables'],
      ['2019–2022: 5G, ультрадыбыстық сканер, 5 камера', '2019–2022: 5G, ультразвуковой сканер, 5 камер', '2019–2022: 5G, ultrasonic scanner, 5 cameras'],
    ], {
      read: [`# Неге?

2007 жылдан кейін телефон «қоңырау шалатын құрылғыдан» қалтадағы компьютерге айналды. Жаңалықтар жиілеп кетті, сондықтан соңғы төрт кезеңге көбірек көңіл бөлеміз (1-сурет).

# Қалай?

**Смартфонға айналу (2007–2010)**
- **Nokia 6131 NFC** (2007) — **NFC** (жақын қашықтықтағы байланыс) бар алғашқы телефондардың бірі. Бүгін телефонмен төлеу осыған негізделген.
- **LG Prada** (2007) — **сыйымдылықты сенсорлық экраны** бар алғашқы телефон.
- **Palm Pre** (2009) — **сымсыз зарядтауды** (Touchstone) қолдайтын телефон.

**Өмір серігі (2011–2014)**
- **LG Optimus 3D** (2011) — қос линзалы **3D** камера және 3D экран.
- **Motorola Atrix** (2011) — **саусақ ізі сканері** бар алғашқы смартфондардың бірі.
- **Oppo Find 5** (2012) — **Full HD** экранды алғашқы смартфондардың бірі.

**Өлшем маңызды (2015–2018)**
- **Fujitsu Arrows NX F-04G** (2015) — **көздің нұрлы қабығын** сканерлеу.
- **Xiaomi Mi Mix** (2016) — жиексіз дерлік экран; **Sharp Aquos S2** (2017) — экрандағы **ойық** (notch, 2-сурет).
- **Vivo X20 Plus UD** (2018) — **экран астындағы** саусақ сканері; **Huawei P20 Pro** — үш камера; **Samsung Galaxy A9** — артында төрт камера; **Vivo NEX** — шығып тұратын алдыңғы камера; **Royole FlexPai** — алғашқы **бүктелетін** смартфон.

**5G дәуірінің басы (2019–2022)**
- **Samsung Galaxy S10 5G** (2019) — **5G** желісін қолдайтын алғашқы телефондардың бірі; **Galaxy S10** — ультрадыбыстық саусақ сканері; **Nokia 9 PureView** (2019) — артында **бес камера**.

# Мысал

Алдыңғы камераның «жолы»: жиектер (2016-ға дейін) → ойық (2017) → шығып тұратын камера (2018) → экрандағы тесік (2019) → экран астындағы камера (2020+). Мақсат біреу — экранды үлкейту.

# Жиі қате

Үрдісті бір модельмен шатастыру. «Бес камера» — үрдіс емес, эксперимент болды; ал «экранды үлкейту» мен «биометрия» — нағыз үрдіс, олар барлық телефонға тарады.`,
        `# Зачем?

После 2007 года телефон превратился из «устройства для звонков» в компьютер в кармане. Новинки пошли чаще, поэтому четырём последним периодам уделим больше внимания (рисунок 1).

# Как?

**Телефон умнеет (2007–2010)**
- **Nokia 6131 NFC** (2007) — один из первых телефонов с **NFC** (связь ближнего поля). На ней сегодня держится оплата телефоном.
- **LG Prada** (2007) — первый телефон с **ёмкостным сенсорным экраном**.
- **Palm Pre** (2009) — телефон с **беспроводной зарядкой** (Touchstone).

**Спутник жизни (2011–2014)**
- **LG Optimus 3D** (2011) — **3D**-камера с двумя линзами и 3D-экран.
- **Motorola Atrix** (2011) — один из первых смартфонов со **сканером отпечатка пальца**.
- **Oppo Find 5** (2012) — один из первых смартфонов с экраном **Full HD**.

**Размер имеет значение (2015–2018)**
- **Fujitsu Arrows NX F-04G** (2015) — сканер **радужки глаза**.
- **Xiaomi Mi Mix** (2016) — почти безрамочный экран; **Sharp Aquos S2** (2017) — **вырез** в экране (notch, рисунок 2).
- **Vivo X20 Plus UD** (2018) — сканер отпечатка **под экраном**; **Huawei P20 Pro** — три камеры; **Samsung Galaxy A9** — четыре камеры сзади; **Vivo NEX** — выдвижная фронтальная камера; **Royole FlexPai** — первый **складной** смартфон.

**Начало эры 5G (2019–2022)**
- **Samsung Galaxy S10 5G** (2019) — один из первых телефонов с **5G**; **Galaxy S10** — ультразвуковой сканер отпечатка; **Nokia 9 PureView** (2019) — **пять камер** сзади.

# Пример

«Путь» фронтальной камеры: рамки (до 2016) → вырез (2017) → выдвижная камера (2018) → отверстие в экране (2019) → камера под экраном (2020+). Цель одна — увеличить экран.

# Частая ошибка

Путать тенденцию с одной моделью. «Пять камер» оказались экспериментом, а «больше экрана» и «биометрия» — настоящие тенденции: они пришли во все телефоны.`,
        `# Why?

After 2007 the phone turned from a “calling device” into a pocket computer. Novelties came faster, so we spend more time on the last four periods (figure 1).

# How?

**Getting smarter (2007–2010)**
- **Nokia 6131 NFC** (2007) — one of the first phones with **NFC** (Near Field Communication), the basis of paying by phone today.
- **LG Prada** (2007) — the first phone with a **capacitive touchscreen**.
- **Palm Pre** (2009) — a phone with **wireless charging** (Touchstone).

**Life companion (2011–2014)**
- **LG Optimus 3D** (2011) — a dual-lens **3D** camera and a 3D screen.
- **Motorola Atrix** (2011) — one of the first smartphones with a **fingerprint scanner**.
- **Oppo Find 5** (2012) — one of the first smartphones with a **Full HD** screen.

**Size matters (2015–2018)**
- **Fujitsu Arrows NX F-04G** (2015) — an **iris** scanner.
- **Xiaomi Mi Mix** (2016) — an almost bezel-less screen; **Sharp Aquos S2** (2017) — a **notch** (figure 2).
- **Vivo X20 Plus UD** (2018) — an **on-screen** fingerprint sensor; **Huawei P20 Pro** — three cameras; **Samsung Galaxy A9** — four rear cameras; **Vivo NEX** — a pop-up front camera; **Royole FlexPai** — the first **foldable** smartphone.

**The beginning of the 5G era (2019–2022)**
- **Samsung Galaxy S10 5G** (2019) — one of the first **5G** phones; **Galaxy S10** — an ultrasonic fingerprint sensor; **Nokia 9 PureView** (2019) — **five** rear cameras.

# Example

The front camera’s “journey”: bezels (until 2016) → notch (2017) → pop-up (2018) → punch-hole (2019) → under-display (2020+). One goal: a bigger screen.

# Common mistake

Mistaking one model for a trend. “Five cameras” was an experiment; “more screen” and “biometrics” were real trends that reached every phone.`],
      figs: [{ art: 'i11-hw-time-b', cap: ['Мобильді жабдық 2011–2022', 'Мобильное оборудование 2011–2022', 'Mobile hardware 2011–2022'] }, { art: 'i11-notch', cap: ['Алдыңғы камера экранды босатып, қайда «көшті»', 'Куда «переехала» фронтальная камера, освобождая экран', 'Where the front camera moved to free the screen'] }],
    }),
    page(['Флагман және бюджеттік телефон', 'Флагман и бюджетный телефон', 'Flagship and budget phones'], [
      ['Флагман — ең жаңа SoC, ең жақсы камера, ең қымбат', 'Флагман — новейший SoC, лучшая камера, самый дорогой', 'Flagship: newest SoC, best camera, most expensive'],
      ['Бюджеттік — қажеттісі бар, арзан', 'Бюджетный — только нужное, дёшево', 'Budget: the essentials, cheap'],
      ['Жаңалық флагманнан бюджетке 2–4 жылда түседі', 'Новинка доходит от флагмана до бюджета за 2–4 года', 'Features move from flagship to budget in 2–4 years'],
      ['Таңдау — мақсатқа байланысты', 'Выбор зависит от задачи', 'The choice depends on the task'],
    ], {
      read: [`# Неге?

Оқулықтың басты сұрағы: «Флагман мен бюджеттік телефонның айырмасы неде?» Дүкенде бір фирманың 50 мың теңгелік және 600 мың теңгелік телефоны қатар тұрады. Бағасы 12 есе, бірақ екеуі де қоңырау шалып, фото түсіреді.

# Қалай?

**Флагман** (флагман, flagship) — өндірушінің ең озық моделі. Онда жаңа технология бірінші пайда болады. **Бюджеттік** (бюджетный, budget) телефон күнделікті қажеттілерді арзан бағамен береді (1-сурет):

- **SoC** — флагманда ең жаңа әрі жылдам, бюджеттікте 2–3 жыл бұрынғы деңгей;
- **камера** — флагманда 3–5 линза және үлкен сенсор, бюджеттікте 1–2 линза;
- **экран** — флагманда OLED және 120 Hz, бюджеттікте көбіне LCD, 60–90 Hz;
- **корпус** — әйнек, металл, суға төзімділік не пластик;
- **жаңартулар** — флагманға 5–7 жыл, бюджеттікке көбіне 2–3 жыл.

**Үрдіс:** жаңалық алдымен флагманда шығады, ал 2–4 жылдан кейін бюджеттік модельдерге түседі. 2007 жылы сыйымдылықты экран тек қымбат телефонда болды, қазір ол ең арзан смартфонда да бар. Саусақ ізі сканері, NFC, 5G — дәл осы жолмен жүрді.

# Мысал

Ойын мен бейне түсіретін блогерге флагман керек болуы мүмкін. Хабарлама, карта, банк қосымшасы үшін бюджеттік смартфон жеткілікті, бірақ жаңартулар саны маңызды: жаңартусыз телефон қауіпсіз емес.

# Жиі қате

Тек бағаға не тек «процессор ядросының санына» қарап таңдау. Камера сенсорының өлшемі, экран түрі және жаңартулар мерзімі сатушылар көп айтпайтын, бірақ маңызды сипаттамалар.`,
        `# Зачем?

Главный вопрос учебника: «Чем флагман отличается от бюджетного телефона?» В магазине рядом лежат телефоны одной фирмы за 50 тысяч и за 600 тысяч тенге. Цена разная в 12 раз, а звонят и фотографируют оба.

# Как?

**Флагман** (flagship) — самая передовая модель производителя. Новые технологии появляются в нём первыми. **Бюджетный** (budget) телефон даёт нужное каждый день по низкой цене (рисунок 1):

- **SoC** — у флагмана новейший и быстрый, у бюджетного уровень 2–3-летней давности;
- **камера** — у флагмана 3–5 линз и большой сенсор, у бюджетного 1–2 линзы;
- **экран** — у флагмана OLED и 120 Hz, у бюджетного чаще LCD, 60–90 Hz;
- **корпус** — стекло, металл, защита от воды или пластик;
- **обновления** — флагману 5–7 лет, бюджетному чаще 2–3 года.

**Тенденция:** новинка появляется во флагмане, а через 2–4 года — в бюджетных моделях. В 2007 году ёмкостный экран был только у дорогих телефонов, сейчас — у самого дешёвого смартфона. Так же прошли сканер отпечатка, NFC, 5G.

# Пример

Блогеру, который снимает игры и видео, может быть нужен флагман. Для сообщений, карт и банковского приложения хватит бюджетного, но важно число лет обновлений: телефон без обновлений небезопасен.

# Частая ошибка

Выбирать только по цене или только по «числу ядер процессора». Размер сенсора камеры, тип экрана и срок обновлений — важные характеристики, о которых продавцы говорят меньше.`,
        `# Why?

The textbook’s key question: “How is a flagship different from a budget phone?” In a shop, phones of one brand at 50,000 and 600,000 tenge sit side by side. One costs 12 times more, yet both call and take photos.

# How?

A **flagship** is a maker’s most advanced model; new technology appears there first. A **budget** phone gives the everyday essentials cheaply (figure 1):

- **SoC** — newest and fastest in a flagship, a level from 2–3 years ago in a budget phone;
- **camera** — 3–5 lenses and a big sensor versus 1–2 lenses;
- **screen** — OLED at 120 Hz versus, mostly, LCD at 60–90 Hz;
- **body** — glass, metal and water resistance versus plastic;
- **updates** — 5–7 years for a flagship, often 2–3 for a budget phone.

**The trend:** a novelty appears in flagships and reaches budget models 2–4 years later. In 2007 a capacitive screen was only on expensive phones; now even the cheapest smartphone has one. Fingerprint scanners, NFC and 5G went the same way.

# Example

A blogger filming games and video may need a flagship. For messages, maps and a banking app a budget phone is enough, but the years of updates matter: a phone without updates is not safe.

# Common mistake

Choosing by price alone or by “number of CPU cores” alone. Camera sensor size, screen type and the update period are important specs that sellers mention less.`],
      figs: [{ art: 'i11-flag-budget', cap: ['Флагман мен бюджеттік телефонның айырмасы', 'Чем флагман отличается от бюджетного', 'Flagship versus budget'] }],
    }),
    lab(['Симуляция: телефон жыл сайын', 'Симуляция: телефон год за годом', 'Simulation: the phone year by year'], [
      ['«Қадам» бас: әр қадам бір кезеңді ашады.', 'Нажимай «Шаг»: каждый шаг открывает период.', 'Press “Step”: each step opens a period.'],
      ['Жүгірткімен туған жылыңды таңда: телефонда не болды?', 'Выбери ползунком год своего рождения: что было в телефоне?', 'Pick your birth year with the slider: what did phones have?'],
      ['* белгісі — «алғашқы» деген дереккөзге қарай әртүрлі.', '* — «первенство» в источниках разное.', '* means sources disagree on “the first”.'],
    ], { kind: 'mobtime', mode: 'hw' }, ['Сабақ басындағы ата-аналардың телефонына оралыңыз: жылды таңдап, сол кезде не болғанын көрсетіңіз. Сұраңыз: «Қай кезеңде жаңалық ең көп?» (Жауабы: 2015–2018.) Жұппен: туған жылдарыңды таңдап, телефонда не болмағанын атаңдар.',
      'Вернитесь к телефонам родителей из начала: выберите год и покажите, что тогда было. Спросите: «В каком периоде больше всего новинок?» (Ответ: 2015–2018.) В парах: выберите год рождения и назовите, чего в телефоне ещё не было.',
      'Return to the parents’ phones from the start: pick a year and show what existed. Ask: “Which period has the most novelties?” (Answer: 2015–2018.) In pairs: pick your birth year and name what phones did not have yet.']),

    tag(walk(['Мысал: Practice кестесінің жолы', 'Пример: строка таблицы Practice', 'Example: a row of the Practice table'],
      ['Оқулықтағы Practice кестесінің 3-жолын толтыр: 2007–2010 кезеңінде қандай жабдық жаңалықтары пайда болды? Әрқайсысына модель мен жылды көрсет.', 'Заполни 3-ю строку таблицы Practice: какие новинки оборудования появились в 2007–2010? Для каждой укажи модель и год.', 'Fill row 3 of the textbook Practice table: what hardware appeared in 2007–2010? Give the model and year for each.'],
      [['Кезеңнің атын жаз: «Смартфонға айналу» (Getting smarter).', 'Запиши название: «Телефон умнеет» (Getting smarter).', 'Write its name: “Getting smarter”.'],
        ['Беттен немесе симуляциядан 2007–2010 жылдарды тап.', 'Найди 2007–2010 на странице или в симуляции.', 'Find 2007–2010 on the page or in the simulation.'],
        ['Әр жаңалықты «не — модель — жыл» түрінде жаз.', 'Запиши каждую новинку как «что — модель — год».', 'Write each as “what — model — year”.']],
      ['NFC — Nokia 6131 NFC — 2007; сыйымдылықты экран — LG Prada — 2007; сымсыз зарядтау — Palm Pre — 2009.', 'NFC — Nokia 6131 NFC — 2007; ёмкостный экран — LG Prada — 2007; беспроводная зарядка — Palm Pre — 2009.', 'NFC — Nokia 6131 NFC — 2007; capacitive screen — LG Prada — 2007; wireless charging — Palm Pre — 2009.'],
      { art: 'i11-hw-time-a' }), 'example',
      ['6 минут. Тақтада кестенің бір жолын сыныппен бірге толтырыңыз, «Шешімі» батырмасымен тексеріңіз. Сұраңыз: «Осы үшеуінің қайсысы бүгін бюджеттік телефонда да бар?» (Жауабы: сыйымдылықты экран — барлығында, NFC — көбінде.)',
        '6 минут. Заполните одну строку таблицы на доске вместе с классом и проверьте кнопкой «Решение». Спросите: «Что из этих трёх есть сегодня даже в бюджетном телефоне?» (Ответ: ёмкостный экран — везде, NFC — в большинстве.)',
        '6 minutes. Fill one row on the board with the class and check with “Solution”. Ask: “Which of these three is in budget phones today?” (Answer: capacitive screens everywhere, NFC in most.)']),

    tag(levels(['Практика: жабдықтың даму тарихы', 'Практика: история оборудования', 'Practice: hardware history'], ['Үш деңгей. Жауапқа тек санды жаз.', 'Три уровня. В ответе только число.', 'Three levels. Write only the number.'], [
      { title: ['LG Prada', 'LG Prada', 'LG Prada'], prompt: ['Сыйымдылықты сенсорлық экраны бар алғашқы телефон — LG Prada. Ол қай жылы шықты?', 'Первый телефон с ёмкостным сенсорным экраном — LG Prada. В каком году он вышел?', 'The first phone with a capacitive touchscreen was the LG Prada. What year did it come out?'],
        accept: ['2007'], why: same('LG Prada — 2007') },
      { title: ['Кезеңнің нөмірі', 'Номер периода', 'Period number'], prompt: ['Кезеңдер: 1) 1999–2002, 2) 2003–2006, 3) 2007–2010, 4) 2011–2014, 5) 2015–2018, 6) 2019–2022. Экран астындағы саусақ сканері (Vivo X20 Plus UD) қай кезеңде шықты? Нөмірін жаз.', 'Периоды: 1) 1999–2002, 2) 2003–2006, 3) 2007–2010, 4) 2011–2014, 5) 2015–2018, 6) 2019–2022. В каком периоде появился сканер отпечатка под экраном (Vivo X20 Plus UD)? Напиши номер.', 'Periods: 1) 1999–2002, 2) 2003–2006, 3) 2007–2010, 4) 2011–2014, 5) 2015–2018, 6) 2019–2022. In which period did the on-screen fingerprint sensor (Vivo X20 Plus UD) appear? Write the number.'],
        accept: ['5'], why: same('2018 → 2015–2018 → 5') },
      { title: ['★ Неше жыл өтті?', '★ Сколько лет прошло?', '★ How many years?'], prompt: ['Бейнеқоңырауға арналған алдыңғы камерасы бар телефон мен шығып тұратын алдыңғы камерасы бар телефонның (Vivo NEX) арасында неше жыл өтті?', 'Сколько лет прошло между телефоном с фронтальной камерой для видеозвонков и телефоном с выдвижной фронтальной камерой (Vivo NEX)?', 'How many years passed between the phone with a front camera for video calls and the phone with a pop-up front camera (Vivo NEX)?'],
        accept: ['19'], why: same('Kyocera VP-210 — 1999, Vivo NEX — 2018: 2018 − 1999 = 19') },
    ]), 'practice', ['15 минут. Әр оқушы өз қарқынымен, беттер мен симуляцияға қарауға болады. Ортасында 1 минут көзге сергіту. Жұппен: оқулықтағы Practice кестесінің қалған бес жолын толтырыңдар (кезең → жаңалықтар).',
      '15 минут. Каждый в своём темпе, можно смотреть страницы и симуляцию. В середине минута гимнастики для глаз. В парах: заполните остальные пять строк таблицы Practice (период → новинки).',
      '15 minutes. Each student at their own pace; the pages and the simulation may be used. A one-minute eye break halfway. In pairs: fill the other five rows of the Practice table (period → novelties).']),

    tag(vquiz(['Тест 1: жылдар', 'Тест 1: годы', 'Test 1: years'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Siemens SL45-тегі алғашқы жад картасының көлемі қанша болды?', 'Какого объёма была первая карта памяти в Siemens SL45?', 'How big was the first memory card in the Siemens SL45?'], o: [same('32 MB'), same('32 GB'), same('1 GB'), same('256 KB')], a: 0, why: same('Siemens SL45 (2001): 32 MB.') },
      { q: ['Sharp Aquos S2 (2017) қандай жаңалықпен белгілі?', 'Чем известен Sharp Aquos S2 (2017)?', 'What is the Sharp Aquos S2 (2017) known for?'], o: [['Экрандағы ойық (notch)', 'Вырез в экране (notch)', 'The notch'], ['Бес камера', 'Пять камер', 'Five cameras'], ['NFC', 'NFC', 'NFC'], ['Бүктелетін экран', 'Складной экран', 'A foldable screen']], a: 0, why: ['Sharp Aquos S2 — ойығы бар алғашқы телефон.', 'Sharp Aquos S2 — первый телефон с вырезом.', 'The Sharp Aquos S2 was the first phone with a notch.'] },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Сабақ басында жазылған ата-аналардың телефон жылдарына оралыңыз.', '7 минут: три вопроса и итог. Вернитесь к годам телефонов родителей, записанным в начале.', '7 minutes: three questions and the wrap-up. Return to the parents’ phone years written at the start.']),
    tag(vquiz(['Тест 2: кезеңдер', 'Тест 2: периоды', 'Test 2: periods'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['2019–2022 кезеңі қалай аталады?', 'Как называется период 2019–2022?', 'What is the 2019–2022 period called?'], o: [['5G дәуірінің басы', 'Начало эры 5G', 'The beginning of the 5G era'], ['Өмір серігі', 'Спутник жизни', 'Life companion'], ['Өлшем маңызды', 'Размер имеет значение', 'Size matters'], ['Мобильді деректер төңкерісі', 'Революция мобильных данных', 'Mobile data revolution']], a: 0, why: ['2019 — 5G телефондары (Galaxy S10 5G).', '2019 — телефоны 5G (Galaxy S10 5G).', '2019 brought 5G phones (Galaxy S10 5G).'] },
      { q: ['Wi‑Fi бар телефон (Calypso C1250i, 2003) қай кезеңге жатады?', 'К какому периоду относится телефон с Wi‑Fi (Calypso C1250i, 2003)?', 'Which period does the Wi‑Fi phone (Calypso C1250i, 2003) belong to?'], o: [['Мобильді деректер төңкерісі', 'Революция мобильных данных', 'Mobile data revolution'], ['Смартфонға айналу', 'Телефон умнеет', 'Getting smarter'], ['5G дәуірінің басы', 'Начало эры 5G', 'The beginning of the 5G era'], ['Өлшем маңызды', 'Размер имеет значение', 'Size matters']], a: 0, why: same('2003 → 2003–2006.') },
    ]), 'check'),
    tag(vquiz(['Тест 3: флагман', 'Тест 3: флагман', 'Test 3: flagship'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Жаңа технология әдетте қайда бірінші пайда болады?', 'Где обычно сначала появляется новая технология?', 'Where does a new technology usually appear first?'], o: [['Флагманда', 'Во флагмане', 'In a flagship'], ['Бюджеттік телефонда', 'В бюджетном телефоне', 'In a budget phone'], ['Кнопкалы телефонда', 'В кнопочном телефоне', 'In a feature phone'], ['Барлығында бірдей', 'Везде одновременно', 'Everywhere at once']], a: 0, why: ['Жаңалық флагманнан бюджеттік модельге 2–4 жылда түседі.', 'Новинка доходит от флагмана до бюджета за 2–4 года.', 'Features move from flagship to budget in 2–4 years.'] },
      { q: ['Қай айырмашылық қауіпсіздікке ең көп әсер етеді?', 'Какое различие сильнее всего влияет на безопасность?', 'Which difference matters most for security?'], o: [['Жаңартулар мерзімі', 'Срок обновлений', 'The update period'], ['Корпустың түсі', 'Цвет корпуса', 'The colour'], ['Камера саны', 'Число камер', 'The number of cameras'], ['Экран жиілігі', 'Частота экрана', 'The screen refresh rate']], a: 0, why: ['Жаңартусыз телефонға қауіпсіздік түзетулері келмейді.', 'Без обновлений телефон не получает исправлений безопасности.', 'Without updates a phone gets no security fixes.'] },
    ]), 'check'),
    reflect(),
  ],
};
