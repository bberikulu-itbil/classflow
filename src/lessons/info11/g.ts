// Check yourself (БЖБ) of chapter 3 "Processing hardware": the textbook's 6 tasks + one calculation, 20 points. Every task has 3–4 variants
// (a student gets one per task, cf_exam_pick). The True / False task uses corrected facts (Apple Pay 2014, MP3 phone 2000, Siri not Cortana).
import { titleSlide, type LabLesson, type T } from '../sheetsLab/dsl';
import { xtask, type XVar } from '../info10/exam';
import { HW_EVENTS, dlSeconds } from '../../components/sims/hw';
import { SUBTITLE, same, vquiz, type Var } from './lib';

const VP: T = ['Өз нұсқаңдағы сұраққа жауап бер.', 'Ответь на вопрос своего варианта.', 'Answer the question of your variant.'];
const L = (i: number) => String.fromCharCode(65 + i);

/* 1. Give a definition */
const d1: Var[] = [
  { q: ['Виртуалды машина деген не?', 'Что такое виртуальная машина?', 'What is a virtual machine?'], o: [['Компьютерді бағдарламалық түрде қайталайтын жүйе', 'Программная копия компьютера', 'A computer made in software'], ['Компьютерге шын орнатылған ОЖ', 'ОС, реально установленная на компьютере', 'The OS really installed on the computer'], ['Сенсорлық экранның түрі', 'Тип сенсорного экрана', 'A kind of touchscreen'], ['Смартфонның процессоры', 'Процессор смартфона', 'A smartphone processor']], a: 0, why: ['VM — бағдарлама түріндегі компьютер.', 'ВМ — компьютер в виде программы.', 'A VM is a computer made of software.'] },
  { q: ['Хост ОЖ деген не?', 'Что такое хостовая ОС?', 'What is a host OS?'], o: [['VM ішіндегі ОЖ', 'ОС внутри ВМ', 'The OS inside a VM'], ['Компьютерге шын орнатылған ОЖ', 'ОС, реально установленная на компьютере', 'The OS really installed on the computer'], ['Гипервизордың 1-типі', 'Гипервизор типа 1', 'A type 1 hypervisor'], ['Java виртуалды машинасы', 'Виртуальная машина Java', 'The Java Virtual Machine']], a: 1, why: ['Хост ОЖ — шын компьютердегі ОЖ.', 'Хостовая ОС — ОС настоящего компьютера.', 'The host OS is the real computer’s OS.'] },
  { q: ['1-тип гипервизор деген не?', 'Что такое гипервизор типа 1?', 'What is a type 1 hypervisor?'], o: [['Хост ОЖ-ға орнатылатын бағдарлама', 'Программа, установленная в хостовую ОС', 'A program installed in a host OS'], ['Бір бағдарламаға арналған VM', 'ВМ для одной программы', 'A VM for one program'], ['Тікелей жабдыққа орнатылатын гипервизор', 'Гипервизор, установленный прямо на оборудование', 'A hypervisor installed straight on the hardware'], ['Қонақ ОЖ', 'Гостевая ОС', 'A guest OS']], a: 2, why: ['1-тип (native, bare metal) — хост ОЖ-сыз, жабдықтың үстінде.', 'Тип 1 (native, bare metal) — без хостовой ОС, прямо на оборудовании.', 'Type 1 (native, bare metal) runs on the hardware without a host OS.'] },
  { q: ['Процесс виртуалды машинасы деген не?', 'Что такое процессная виртуальная машина?', 'What is a process virtual machine?'], o: [['Тұтас компьютердің көшірмесі', 'Копия целого компьютера', 'A copy of a whole computer'], ['Хост ОЖ-дағы бір процесті қолдайтын қолданба', 'Приложение в хостовой ОС для одного процесса', 'An application in the host OS that supports one process'], ['Сервердегі 1-тип гипервизор', 'Гипервизор типа 1 на сервере', 'A type 1 hypervisor on a server'], ['Виртуалды диск файлы', 'Файл виртуального диска', 'A virtual disk file']], a: 1, why: ['Мысалы, JVM бір Java бағдарламасын орындайды.', 'Например, JVM выполняет одну программу на Java.', 'The JVM, for example, runs one Java program.'] },
];

