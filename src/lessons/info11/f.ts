// 3.6 Trends in the development of mobile software: six periods 1999–2022 (data: src/components/sims/hw.ts SW_EVENTS), why we update the OS,
// 4G vs 5G download time. Corrections to the textbook: Apple Pay launched 20 Oct 2014 (Apple newsroom), the first MP3 phone was the
// Samsung SPH-M100 (2000), facial recognition is Android 4.0 Face Unlock (2011); disputed "firsts" are "one of the first".
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H6: LabLesson = {
  id: 'info11-hw-6',
  title: ['3.6 Мобильді бағдарламалық жасақтаманың даму үрдістері', '3.6 Тенденции развития мобильного ПО', '3.6 Trends in the development of mobile software'],
  summary: ['1999–2022 жылдардағы мобильді бағдарламалардың алты кезеңі: WAP, Symbian, MMS, Opera Mini, iPhone OS, Android, қосымшалар дүкені, Siri, бұлт, телефонмен төлеу, ЖИ, AR, 5G. ОЖ-ны неге жаңартамыз. 4G және 5G жылдамдығы.',
    'Шесть периодов мобильных программ 1999–2022: WAP, Symbian, MMS, Opera Mini, iPhone OS, Android, магазины приложений, Siri, облако, оплата телефоном, ИИ, AR, 5G. Зачем обновлять ОС. Скорость 4G и 5G.',
    'Six periods of mobile software, 1999–2022: WAP, Symbian, MMS, Opera Mini, iPhone OS, Android, app stores, Siri, the cloud, phone payments, AI, AR, 5G. Why we update the OS. 4G and 5G speeds.'],
  objectives: [
    ['Мобильді бағдарламалық жасақтаманың даму кезеңдерін және негізгі жаңалықтарын атау', 'Называть периоды и главные новинки мобильного ПО', 'Name the periods and key novelties of mobile software'],
    ['Мобильді ОЖ-ны неге жаңарту керегін түсіндіру', 'Объяснять, зачем обновлять мобильную ОС', 'Explain why a mobile OS should be updated'],
    ['4G және 5G арқылы жүктеу уақытын есептеу', 'Рассчитывать время загрузки по 4G и 5G', 'Work out download times over 4G and 5G'],
  ],
  terms: [
    ['augmented reality (AR)', 'Толықтырылған шындық — камерадағы суретке виртуалды нысандарды қосу', 'Дополненная реальность — виртуальные объекты поверх изображения с камеры', 'Virtual objects added to the camera picture'],
    ['facial recognition', 'Бетті тану — адамды бет-әлпеті бойынша анықтау', 'Распознавание лиц — определение человека по лицу', 'Identifying a person by their face'],
    ['voice control', 'Дауыспен басқару — құрылғыны сөйлеп басқару', 'Голосовое управление — управление устройством голосом', 'Controlling a device by speaking'],
    ['update', 'Жаңарту — ОЖ-ның қателері түзетілген жаңа нұсқасы', 'Обновление — новая версия ОС с исправлениями', 'A new OS version with fixes'],
    ['Mbit/s', 'Секундына мегабит — желі жылдамдығының бірлігі', 'Мегабит в секунду — единица скорости сети', 'Megabits per second, a unit of network speed'],
  ],
  plan: plan11('3.6', ['Мобильді жабдықтың даму кезеңдерін біледі (3.5); бит пен байт, KB, MB, GB бірліктерін біледі.', 'Знают периоды развития мобильного оборудования (3.5); знают бит и байт, KB, MB, GB.', 'They know the periods of mobile hardware (3.5) and bits, bytes, KB, MB and GB.'], {
    aim: ['Барлық оқушылар: әр кезеңнің бір бағдарламалық жаңалығын атайды. Көпшілігі: ОЖ-ны жаңартудың төрт себебін түсіндіреді. Кейбірі: 4G мен 5G арқылы жүктеу уақытын есептеп, инфографиканың санын тексереді (★).',
      'Все ученики: называют по одной программной новинке каждого периода. Большинство: объясняют четыре причины обновлять ОС. Некоторые: рассчитывают время загрузки по 4G и 5G и проверяют число из инфографики (★).',
      'All students name one software novelty per period. Most explain four reasons to update the OS. Some work out download times over 4G and 5G and check the infographic’s number (★).'],
    codes: ['11.1.2.2', '11.1.2.2', '11.1.2.2'],
    diff: ['L1: 4G арқылы 12 GB (минут). L2: 2 GB, 50 Mbit/s (секунд). L3 (★): 5G қанша уақыт үнемдейді. Есептеуге көмектесетін симуляция тапсырманың астында тұр. Жұппен: оқулықтағы Practice кестесі (кезең → бағдарлама жаңалықтары).',
      'L1: 12 GB по 4G (в минутах). L2: 2 GB при 50 Mbit/s (в секундах). L3 (★): сколько времени экономит 5G. Симуляция-помощник стоит под заданием. В парах: таблица Practice учебника (период → программные новинки).',
      'L1: 12 GB over 4G (minutes). L2: 2 GB at 50 Mbit/s (seconds). L3 (★): how much time 5G saves. A helper simulation sits under the task. In pairs: the textbook Practice table (period → software novelties).'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «Мобильді ОЖ-ны неге жаңарту керек?» (оқулықтың басты сұрағы).',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: «Зачем обновлять мобильную ОС?» (главный вопрос учебника).',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: “Why update a mobile OS?” (the textbook’s key question).'],
    d: [['Жоспарды оқып, 3.5 бойынша сұраққа жауап береді', 'Читает план и отвечает на вопрос по 3.5', 'Reads the plan and answers a question on 3.5'],
      ['Үш бетті оқиды; симуляцияда кезеңдерді ашады', 'Читает три страницы; открывает периоды в симуляции', 'Reads three pages; opens the periods in the simulation'],
      ['Мұғаліммен бірге оқулықтағы 4G/5G инфографикасын тексереді', 'С учителем проверяет инфографику 4G/5G из учебника', 'Checks the textbook’s 4G/5G infographic with the teacher'],
      ['L1–L3 тапсырмаларын шешеді, жұппен Practice кестесін толтырады', 'Решает L1–L3, в парах заполняет Practice', 'Solves L1–L3; fills the Practice table in pairs'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, жауаптарды пульттен қарайды', 'Показывает план, смотрит ответы', 'Shows the plan and watches the answers'],
      ['Беттерді түсіндіреді; оқулықтағы Apple Pay жылының қатесін талқылайды', 'Объясняет страницы; обсуждает ошибку учебника с годом Apple Pay', 'Explains the pages; discusses the textbook’s wrong Apple Pay year'],
      ['Есептеуді тақтада қадаммен көрсетеді', 'Показывает расчёт на доске по шагам', 'Shows the calculation on the board step by step'],
      ['Пульттен бақылайды; бит пен байтты шатастырғанға көмектеседі', 'Следит на пульте; помогает тем, кто путает биты и байты', 'Watches the remote; helps those mixing up bits and bytes'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.6 Мобильді бағдарламалардың даму үрдістері', '3.6 Тенденции развития мобильного ПО', '3.6 Trends in mobile software'], 'i11-sw-time-b'),
    today([
      ['1999–2006: WAP, Symbian, MMS, мобильді интернет.', '1999–2006: WAP, Symbian, MMS, мобильный интернет.', '1999–2006: WAP, Symbian, MMS, the mobile web.'],
      ['2007–2022: iPhone OS, Android, дүкендер, бұлт, төлем, ЖИ.', '2007–2022: iPhone OS, Android, магазины, облако, оплата, ИИ.', '2007–2022: iPhone OS, Android, stores, cloud, payments, AI.'],
      ['ОЖ-ны неге жаңартамыз; 4G мен 5G жылдамдығы.', 'Зачем обновлять ОС; скорость 4G и 5G.', 'Why update the OS; 4G and 5G speeds.'],
      ['Симуляция: бағдарламалар жыл сайын.', 'Симуляция: программы год за годом.', 'Simulation: software year by year.'],
    ], ['5 минут. Оқулықтың сұрағын қойыңыз: «Мобильді ОЖ-ны неге жаңартамыз?» 3–4 жауапты тақтаға жазыңыз, үшінші бетте салыстырасыз.', '5 минут. Задайте вопрос учебника: «Зачем обновлять мобильную ОС?» Запишите 3–4 ответа на доске и сравните их на третьей странице.', '5 minutes. Ask the textbook question: “Why do we update a mobile OS?” Write 3–4 answers on the board to compare on the third page.']),
    tag(quiz(['Қайталау: 3.5', 'Повторение: 3.5', 'Review: 3.5'], ['NFC бар алғашқы телефондардың бірі — Nokia 6131 NFC. Бүгін NFC не үшін ең көп қолданылады?', 'Один из первых телефонов с NFC — Nokia 6131 NFC. Для чего сегодня чаще всего используют NFC?', 'The Nokia 6131 NFC was one of the first NFC phones. What is NFC mostly used for today?'],
      [['Телефонмен төлеу', 'Оплата телефоном', 'Paying with the phone'], ['Фото түсіру', 'Фотосъёмка', 'Taking photos'], ['Музыка тыңдау', 'Слушать музыку', 'Playing music'], ['Экранды бұру', 'Поворот экрана', 'Rotating the screen']], 0,
      ['NFC — жақын қашықтықтағы байланыс; Apple Pay, Google Pay соған негізделген.', 'NFC — связь ближнего поля; на ней работают Apple Pay и Google Pay.', 'NFC is near-field communication; Apple Pay and Google Pay use it.']), 'warmup'),

    page(['1999–2006: телефон интернетке шығады', '1999–2006: телефон выходит в интернет', '1999–2006: the phone goes online'], [
      ['WAP (1999) — телефонға арналған алғашқы веб', 'WAP (1999) — первый веб для телефонов', 'WAP (1999): the first web for phones'],
      ['Symbian (2000) — алғашқы заманауи мобильді ОЖ', 'Symbian (2000) — первая современная мобильная ОС', 'Symbian (2000): the first modern mobile OS'],
      ['MP3, Bluetooth, MMS — телефон мультимедиаға айналды', 'MP3, Bluetooth, MMS — телефон стал мультимедийным', 'MP3, Bluetooth, MMS: the phone goes multimedia'],
      ['Opera Mini (2005) — телефонда толық сайттар', 'Opera Mini (2005) — полные сайты на телефоне', 'Opera Mini (2005): full websites on a phone'],
    ], {
      read: [`# Неге?

Жабдық — тек денесі. Телефонды пайдалы ететін — бағдарламалар. Бағдарламалық жасақтама да дәл сол алты кезеңмен дамыды (1-сурет).

# Қалай?

**Кнопкалы телефонның өсуі (1999–2002)**
- **WAP** (Wireless Application Protocol) технологиясы 1999 жылы **Nokia 7110**-да пайда болды: телефонда қарапайым интернет беттері ашылды. Сол телефонда сөзді болжап теретін **T9** әдісі де бар еді.
- **Sony CMD-J5** (2000) — **полифониялық әуендер**.
- **Symbian** (2000, Ericsson R380) — алғашқы **заманауи мобильді ОЖ**.
- **Samsung SPH-M100** (2000) — **MP3 ойнатқышы** бар алғашқы телефон (оқулықта SPH-M1000 және 2001 жыл деп қате жазылған).
- **Ericsson R520m** (2001) — **Bluetooth** бар алғашқы телефондардың бірі; **Sony Ericsson T68i** (2002) — суретті хабарлама **MMS**.

**Мобильді деректер төңкерісі (2003–2006)**
- **Nokia 3300** (2003) — шын әуендер (realtones).
- **Siemens SX1** (2003) — алғашқы **толықтырылған шындық** (AR) ойыны: камерадағы суретке масалар «ұшып шығатын».
- **Opera Mini** (2005) — телефонда **толық веб-шолу**.

# Мысал

WAP беті — қара-ақ мәтін мен сілтемелер. Opera Mini-де сол телефон кәдімгі сайтты аша алды: сервер бетті кішірейтіп, телефонға жеңіл нұсқасын жіберді.

# Жиі қате

Жабдықтың «алғашқысы» мен бағдарламаның «алғашқысын» шатастыру. Камера — жабдық (3.5), ал камерамен ойнайтын AR ойыны — бағдарлама (3.6).`,
        `# Зачем?

Оборудование — это только тело. Полезным телефон делают программы. Программное обеспечение развивалось по тем же шести периодам (рисунок 1).

# Как?

**Рост кнопочного телефона (1999–2002)**
- Технология **WAP** (Wireless Application Protocol) появилась в 1999 году в **Nokia 7110**: на телефоне открылись простые интернет-страницы. В этом же телефоне был предиктивный ввод **T9**.
- **Sony CMD-J5** (2000) — **полифонические мелодии**.
- **Symbian** (2000, Ericsson R380) — первая **современная мобильная ОС**.
- **Samsung SPH-M100** (2000) — первый телефон с **MP3-плеером** (в учебнике ошибочно SPH-M1000 и 2001 год).
- **Ericsson R520m** (2001) — один из первых телефонов с **Bluetooth**; **Sony Ericsson T68i** (2002) — сообщения с картинками **MMS**.

**Революция мобильных данных (2003–2006)**
- **Nokia 3300** (2003) — настоящие мелодии (realtones).
- **Siemens SX1** (2003) — первая игра с **дополненной реальностью** (AR): на изображении с камеры «летали» комары.
- **Opera Mini** (2005) — **полноценный веб** на телефоне.

# Пример

Страница WAP — чёрно-белый текст и ссылки. В Opera Mini тот же телефон открывал обычный сайт: сервер сжимал страницу и отправлял телефону лёгкую версию.

# Частая ошибка

Путать «первое» в оборудовании и в программах. Камера — оборудование (3.5), а AR-игра с камерой — программа (3.6).`,
        `# Why?

Hardware is only the body; software makes a phone useful. Software developed through the same six periods (figure 1).

# How?

**Growth of the feature phone (1999–2002)**
- **WAP** (Wireless Application Protocol) came in 1999 on the **Nokia 7110**: simple web pages opened on a phone. The same phone had **T9** predictive text.
- **Sony CMD-J5** (2000) — **polyphonic ringtones**.
- **Symbian** (2000, Ericsson R380) — the first **modern mobile OS**.
- **Samsung SPH-M100** (2000) — the first phone with an **MP3 player** (the textbook wrongly says SPH-M1000, 2001).
- **Ericsson R520m** (2001) — one of the first **Bluetooth** phones; **Sony Ericsson T68i** (2002) — **MMS** picture messages.

**Mobile data revolution (2003–2006)**
- **Nokia 3300** (2003) — realtones.
- **Siemens SX1** (2003) — the first **augmented reality** (AR) game: mosquitoes “flew” over the camera picture.
- **Opera Mini** (2005) — **full web browsing** on phones.

# Example

A WAP page was black-and-white text and links. With Opera Mini the same phone could open a normal website: a server shrank the page and sent a light version.

# Common mistake

Mixing up hardware and software “firsts”. A camera is hardware (3.5); an AR game using it is software (3.6).`],
      figs: [{ art: 'i11-sw-time-a', cap: ['Мобильді бағдарламалар 1999–2010', 'Мобильные программы 1999–2010', 'Mobile software 1999–2010'] }],
      notes: ['12 минут: үш бет және симуляция. Сұраңыз: «Symbian бүгін неге жоқ?» (Жауабы: 2007–2008 жылдары iPhone OS пен Android саусақпен басқаруға және қосымшалар дүкеніне негізделді; Symbian үлгермеді.) Жұппен: бір кезеңнің бағдарламалық жаңалығын жабдықтағы жаңалықпен байланыстырыңдар (мысалы, камера → AR ойын).',
        '12 минут: три страницы и симуляция. Спросите: «Почему Symbian сегодня нет?» (Ответ: в 2007–2008 iPhone OS и Android сделали ставку на управление пальцем и магазины приложений; Symbian не успел.) В парах: свяжите программную новинку периода с аппаратной (например, камера → AR-игра).',
        '12 minutes: three pages and the simulation. Ask: “Why is there no Symbian today?” (Answer: in 2007–2008 iPhone OS and Android bet on finger control and app stores; Symbian fell behind.) In pairs: link a software novelty to a hardware one (camera → AR game).'],
    }),
    page(['2007–2022: смартфон ОЖ-лары және қызметтер', '2007–2022: ОС смартфонов и сервисы', '2007–2022: smartphone OSes and services'], [
      ['2007–2008: iPhone OS, Android, қосымшалар дүкендері', '2007–2008: iPhone OS, Android, магазины приложений', '2007–2008: iPhone OS, Android, app stores'],
      ['2011: Siri, iCloud, бетті тану', '2011: Siri, iCloud, распознавание лица', '2011: Siri, iCloud, face recognition'],
      ['2014–2015: Apple Pay, Android Pay', '2014–2015: Apple Pay, Android Pay', '2014–2015: Apple Pay, Android Pay'],
      ['2017–2019: ЖИ чипі, AR навигация, 5G', '2017–2019: ИИ-чип, AR-навигация, 5G', '2017–2019: AI chips, AR navigation, 5G'],
    ], {
      read: [`# Неге?

2007 жылдан кейін телефонның мүмкіндігін жаңа жабдықтан гөрі жаңа бағдарламалар мен қызметтер көбірек анықтайды (1-сурет).

# Қалай?

**Смартфонға айналу (2007–2010)**
- **iPhone OS 1** (2007) — саусақпен басқаруға жасалған ОЖ.
- **Android 1.0** (2008), **Android Market** және **App Store** (2008) — қосымшаларды бір жерден орнату.
- **Google Voice Actions** (2010) — **дауыспен басқару**.

**Өмір серігі (2011–2014)**
- **Siri** (2011) — дауыстық көмекші; **iCloud** (2011) — бұлттық сақтау; **Google Drive** (2012).
- **Android 4.0** (2011) — **Face Unlock**, бетті тану арқылы ашу (оқулықта Symbian 3 деп жазылған).
- **Samsung Galaxy S5** (2014) — жүрек соғысын өлшейтін сенсор мен қосымша.
- **Apple Pay** — **2014 жылдың 20 қазанынан** бастап жұмыс істейді (оқулықта 2015 деп қате жазылған).

**Өлшем маңызды (2015–2018)**
- **Android Pay** (2015) — телефонмен төлеу.
- **Huawei Mate 10** (2017) — ЖИ есептеріне арналған **NPU** процессоры бар алғашқы телефондардың бірі.

**5G дәуірінің басы (2019–2022)**
- **Google Maps Live View** (2019) — **AR навигация**: камерадағы көшеге бағыттауыштар салынады.
- **5G** (2019) — қосымшалар жаңа жылдамдықты пайдалана бастады.

# Мысал

Үрдіс: телефон «ақылды көмекшіге» айналды. 2011 жылы Siri тек сұраққа жауап берді, ал бүгін NPU бар телефон суретті өзі өңдейді, сөзді аударады, мәтінді жинақтайды.

# Жиі қате

Оқулықтағы жылдарға тексерусіз сену. Apple Pay — 2014, MP3 телефоны — 2000. Фактіні компанияның өз сайтынан (мысалы, Apple Newsroom) тексер.`,
        `# Зачем?

После 2007 года возможности телефона определяют больше новые программы и сервисы, чем новое оборудование (рисунок 1).

# Как?

**Телефон умнеет (2007–2010)**
- **iPhone OS 1** (2007) — ОС, созданная для управления пальцем.
- **Android 1.0** (2008), **Android Market** и **App Store** (2008) — установка приложений из одного места.
- **Google Voice Actions** (2010) — **голосовое управление**.

**Спутник жизни (2011–2014)**
- **Siri** (2011) — голосовой помощник; **iCloud** (2011) — облачное хранилище; **Google Drive** (2012).
- **Android 4.0** (2011) — **Face Unlock**, разблокировка по лицу (в учебнике указан Symbian 3).
- **Samsung Galaxy S5** (2014) — датчик и приложение для измерения пульса.
- **Apple Pay** работает **с 20 октября 2014 года** (в учебнике ошибочно 2015).

**Размер имеет значение (2015–2018)**
- **Android Pay** (2015) — оплата телефоном.
- **Huawei Mate 10** (2017) — один из первых телефонов с процессором **NPU** для задач ИИ.

**Начало эры 5G (2019–2022)**
- **Google Maps Live View** (2019) — **AR-навигация**: стрелки рисуются поверх улицы на камере.
- **5G** (2019) — приложения начали использовать новую скорость.

# Пример

Тенденция: телефон стал «умным помощником». В 2011 году Siri только отвечала на вопросы, а сегодня телефон с NPU сам обрабатывает фото, переводит речь, кратко пересказывает текст.

# Частая ошибка

Верить годам из учебника без проверки. Apple Pay — 2014, MP3-телефон — 2000. Проверяй факт на сайте самой компании (например, Apple Newsroom).`,
        `# Why?

After 2007 new software and services shape what a phone can do more than new hardware (figure 1).

# How?

**Getting smarter (2007–2010)**
- **iPhone OS 1** (2007) — an OS made for fingers.
- **Android 1.0** (2008), **Android Market** and the **App Store** (2008) — apps from one place.
- **Google Voice Actions** (2010) — **voice control**.

**Life companion (2011–2014)**
- **Siri** (2011) — a voice assistant; **iCloud** (2011) — cloud storage; **Google Drive** (2012).
- **Android 4.0** (2011) — **Face Unlock**, unlocking by face (the textbook names Symbian 3).
- **Samsung Galaxy S5** (2014) — a heart rate sensor and app.
- **Apple Pay** has worked **since 20 October 2014** (the textbook wrongly says 2015).

**Size matters (2015–2018)**
- **Android Pay** (2015) — paying by phone.
- **Huawei Mate 10** (2017) — one of the first phones with an **NPU** for AI tasks.

**The beginning of the 5G era (2019–2022)**
- **Google Maps Live View** (2019) — **AR navigation**: arrows drawn over the street in the camera view.
- **5G** (2019) — apps began to use the new speed.

# Example

The trend: the phone became a “smart assistant”. In 2011 Siri only answered questions; today a phone with an NPU edits photos, translates speech and summarises text by itself.

# Common mistake

Trusting textbook years unchecked. Apple Pay is 2014; the MP3 phone is 2000. Check facts on the company’s own site (Apple Newsroom, for example).`],
      figs: [{ art: 'i11-sw-time-b', cap: ['Мобильді бағдарламалар 2011–2022', 'Мобильные программы 2011–2022', 'Mobile software 2011–2022'] }],
    }),
    page(['ОЖ-ны неге жаңартамыз; 4G және 5G', 'Зачем обновлять ОС; 4G и 5G', 'Why update the OS; 4G and 5G'], [
      ['Жаңарту — қауіпсіздік, мүмкіндік, түзету, үйлесімділік', 'Обновление — безопасность, функции, исправления, совместимость', 'Updates: security, features, fixes, compatibility'],
      ['Жаңартусыз ОЖ-ға қауіпсіздік түзетулері келмейді', 'ОС без обновлений не получает исправлений', 'An OS without updates gets no security fixes'],
      ['Уақыт = мегабит ÷ жылдамдық (Mbit/s)', 'Время = мегабиты ÷ скорость (Mbit/s)', 'Time = megabits ÷ speed (Mbit/s)'],
      ['1 байт = 8 бит, 1 GB = 1000 MB', '1 байт = 8 бит, 1 GB = 1000 MB', '1 byte = 8 bits, 1 GB = 1000 MB'],
    ], {
      read: [`# Неге?

Телефон «Жаңарту қолжетімді» деп жазғанда көбі «кейін» батырмасын басады. Бірақ жаңарту — тек жаңа сурет емес (1-сурет).

# Қалай?

**ОЖ-ны жаңартудың төрт себебі:**
- **қауіпсіздік** — шабуылдаушылар пайдаланатын «тесіктер» жабылады;
- **жаңа мүмкіндіктер** — жаңа қимылдар, камера режимдері, параметрлер;
- **түзетулер және жылдамдық** — қателер түзетіледі, аккумулятор ұзағырақ жұмыс істейді;
- **үйлесімділік** — жаңа қосымшалар ОЖ-ның жаңа нұсқасын талап етеді.

Жаңарту көбіне бірнеше гигабайт болады, сондықтан **желі жылдамдығы** маңызды. Жылдамдық **секундына мегабитпен** (Mbit/s), ал файл **байтпен** (MB, GB) өлшенеді. Есептеу ережесі (2-сурет):

уақыт (с) = көлем (GB) × 1000 × 8 ÷ жылдамдық (Mbit/s)

# Мысал

Оқулықтағы инфографика: 12 GB файл. 4G, 100 Mbit/s: 12 × 1000 × 8 = 96 000 Mbit; 96 000 ÷ 100 = 960 с = **16 минут** — инфографикамен сәйкес. 5G, 10 000 Mbit/s: 96 000 ÷ 10 000 = **9,6 с**. Инфографикада 11 секунд жазылған: шын желіде жылдамдық ең жоғары мәннен төмен болады, сондықтан нақты уақыт сәл ұзағырақ.

# Жиі қате

Байт пен битті шатастыру. 100 Mbit/s жылдамдық секундына 100 **мегабайт** емес, 100 ÷ 8 = 12,5 мегабайт жүктейді. Сегізге көбейтуді (не бөлуді) ұмытсаң, жауап 8 есе қате шығады.`,
        `# Зачем?

Когда телефон пишет «Доступно обновление», многие нажимают «позже». Но обновление — это не только новые картинки (рисунок 1).

# Как?

**Четыре причины обновлять ОС:**
- **безопасность** — закрываются «дыры», которыми пользуются злоумышленники;
- **новые функции** — новые жесты, режимы камеры, настройки;
- **исправления и скорость** — ошибки исправлены, аккумулятор держит дольше;
- **совместимость** — новым приложениям нужна новая версия ОС.

Обновление часто весит несколько гигабайт, поэтому важна **скорость сети**. Скорость меряют в **мегабитах в секунду** (Mbit/s), а файл — в **байтах** (MB, GB). Правило расчёта (рисунок 2):

время (с) = объём (GB) × 1000 × 8 ÷ скорость (Mbit/s)

# Пример

Инфографика из учебника: файл 12 GB. 4G, 100 Mbit/s: 12 × 1000 × 8 = 96 000 Mbit; 96 000 ÷ 100 = 960 с = **16 минут** — совпадает с инфографикой. 5G, 10 000 Mbit/s: 96 000 ÷ 10 000 = **9,6 с**. На инфографике 11 секунд: в реальной сети скорость ниже максимальной, поэтому время немного больше.

# Частая ошибка

Путать байты и биты. Скорость 100 Mbit/s — это не 100 **мегабайт** в секунду, а 100 ÷ 8 = 12,5 мегабайта. Если забыть умножить (или разделить) на 8, ответ будет в 8 раз неверным.`,
        `# Why?

When a phone says “Update available”, many people tap “later”. But an update is more than new pictures (figure 1).

# How?

**Four reasons to update the OS:**
- **security** — the “holes” attackers use get closed;
- **new features** — new gestures, camera modes, settings;
- **fixes and speed** — bugs fixed, the battery lasts longer;
- **compatibility** — new apps need a new OS version.

Updates are often several gigabytes, so **network speed** matters. Speed is in **megabits per second** (Mbit/s), files are in **bytes** (MB, GB). The rule (figure 2):

time (s) = size (GB) × 1000 × 8 ÷ speed (Mbit/s)

# Example

The textbook infographic: a 12 GB file. 4G at 100 Mbit/s: 12 × 1000 × 8 = 96,000 Mbit; 96,000 ÷ 100 = 960 s = **16 minutes** — matching the infographic. 5G at 10,000 Mbit/s: 96,000 ÷ 10,000 = **9.6 s**. The infographic says 11 seconds: real networks run below their top speed, so it takes a bit longer.

# Common mistake

Mixing up bytes and bits. 100 Mbit/s is not 100 **megabytes** a second but 100 ÷ 8 = 12.5 megabytes. Forget the 8 and the answer is 8 times wrong.`],
      figs: [{ art: 'i11-sw-update', cap: ['Мобильді ОЖ-ны жаңартудың төрт себебі', 'Четыре причины обновлять мобильную ОС', 'Four reasons to update a mobile OS'] }, { art: 'i11-speed', cap: ['12 GB файл 4G мен 5G арқылы', 'Файл 12 GB по 4G и 5G', 'A 12 GB file over 4G and 5G'] }],
    }),
    lab(['Симуляция: бағдарламалар жыл сайын', 'Симуляция: программы год за годом', 'Simulation: software year by year'], [
      ['«Қадам» бас: әр қадам бір кезеңді ашады.', 'Нажимай «Шаг»: каждый шаг открывает период.', 'Press “Step”: each step opens a period.'],
      ['2008 жылды таңда: қандай қосымшалар дүкені пайда болды?', 'Выбери 2008 год: какие магазины приложений появились?', 'Pick 2008: which app stores appeared?'],
      ['Apple Pay қай жылы шыққанын тап.', 'Найди год появления Apple Pay.', 'Find the year Apple Pay appeared.'],
    ], { kind: 'mobtime', mode: 'sw' }, ['Сұраңыз: «Оқулықта Apple Pay 2015 деп жазылған. Симуляцияда қай жыл?» (Жауабы: 2014 — Apple-дың 16.10.2014 баспасөз хабарламасы.) Талқылаңыз: оқулықта да қате болады, дереккөзді тексеру — ақпараттық сауаттылық. Жұппен: әр кезеңнен бір бағдарламаны таңдап, бүгінгі «мұрагерін» атаңдар (WAP → браузер, Symbian → Android).',
      'Спросите: «В учебнике Apple Pay — 2015. А в симуляции?» (Ответ: 2014 — пресс-релиз Apple от 16.10.2014.) Обсудите: в учебнике тоже бывают ошибки, проверка источника — это информационная грамотность. В парах: выберите по программе из каждого периода и назовите её сегодняшнего «наследника» (WAP → браузер, Symbian → Android).',
      'Ask: “The textbook says Apple Pay came in 2015. What does the simulation say?” (Answer: 2014 — Apple’s press release of 16 Oct 2014.) Discuss: textbooks make mistakes too; checking sources is information literacy. In pairs: pick one program per period and name today’s “heir” (WAP → browser, Symbian → Android).']),

    tag(walk(['Мысал: инфографиканы тексереміз', 'Пример: проверяем инфографику', 'Example: checking the infographic'],
      ['Оқулықтағы инфографика: «12 GB файлды 4G (100 Mbit/s) 16 минутта, 5G (10 000 Mbit/s) 11 секундта жүктейді.» Есептеп тексер.', 'Инфографика учебника: «Файл 12 GB по 4G (100 Mbit/s) скачается за 16 минут, по 5G (10 000 Mbit/s) — за 11 секунд». Проверь расчётом.', 'The textbook infographic: “A 12 GB file takes 16 minutes on 4G (100 Mbit/s) and 11 seconds on 5G (10,000 Mbit/s).” Check it.'],
      [['Мегабайтқа: 12 GB × 1000 = 12 000 MB.', 'В мегабайты: 12 GB × 1000 = 12 000 MB.', 'To megabytes: 12 GB × 1000 = 12,000 MB.'],
        ['Мегабитке: 12 000 × 8 = 96 000 Mbit.', 'В мегабиты: 12 000 × 8 = 96 000 Mbit.', 'To megabits: 12,000 × 8 = 96,000 Mbit.'],
        ['4G: 96 000 ÷ 100 = 960 с = 16 минут ✓', '4G: 96 000 ÷ 100 = 960 с = 16 минут ✓', '4G: 96,000 ÷ 100 = 960 s = 16 minutes ✓'],
        ['5G: 96 000 ÷ 10 000 = 9,6 с ≈ 10 с, ал инфографикада 11 с.', '5G: 96 000 ÷ 10 000 = 9,6 с ≈ 10 с, а в инфографике 11 с.', '5G: 96,000 ÷ 10,000 = 9.6 s ≈ 10 s, the infographic says 11 s.']],
      ['4G — дәл 16 минут. 5G — теорияда 9,6 с; 11 с — шын желідегі шығындар ескерілген шамамен мән. 5G бұл файлды 100 есе жылдам жүктейді.', '4G — ровно 16 минут. 5G — в теории 9,6 с; 11 с — примерное значение с учётом потерь в реальной сети. 5G качает этот файл в 100 раз быстрее.', '4G: exactly 16 minutes. 5G: 9.6 s in theory; 11 s is a rough real-network figure. 5G downloads the file 100 times faster.'],
      { art: 'i11-speed' }), 'example',
      ['6 минут. Алдымен сұраңыз: «16 минут пен 11 секунд — сенесің бе?» Қадамдарды тақтада шығарып, «Шешімі» батырмасымен ашыңыз. Сұраңыз: «Неге 8-ге көбейтеміз?» (Жауабы: файл байтпен, жылдамдық битпен өлшенеді.)',
        '6 минут. Сначала спросите: «16 минут и 11 секунд — верите?» Решите на доске, ответ откройте кнопкой «Решение». Спросите: «Почему умножаем на 8?» (Ответ: файл в байтах, скорость в битах.)',
        '6 minutes. First ask: “16 minutes and 11 seconds — do you believe it?” Solve on the board and reveal with “Solution”. Ask: “Why multiply by 8?” (Answer: files are in bytes, speeds in bits.)']),

    tag(levels(['Практика: жүктеу уақыты', 'Практика: время загрузки', 'Practice: download time'], ['Үш деңгей. 1 GB = 1000 MB, 1 байт = 8 бит. Жауапқа тек санды жаз. Астындағы симуляция есептеуге көмектеседі.', 'Три уровня. 1 GB = 1000 MB, 1 байт = 8 бит. В ответе только число. Симуляция ниже помогает считать.', 'Three levels. 1 GB = 1000 MB, 1 byte = 8 bits. Write only the number. The simulation below helps you count.'], [
      { title: ['4G, минутпен', '4G, в минутах', '4G, in minutes'], prompt: ['12 GB файл 4G арқылы 100 Mbit/s жылдамдықпен жүктеледі. Неше минут кетеді?', 'Файл 12 GB скачивается по 4G со скоростью 100 Mbit/s. Сколько минут это займёт?', 'A 12 GB file downloads over 4G at 100 Mbit/s. How many minutes does it take?'],
        accept: ['16'], why: same('12 × 1000 × 8 ÷ 100 = 960 s = 16 min') },
      { title: ['Жаңарту, секундпен', 'Обновление, в секундах', 'An update, in seconds'], prompt: ['ОЖ жаңартуы 2 GB. Желі жылдамдығы 50 Mbit/s. Жаңарту неше секундта жүктеледі?', 'Обновление ОС — 2 GB. Скорость сети 50 Mbit/s. За сколько секунд скачается обновление?', 'An OS update is 2 GB. The network runs at 50 Mbit/s. How many seconds does the download take?'],
        accept: ['320'], why: same('2 × 1000 × 8 ÷ 50 = 320 s') },
      { title: ['★ 5G қанша үнемдейді?', '★ Сколько экономит 5G?', '★ How much does 5G save?'], prompt: ['3 GB ойынды жүктейміз: 4G-да 40 Mbit/s, 5G-де 400 Mbit/s. 5G неше секунд үнемдейді?', 'Качаем игру 3 GB: по 4G 40 Mbit/s, по 5G 400 Mbit/s. Сколько секунд экономит 5G?', 'We download a 3 GB game: 40 Mbit/s on 4G, 400 Mbit/s on 5G. How many seconds does 5G save?'],
        accept: ['540'], why: same('3 × 1000 × 8 = 24 000 Mbit; 24 000 ÷ 40 = 600 s; 24 000 ÷ 400 = 60 s; 600 − 60 = 540') },
    ], { widget: { kind: 'netspeed', gb: 2 } }), 'practice', ['15 минут. Әр оқушы өз қарқынымен; симуляцияға өз сандарын енгізіп тексере алады. Ортасында 1 минут көзге сергіту. Жұппен: оқулықтағы Practice кестесі (кезең → бағдарламалық жаңалықтар).',
      '15 минут. Каждый в своём темпе; свои числа можно проверить в симуляции. В середине минута гимнастики для глаз. В парах: таблица Practice учебника (период → программные новинки).',
      '15 minutes. Each student at their own pace; they can check their numbers in the simulation. A one-minute eye break halfway. In pairs: the textbook Practice table (period → software novelties).']),

    tag(vquiz(['Тест 1: жылдар', 'Тест 1: годы', 'Test 1: years'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Apple Pay қай жылы іске қосылды?', 'В каком году запустили Apple Pay?', 'In which year did Apple Pay launch?'], o: [same('2014'), same('2015'), same('2011'), same('2008')], a: 0, why: ['Apple Pay — 2014 жылдың 20 қазаны (Apple Newsroom).', 'Apple Pay — 20 октября 2014 года (Apple Newsroom).', 'Apple Pay launched on 20 October 2014 (Apple Newsroom).'] },
      { q: ['App Store мен Android Market қай жылы ашылды?', 'В каком году открылись App Store и Android Market?', 'In which year did the App Store and Android Market open?'], o: [same('2008'), same('2005'), same('2011'), same('2014')], a: 0, why: same('2008') },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Сабақ басындағы «неге жаңартамыз?» жауаптарына оралыңыз.', '7 минут: три вопроса и итог. Вернитесь к ответам «зачем обновлять» из начала урока.', '7 minutes: three questions and the wrap-up. Return to the “why update” answers from the start.']),
    tag(vquiz(['Тест 2: бағдарламалар', 'Тест 2: программы', 'Test 2: software'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Телефондарда толық веб-шолуды қай браузер ашты (2005)?', 'Какой браузер открыл полный веб на телефонах (2005)?', 'Which browser brought full web browsing to phones (2005)?'], o: [same('Opera Mini'), same('Siri'), same('Symbian'), same('WAP')], a: 0, why: same('Opera Mini (2005).') },
      { q: ['Siri (2011) — бұл…', 'Siri (2011) — это…', 'Siri (2011) is…'], o: [['дауыстық көмекші', 'голосовой помощник', 'a voice assistant'], ['бұлттық сақтау', 'облачное хранилище', 'cloud storage'], ['төлем жүйесі', 'платёжная система', 'a payment system'], ['мобильді ОЖ', 'мобильная ОС', 'a mobile OS']], a: 0, why: ['Siri — Apple-дың дауыстық көмекшісі. Cortana — Microsoft-тікі (2014).', 'Siri — голосовой помощник Apple. Cortana — Microsoft (2014).', 'Siri is Apple’s voice assistant. Cortana is Microsoft’s (2014).'] },
    ]), 'check'),
    tag(vquiz(['Тест 3: жылдамдық', 'Тест 3: скорость', 'Test 3: speed'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['100 Mbit/s жылдамдық секундына неше мегабайт жүктейді?', 'Сколько мегабайт в секунду качает скорость 100 Mbit/s?', 'How many megabytes a second is 100 Mbit/s?'], o: [same('12.5'), same('100'), same('800'), same('1000')], a: 0, why: same('100 ÷ 8 = 12.5 MB/s') },
      { q: ['ОЖ-ны жаңартудың басты себебі қайсы?', 'Какая главная причина обновлять ОС?', 'What is the main reason to update the OS?'], o: [['Қауіпсіздік тесіктерін жабу', 'Закрыть дыры в безопасности', 'To close security holes'], ['Түсқағазды ауыстыру', 'Сменить обои', 'To change the wallpaper'], ['Жадты толтыру', 'Заполнить память', 'To fill up storage'], ['Экранды үлкейту', 'Увеличить экран', 'To make the screen bigger']], a: 0, why: ['Жаңартусыз ОЖ-ға қауіпсіздік түзетулері келмейді.', 'Без обновлений ОС не получает исправлений безопасности.', 'Without updates an OS gets no security fixes.'] },
    ]), 'check'),
    reflect(),
  ],
};