/* 2. Complete the table: application → host OS and price (matching) */
const APPS: [string, T][] = [
  ['Oracle VirtualBox', same('Windows, Linux, macOS · free')], ['VMware Workstation Pro', same('Windows, Linux · free since 2024')], ['VMware Fusion Pro', same('macOS · free since 2024')],
  ['Parallels Desktop', same('macOS only · paid')], ['QEMU', same('Linux, Windows, macOS · also an emulator')], ['Microsoft Hyper-V', same('built into Windows Pro and Server')],
];
const match = (q: T, left: [string, T][], order: number[], why: (p: [string, T]) => string): XVar => {
  const right = order.map(k => left[k][1]); // the right column in a different order per variant
  return { q, match: { left: left.map(([a]) => same(a)), right }, accept: [left.map((_, i) => L(order.indexOf(i))).join('')], why: same(left.map(why).join('; ')) };
};
const QA: T = ['Қолданбаны оның хост ОЖ-сымен және бағасымен сәйкестендір.', 'Сопоставь приложение с его хостовой ОС и ценой.', 'Match each application with its host OS and price.'];
const m1: XVar[] = [[0, 1, 3, 5], [2, 3, 4, 0], [5, 4, 1, 2]].map((ids, i) => match(QA, ids.map(k => APPS[k]), [[2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0]][i], ([a, b]) => `${a} → ${b[0]}`));

/* 3. Fill in the blank (any of the three languages) */
const RES = ['resistive', 'резистивті', 'резистивтік', 'резистивный', 'резистивного'], CAP = ['capacitive', 'сыйымдылықты', 'сыйымдылық', 'ёмкостный', 'емкостный', 'ёмкостного', 'емкостного'], MB = ['motherboard', 'аналық плата', 'аналық тақта', 'материнская плата', 'материнская', 'mainboard'];
const f1: XVar[] = [
  { q: ['Бос орынды толтыр (бір сөз): «___ сенсорлық экран басуға сезімтал, яғни экранға басу күшіне сүйенеді.»', 'Заполни пропуск (одно слово): «___ сенсорный экран чувствителен к нажатию, то есть зависит от силы нажатия.»', 'Fill in the blank (one word): “A ___ touchscreen is pressure-sensitive, so it relies on the pressure you place on the screen.”'], accept: RES, why: same('resistive / резистивті / резистивный') },
  { q: ['Бос орынды толтыр (бір сөз): «___ сенсорлық экран экрандағы электростатикалық өрісті өзгерту үшін адам денесінің электр қасиетін пайдаланады.»', 'Заполни пропуск (одно слово): «___ сенсорный экран использует электрические свойства тела, чтобы изменить электростатическое поле экрана.»', 'Fill in the blank (one word): “A ___ touchscreen uses the electrical properties of the human body to change an electrostatic field on the screen.”'], accept: CAP, why: same('capacitive / сыйымдылықты / ёмкостный') },
  { q: ['Бос орынды толтыр: «___ — планшеттің барлық компоненттерін біріктіретін «қаңқа».»', 'Заполни пропуск: «___ — это «скелет», соединяющий все компоненты планшета.»', 'Fill in the blank: “The ___ is a “skeleton” that connects all the tablet’s components.”'], accept: MB, why: same('motherboard / аналық плата / материнская плата') },
];

/* 4. Answer the questions */
const a1: Var[] = [
  { q: ['Қайсысы SoC-тың құрамына КІРМЕЙДІ?', 'Что НЕ входит в SoC?', 'Which is NOT part of a SoC?'], o: [same('CPU'), same('GPU'), ['Модем', 'Модем', 'Modem'], ['Аккумулятор', 'Аккумулятор', 'Battery']], a: 3, why: ['Аккумулятор — бөлек компонент. SoC-та CPU, GPU, NPU, модем, ISP бар.', 'Аккумулятор — отдельный компонент. В SoC — CPU, GPU, NPU, модем, ISP.', 'The battery is separate; a SoC has the CPU, GPU, NPU, modem, ISP.'] },
  { q: ['Смартфон камерасының үш негізгі бөлігі:', 'Три главные части камеры смартфона:', 'The three main parts of a phone camera:'], o: [['сенсор, линза, сурет процессоры', 'сенсор, линза, процессор изображения', 'sensor, lens, image processor'], ['линза, гироскоп, модем', 'линза, гироскоп, модем', 'lens, gyroscope, modem'], ['сенсор, аккумулятор, NFC', 'сенсор, аккумулятор, NFC', 'sensor, battery, NFC'], ['GPU, RAM, ROM', 'GPU, RAM, ROM', 'GPU, RAM, ROM']], a: 0, why: ['Сенсор жарықты сезеді, линза жинайды, процессор фото жасайды.', 'Сенсор чувствует свет, линза собирает, процессор делает фото.', 'The sensor detects light, the lens focuses it, the processor makes the photo.'] },
  { q: ['Қайсысы смартфонның бес негізгі сенсорының бірі ЕМЕС?', 'Что НЕ входит в пять основных датчиков смартфона?', 'Which is NOT one of the five main smartphone sensors?'], o: [['Акселерометр', 'Акселерометр', 'Accelerometer'], ['Гироскоп', 'Гироскоп', 'Gyroscope'], ['Жақындық сенсоры', 'Датчик приближения', 'Proximity sensor'], ['Модем', 'Модем', 'Modem']], a: 3, why: ['Модем — байланыс құрылғысы, сенсор емес.', 'Модем — устройство связи, не датчик.', 'A modem is for networks, not a sensor.'] },
  { q: ['LCD мен OLED дисплейдің басты айырмасы:', 'Главное различие LCD и OLED:', 'The main difference between LCD and OLED:'], o: [['OLED-та әр пиксель өзі жарқырайды, LCD-ге артқы жарық керек', 'В OLED пиксель светится сам, LCD нужна подсветка', 'OLED pixels glow by themselves; LCD needs a backlight'], ['LCD тек ақ-қара', 'LCD только чёрно-белый', 'LCD is black and white only'], ['OLED-та пиксель жоқ', 'В OLED нет пикселей', 'OLED has no pixels'], ['Айырмасы жоқ', 'Разницы нет', 'No difference']], a: 0, why: ['LCD — артқы жарық + сұйық кристалдар; OLED — әр пиксель диод.', 'LCD — подсветка + жидкие кристаллы; OLED — каждый пиксель диод.', 'LCD: backlight + liquid crystals; OLED: each pixel is a diode.'] },
];

/* 5. Matching: phone → year (from the same data as the 3.5 simulation) */
const yr = (d: string) => HW_EVENTS.find(e => e.dev === d)!.y;
const QP: T = ['Телефонды оның шыққан жылымен сәйкестендір.', 'Сопоставь телефон с годом выхода.', 'Match each phone with its year.'];
const p1: XVar[] = [['Calypso C1250i', 'Fujitsu Arrows NX F-04G', 'Kyocera VP-210', 'Vivo NEX'], ['Motorola Atrix', 'Siemens SL45', 'Sharp Aquos S2', 'LG Prada'], ['Kyocera VP-210', 'LG Prada', 'Fujitsu Arrows NX F-04G', 'Sharp Aquos S2']]
  .map((ph, i) => match(QP, ph.map(p => [p, same(String(yr(p)))]), [[1, 3, 0, 2], [2, 0, 3, 1], [3, 1, 2, 0]][i], ([a, b]) => `${a} → ${b[0]}`));

/* 6. True or false: one true statement among three false ones */
const S = (kk: string, ru: string, en: string): T => [kk, ru, en];
const TRUE: T[] = [S('Android Market 2008 жылы ашылды.', 'Android Market открылся в 2008 году.', 'Android Market was released in 2008.'), S('Android Pay 2015 жылы шықты.', 'Android Pay вышел в 2015 году.', 'Android Pay was released in 2015.'),
  S('Apple Pay 2014 жылы іске қосылды.', 'Apple Pay запустили в 2014 году.', 'Apple Pay launched in 2014.'), S('iPhone OS 1 2007 жылы шықты.', 'iPhone OS 1 вышла в 2007 году.', 'iPhone OS 1 was released in 2007.')];
const FALSE: T[] = [S('Apple 2011 жылы Cortana көмекшісін ұсынды.', 'Apple в 2011 году представила помощника Cortana.', 'Apple introduced Cortana in 2011.'), S('Сөзді болжап теру алғаш Sony CMD-J5-та болды.', 'Предиктивный ввод впервые был на Sony CMD-J5.', 'Predictive text was first used on the Sony CMD-J5.'),
  S('Алғашқы AR ойыны Nokia 3300-де шықты.', 'Первая AR-игра вышла на Nokia 3300.', 'The first AR game came out on the Nokia 3300.'), S('Apple Pay 2015 жылы іске қосылды.', 'Apple Pay запустили в 2015 году.', 'Apple Pay launched in 2015.'), S('iPhone OS 1 2008 жылы шықты.', 'iPhone OS 1 вышла в 2008 году.', 'iPhone OS 1 was released in 2008.'), S('Google Drive 2005 жылы ашылды.', 'Google Drive открылся в 2005 году.', 'Google Drive opened in 2005.')];
const tf: Var[] = [[0, [0, 1, 4]], [1, [3, 2, 5]], [2, [0, 3, 1]], [3, [4, 5, 2]]].map(([t, fs], i) => {
  const o = (fs as number[]).map(k => FALSE[k]); o.splice(i, 0, TRUE[t as number]);
  return { q: ['Қай тұжырым ДҰРЫС?', 'Какое утверждение ВЕРНО?', 'Which statement is TRUE?'], o, a: i, why: ['Cortana — Microsoft (2014); Siri — Apple (2011). AR ойыны — Siemens SX1 (2003). Apple Pay — 2014. iPhone OS 1 — 2007. Google Drive — 2012.', 'Cortana — Microsoft (2014); Siri — Apple (2011). AR-игра — Siemens SX1 (2003). Apple Pay — 2014. iPhone OS 1 — 2007. Google Drive — 2012.', 'Cortana is Microsoft’s (2014); Siri is Apple’s (2011). The AR game was on the Siemens SX1 (2003). Apple Pay is 2014, iPhone OS 1 is 2007, Google Drive is 2012.'] };
});

/* 7. Calculation: download time in seconds */
const c1: XVar[] = ([[3, 60], [4, 40], [1.5, 25], [6, 150]] as const).map(([gb, s]) => ({
  q: [`ОЖ жаңартуы ${gb} GB, желі жылдамдығы ${s} Mbit/s. Жаңарту неше секундта жүктеледі? (1 GB = 1000 MB, 1 байт = 8 бит)`, `Обновление ОС — ${gb} GB, скорость сети ${s} Mbit/s. За сколько секунд скачается обновление? (1 GB = 1000 MB, 1 байт = 8 бит)`, `An OS update is ${gb} GB and the network runs at ${s} Mbit/s. How many seconds does it take? (1 GB = 1000 MB, 1 byte = 8 bits)`],
  accept: [String(dlSeconds(gb, s))], why: same(`${gb} × 1000 × 8 ÷ ${s} = ${dlSeconds(gb, s)} s`) }));

export const H7: LabLesson = {
  id: 'info11-hw-7', exam: true,
  title: ['3.7 БЖБ: Processing hardware', '3.7 СОР: Processing hardware', '3.7 Summative test: Processing hardware'],
  summary: ['3-тарау бойынша жиынтық бағалау (Check yourself): 7 тапсырма, 20 балл. Әр тапсырманың 3–4 нұсқасы бар.', 'Суммативное оценивание по главе 3 (Check yourself): 7 заданий, 20 баллов. У каждого задания 3–4 варианта.', 'Summative assessment of chapter 3 (Check yourself): 7 tasks, 20 points; each task has 3–4 variants.'],
  objectives: [['Виртуалды машиналар, планшет пен смартфон компоненттері және мобильді құрылғылардың дамуы бойынша білімін бағалау', 'Оценить знания о виртуальных машинах, компонентах планшета и смартфона и развитии мобильных устройств', 'Assess virtual machines, tablet and smartphone components and mobile development']],
  terms: [
    ['БЖБ', 'Бөлім бойынша жиынтық бағалау', 'Суммативное оценивание за раздел', 'Summative assessment of a unit'],
    ['hypervisor', 'Гипервизор', 'Гипервизор', 'Hypervisor'],
    ['SoC', 'Бір чиптегі жүйе', 'Система на кристалле', 'System on a chip'],
  ],
  slides: [
    titleSlide(['3.7 БЖБ: Processing hardware', '3.7 СОР: Processing hardware', '3.7 Summative test: Processing hardware'], SUBTITLE),
    vquiz(['1. Анықтама (2 балл)', '1. Определение (2 балла)', '1. Definition (2 points)'], VP, d1, 2),
    xtask(['2. Кестені толтыр · VM қолданбалары (4 балл)', '2. Заполни таблицу · приложения ВМ (4 балла)', '2. Complete the table · VM applications (4 points)'], 4, m1, { partial: true }),
    xtask(['3. Бос орынды толтыр (3 балл)', '3. Заполни пропуск (3 балла)', '3. Fill in the blank (3 points)'], 3, f1),
    vquiz(['4. Сұраққа жауап бер (2 балл)', '4. Ответь на вопрос (2 балла)', '4. Answer the question (2 points)'], VP, a1, 2),
    xtask(['5. Сәйкестендіру · телефон және жыл (4 балл)', '5. Сопоставление · телефон и год (4 балла)', '5. Matching · phone and year (4 points)'], 4, p1, { partial: true }),
    vquiz(['6. Дұрыс па, қате ме? (2 балл)', '6. Верно или неверно? (2 балла)', '6. True or false? (2 points)'], VP, tf, 2),
    xtask(['7. Есеп · жүктеу уақыты (3 балл)', '7. Задача · время загрузки (3 балла)', '7. Problem · download time (3 points)'], 3, c1),
  ],
};
