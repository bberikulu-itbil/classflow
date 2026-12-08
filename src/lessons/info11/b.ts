// 3.2 Virtual machine applications: VirtualBox, VMware Workstation / Fusion, Parallels, QEMU, Hyper-V; creating a VM; RAM and dynamic vs fixed disks.
// Facts checked (2026): VMware Workstation Pro and Fusion Pro free for everyone since 11 Nov 2024 (Broadcom); QEMU runs on Linux, Windows and macOS
// (the textbook says Linux only); Hyper-V comes with Windows Pro / Enterprise / Education and Windows Server.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H2: LabLesson = {
  id: 'info11-hw-2',
  title: ['3.2 Виртуалды машина қолданбалары', '3.2 Приложения для виртуальных машин', '3.2 Virtual machine applications'],
  summary: ['Виртуалды машина жасайтын бағдарламалар: VirtualBox, VMware Workstation және Fusion, Parallels Desktop, QEMU, Hyper-V. VirtualBox-та алғашқы машинаны жасау: жад, динамикалық және тұрақты диск.',
    'Программы для создания виртуальных машин: VirtualBox, VMware Workstation и Fusion, Parallels Desktop, QEMU, Hyper-V. Первая машина в VirtualBox: память, динамический и фиксированный диск.',
    'Programs that make virtual machines: VirtualBox, VMware Workstation and Fusion, Parallels Desktop, QEMU, Hyper-V. A first machine in VirtualBox: memory, dynamic and fixed disks.'],
  objectives: [
    ['Виртуалды машина қолданбаларын хост ОЖ және бағасы бойынша салыстыру', 'Сравнивать приложения для ВМ по хостовой ОС и цене', 'Compare VM applications by host OS and price'],
    ['VirtualBox-та виртуалды машина жасау қадамдарын атау', 'Называть шаги создания ВМ в VirtualBox', 'Name the steps of creating a VM in VirtualBox'],
    ['Машинаға жад пен диск көлемін негіздеп таңдау', 'Обоснованно выбирать память и диск для машины', 'Choose a machine’s memory and disk with reasons'],
  ],
  terms: [
    ['VM application', 'Виртуалды машина қолданбасы — VM жасайтын және іске қосатын бағдарлама', 'Приложение для ВМ — программа, создающая и запускающая ВМ', 'A program that makes and runs VMs'],
    ['workstation', 'Жұмыс станциясы — қуатты жұмыс компьютері', 'Рабочая станция — мощный рабочий компьютер', 'A powerful work computer'],
    ['machine emulator', 'Машина эмуляторы — басқа процессорды бағдарламамен қайталайды', 'Эмулятор машины — программно повторяет другой процессор', 'Imitates a different processor in software'],
    ['allocated', 'Бөлінген — машинаға берілген жад не диск', 'Выделенный — память или диск, отданные машине', 'Memory or disk given to a machine'],
    ['dynamically allocated', 'Динамикалық диск — деректермен бірге өседі', 'Динамический диск — растёт вместе с данными', 'A disk file that grows with the data'],
  ],
  plan: plan11('3.2', ['Виртуалды машинаны, хост пен қонақ ОЖ-ны, гипервизор типтерін біледі (3.1).', 'Знают виртуальную машину, хостовую и гостевую ОС, типы гипервизоров (3.1).', 'They know VMs, host and guest OS and hypervisor types (3.1).'], {
    aim: ['Барлық оқушылар: кемінде үш VM қолданбасын атап, хост ОЖ-сын көрсетеді. Көпшілігі: VirtualBox-та машина жасау қадамдарын ретімен айтып, жад пен дискіні таңдайды. Кейбірі: хосттың ресурсына қарап, жадтың шегін есептейді (★).',
      'Все ученики: называют не менее трёх приложений для ВМ и их хостовую ОС. Большинство: по порядку называют шаги создания машины в VirtualBox и выбирают память и диск. Некоторые: рассчитывают предел памяти по ресурсам хоста (★).',
      'All students name at least three VM applications and their host OS. Most list the steps of creating a machine in VirtualBox in order and choose its memory and disk. Some work out the memory limit from the host’s resources (★).'],
    codes: ['11.1.1.1', '11.1.1.1', '11.1.1.1'],
    diff: ['L1: тек macOS-та жұмыс істейтін қолданба. L2: динамикалық дискінің хосттағы көлемі. L3 (★): жасыл аймақтағы ең көп жад. Мектеп компьютерінде VirtualBox болса, оқушылар шын машина жасай алады; болмаса — симуляцияда.',
      'L1: приложение только для macOS. L2: размер динамического диска на хосте. L3 (★): максимум памяти в зелёной зоне. Если в классе установлен VirtualBox, ученики создают настоящую машину; если нет — в симуляции.',
      'L1: the app that runs only on macOS. L2: the size of a dynamic disk on the host. L3 (★): the most memory in the green zone. With VirtualBox on the school computers students make a real machine; otherwise they use the simulation.'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: оқулықтағы Practice кестесі (әр қолданбаның 2 артықшылығы мен 2 кемшілігі) жұппен.',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: таблица Practice учебника (по 2 достоинства и недостатка каждого приложения) в парах.',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: the textbook Practice table (2 pros and 2 cons of each app) in pairs.'],
    d: [['Жоспарды оқып, 3.1 бойынша сұраққа жауап береді', 'Читает план и отвечает на вопрос по 3.1', 'Reads the plan and answers a question on 3.1'],
      ['Үш бетті оқиды; симуляцияда «New VM» терезесінен өтеді', 'Читает три страницы; проходит окно «New VM» в симуляции', 'Reads three pages; goes through the “New VM” window in the simulation'],
      ['Мұғаліммен бірге 8 GB компьютерге машинаның баптауын таңдайды', 'С учителем выбирает настройки машины для компьютера с 8 GB', 'With the teacher picks the settings of a machine for an 8 GB computer'],
      ['L1–L3 тапсырмаларын шешеді, жұппен Practice кестесін толтырады', 'Решает L1–L3, в парах заполняет таблицу Practice', 'Solves L1–L3 and fills the Practice table in pairs'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, 3.1-ді қысқа еске түсіреді', 'Показывает план, кратко напоминает 3.1', 'Shows the plan and briefly recalls 3.1'],
      ['Беттерді түсіндіреді; симуляцияда динамикалық пен тұрақты дискіні салыстырады', 'Объясняет страницы; в симуляции сравнивает динамический и фиксированный диск', 'Explains the pages; compares dynamic and fixed disks in the simulation'],
      ['Мысалды тақтада қадаммен шығарады', 'Решает пример на доске по шагам', 'Solves the example on the board step by step'],
      ['Пульттен бақылайды; жұптардың кестесін тексереді', 'Следит на пульте; проверяет таблицы пар', 'Watches the remote; checks the pairs’ tables'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.2 Виртуалды машина қолданбалары', '3.2 Приложения для виртуальных машин', '3.2 Virtual machine applications'], 'i11-vbox-steps'),
    today([
      ['Ең көп қолданылатын алты VM қолданбасы.', 'Шесть самых популярных приложений для ВМ.', 'The six most used VM applications.'],
      ['VirtualBox-та алғашқы машинаны жасау.', 'Первая машина в VirtualBox.', 'A first machine in VirtualBox.'],
      ['Жад пен диск: динамикалық және тұрақты.', 'Память и диск: динамический и фиксированный.', 'Memory and disk: dynamic and fixed.'],
      ['Симуляция: «New VM» терезесі.', 'Симуляция: окно «New VM».', 'Simulation: the “New VM” window.'],
    ], ['5 минут. Сұраңыз: «Виртуалды машина жасау үшін компьютерге не орнату керек?» (Жауабы: гипервизор — VM қолданбасы.) Бүгінгі сабақта соларды салыстырамыз.', '5 минут. Спросите: «Что нужно установить, чтобы создать виртуальную машину?» (Ответ: гипервизор — приложение для ВМ.) Сегодня их сравним.', '5 minutes. Ask: “What do you install to make a virtual machine?” (Answer: a hypervisor — a VM application.) Today we compare them.']),
    tag(quiz(['Қайталау: 3.1', 'Повторение: 3.1', 'Review: 3.1'], ['Ноутбукте Windows тұр, оған VirtualBox орнатылды. VirtualBox — қай тип гипервизор?', 'На ноутбуке Windows, в неё установили VirtualBox. Какого типа этот гипервизор?', 'A laptop runs Windows with VirtualBox installed. What type of hypervisor is VirtualBox?'],
      [same('1-тип / тип 1 / type 1'), same('2-тип / тип 2 / type 2'), ['Процесс VM', 'Процессная ВМ', 'A process VM'], ['Хост ОЖ', 'Хостовая ОС', 'A host OS']], 1,
      ['VirtualBox хост ОЖ-ға бағдарлама ретінде орнатылады — 2-тип (hosted).', 'VirtualBox ставится как программа в хостовую ОС — тип 2 (hosted).', 'VirtualBox installs as a program in a host OS — type 2 (hosted).']), 'warmup'),

    page(['Виртуалды машина қолданбалары', 'Приложения для виртуальных машин', 'Virtual machine applications'], [
      ['VirtualBox — тегін, Windows, Linux, macOS', 'VirtualBox — бесплатно, Windows, Linux, macOS', 'VirtualBox: free, on Windows, Linux, macOS'],
      ['VMware Workstation / Fusion — 2024 жылдан тегін', 'VMware Workstation / Fusion — бесплатно с 2024', 'VMware Workstation / Fusion: free since 2024'],
      ['Parallels — тек macOS, ақылы', 'Parallels — только macOS, платно', 'Parallels: macOS only, paid'],
      ['QEMU — эмулятор; Hyper-V — Windows ішінде', 'QEMU — эмулятор; Hyper-V — внутри Windows', 'QEMU is an emulator; Hyper-V comes with Windows'],
    ], {
      read: [`# Неге?

Виртуалды машина жасау үшін **виртуалды машина қолданбасы** (приложение для виртуальных машин, VM application) керек. Олар көп, әрқайсысы әртүрлі хост ОЖ-да жұмыс істейді және бағасы әртүрлі. Дұрыс таңдау компьютеріңе және мақсатыңа байланысты (1-сурет).

# Қалай?

- **Oracle VM VirtualBox** — тегін, Windows, Linux және macOS-та жұмыс істейді. Мектепке ең ыңғайлысы.
- **VMware Workstation Pro** (Windows, Linux) және **VMware Fusion Pro** (macOS) — бір компанияның екі өнімі, мүмкіндіктері ұқсас. 2024 жылдың 11 қарашасынан бастап барлығына **тегін**.
- **Parallels Desktop** — тек macOS-та жұмыс істейді, ақылы. Mac-та Windows-ты жылдам іске қосу үшін танымал.
- **QEMU** — тегін, ашық бастапқы кодты. Ол әрі гипервизор, әрі **машина эмуляторы** (эмулятор машины, machine emulator): басқа архитектуралы процессорды (мысалы, ARM-ды x86 компьютерде) бағдарламалық түрде қайталай алады. Linux, Windows және macOS-та жұмыс істейді.
- **Microsoft Hyper-V** — Windows-тың Pro, Enterprise, Education нұсқаларына және Windows Server-ге **кіріктірілген**, қосымша ақы алынбайды. Бұл — 1-тип гипервизор.

# Мысал

Мектеп компьютерлерінде Windows 11 Pro тұр. Оларда Hyper-V-ді қосуға немесе тегін VirtualBox орнатуға болады. Ал Mac-та Windows керек болса — Parallels Desktop (ақылы) немесе VMware Fusion (тегін).

# Жиі қате

Ескі кітаптағы мәліметке сену. Бағалар мен қолдау көрсетілетін ОЖ жиі өзгереді: мысалы, оқулықта QEMU «тек Linux-та» делінген, бірақ қазір ол Windows пен macOS-та да жұмыс істейді. Ақпаратты өндірушінің сайтынан тексер.`,
        `# Зачем?

Чтобы создать виртуальную машину, нужно **приложение для виртуальных машин** (VM application). Их много, они работают в разных хостовых ОС и стоят по-разному. Правильный выбор зависит от компьютера и задачи (рисунок 1).

# Как?

- **Oracle VM VirtualBox** — бесплатный, работает в Windows, Linux и macOS. Самый удобный для школы.
- **VMware Workstation Pro** (Windows, Linux) и **VMware Fusion Pro** (macOS) — два продукта одной компании с похожими возможностями. С 11 ноября 2024 года **бесплатны** для всех.
- **Parallels Desktop** — только для macOS, платный. Популярен, чтобы быстро запускать Windows на Mac.
- **QEMU** — бесплатный, с открытым исходным кодом. Это и гипервизор, и **эмулятор машины** (machine emulator): он программно повторяет процессор другой архитектуры (например, ARM на компьютере x86). Работает в Linux, Windows и macOS.
- **Microsoft Hyper-V** — **встроен** в Windows версий Pro, Enterprise, Education и в Windows Server, без доплаты. Это гипервизор типа 1.

# Пример

На школьных компьютерах Windows 11 Pro. На них можно включить Hyper-V или поставить бесплатный VirtualBox. А если Windows нужна на Mac — Parallels Desktop (платно) или VMware Fusion (бесплатно).

# Частая ошибка

Верить сведениям из старой книги. Цены и поддерживаемые ОС часто меняются: например, в учебнике сказано, что QEMU работает «только в Linux», а сейчас он работает и в Windows, и в macOS. Проверяй информацию на сайте разработчика.`,
        `# Why?

To make a virtual machine you need a **VM application**. There are many; they run on different host operating systems and cost different amounts. The right choice depends on your computer and your goal (figure 1).

# How?

- **Oracle VM VirtualBox** — free, runs on Windows, Linux and macOS. The handiest for a school.
- **VMware Workstation Pro** (Windows, Linux) and **VMware Fusion Pro** (macOS) — two products of one company with similar features. Since 11 November 2024 they are **free** for everyone.
- **Parallels Desktop** — macOS only, paid. Popular for running Windows fast on a Mac.
- **QEMU** — free and open source. It is both a hypervisor and a **machine emulator**: it can imitate a processor of another architecture in software (for example ARM on an x86 computer). It runs on Linux, Windows and macOS.
- **Microsoft Hyper-V** — **built into** Windows Pro, Enterprise and Education and Windows Server at no extra cost. It is a type 1 hypervisor.

# Example

The school computers run Windows 11 Pro. You can turn on Hyper-V or install the free VirtualBox. For Windows on a Mac: Parallels Desktop (paid) or VMware Fusion (free).

# Common mistake

Trusting an old book. Prices and supported systems change often: the textbook says QEMU runs “only on Linux”, but today it runs on Windows and macOS too. Check the developer’s website.`],
      figs: [{ art: 'i11-vm-apps', cap: ['Алты қолданба: хост ОЖ және бағасы (2026)', 'Шесть приложений: хостовая ОС и цена (2026)', 'Six applications: host OS and price (2026)'] }],
      notes: ['12 минут: үш бет және симуляция. Сұраңыз: «Үйдегі компьютерде Windows 11 Home тұр. Hyper-V бар ма?» (Жауабы: жоқ, Hyper-V тек Pro, Enterprise, Education-да. VirtualBox орнатуға болады.) Дереккөздер: VMware блогы, 11.11.2024; QEMU құжаттамасы.',
        '12 минут: три страницы и симуляция. Спросите: «Дома Windows 11 Home. Есть ли там Hyper-V?» (Ответ: нет, Hyper-V только в Pro, Enterprise, Education. Можно поставить VirtualBox.) Источники: блог VMware, 11.11.2024; документация QEMU.',
        '12 minutes: three pages and the simulation. Ask: “Home has Windows 11 Home. Is there Hyper-V?” (Answer: no, Hyper-V comes only with Pro, Enterprise, Education. Install VirtualBox instead.) Sources: VMware blog, 11 Nov 2024; QEMU documentation.'],
    }),
    page(['VirtualBox-та алғашқы машина', 'Первая машина в VirtualBox', 'A first machine in VirtualBox'], [
      ['Алдымен VirtualBox пен ОЖ-ның .iso файлы', 'Сначала VirtualBox и файл .iso с ОС', 'First VirtualBox and the OS .iso file'],
      ['Machine → New: аты, түрі, нұсқасы', 'Machine → New: имя, тип, версия', 'Machine → New: name, type, version'],
      ['Жад (MB) және виртуалды диск (VDI)', 'Память (MB) и виртуальный диск (VDI)', 'Memory (MB) and a virtual disk (VDI)'],
      ['Start → .iso → ОЖ-ны орнату', 'Start → .iso → установка ОС', 'Start → .iso → install the OS'],
    ], {
      read: [`# Неге?

Машина жасау — бірнеше минуттық жұмыс, бірақ қадамдарды шатастырсаң, машина іске қосылмайды немесе өте баяу жүреді. Қадамдарды ретімен үйренейік (1-сурет).

# Қалай?

1. **virtualbox.org** сайтынан өз ОЖ-ңа арналған VirtualBox-ты жүктеп, орнат.
2. **ubuntu.com** сайтынан Ubuntu-дың **.iso** файлын жүкте. Бұл — ОЖ орнатылатын «виртуалды диск».
3. VirtualBox-ты аш, **Machine → New** таңда.
4. **Name** — Ubuntu, **Type** — Linux, **Version** — Ubuntu (64-bit).
5. **Memory size** — машинаға берілетін жедел жад, мегабайтпен (MB). Жасыл аймақта қалдыр.
6. **Hard disk** — «Create a virtual hard disk now», түрі **VDI** (VirtualBox Disk Image), толтыру тәсілі **Dynamically allocated**.
7. Дискінің орны мен көлемін таңда, **Create** бас.
8. Машинаны таңдап, **Start** бас, .iso файлын көрсет.
9. **Install Ubuntu** таңдап, орнату нұсқауларын орында.

VirtualBox-тың жаңа нұсқаларында (7.x) бұл беттер бір терезеге біріктірілген, бірақ сұрақтары сол күйі.

# Мысал

Машина жасалды, бірақ әлі бос: ішінде ОЖ жоқ. Тек 8–9-қадамнан кейін ғана Ubuntu-дың жұмыс үстелі көрінеді. Орнатуға шамамен 10–20 минут кетеді.

# Жиі қате

Version-ды қате таңдау: 64-bit жүйеге «32-bit» деп белгілесең, орнату басталмайды. Тағы бір қате — .iso файлын көрсетпей Start басу: машина «No bootable medium» деп жазады.`,
        `# Зачем?

Создать машину — дело нескольких минут, но если перепутать шаги, машина не запустится или будет сильно тормозить. Разберём шаги по порядку (рисунок 1).

# Как?

1. Скачай с **virtualbox.org** VirtualBox для своей ОС и установи.
2. Скачай с **ubuntu.com** файл **.iso** Ubuntu. Это «виртуальный диск», с которого ставят ОС.
3. Открой VirtualBox, выбери **Machine → New**.
4. **Name** — Ubuntu, **Type** — Linux, **Version** — Ubuntu (64-bit).
5. **Memory size** — оперативная память машины в мегабайтах (MB). Оставайся в зелёной зоне.
6. **Hard disk** — «Create a virtual hard disk now», тип **VDI** (VirtualBox Disk Image), способ заполнения **Dynamically allocated**.
7. Выбери место и размер диска, нажми **Create**.
8. Выбери машину, нажми **Start** и укажи файл .iso.
9. Выбери **Install Ubuntu** и следуй шагам установки.

В новых версиях VirtualBox (7.x) эти страницы объединены в одно окно, но вопросы те же.

# Пример

Машина создана, но пока пустая: ОС внутри нет. Рабочий стол Ubuntu появится только после шагов 8–9. Установка занимает примерно 10–20 минут.

# Частая ошибка

Неверная Version: если для 64-битной системы выбрать «32-bit», установка не начнётся. Ещё ошибка — нажать Start, не указав .iso: машина напишет «No bootable medium».`,
        `# Why?

Making a machine takes minutes, but mix up the steps and it will not start or will be very slow. Let us learn the steps in order (figure 1).

# How?

1. Download VirtualBox for your OS from **virtualbox.org** and install it.
2. Download the Ubuntu **.iso** file from **ubuntu.com**. It is the “virtual disc” the OS is installed from.
3. Open VirtualBox and choose **Machine → New**.
4. **Name**: Ubuntu, **Type**: Linux, **Version**: Ubuntu (64-bit).
5. **Memory size**: the machine’s RAM in megabytes (MB). Stay in the green zone.
6. **Hard disk**: “Create a virtual hard disk now”, type **VDI** (VirtualBox Disk Image), storage **Dynamically allocated**.
7. Choose the disk location and size, press **Create**.
8. Select the machine, press **Start** and point to the .iso file.
9. Choose **Install Ubuntu** and follow the installer.

Newer VirtualBox versions (7.x) put these pages into one window, but the questions are the same.

# Example

The machine is made but still empty: there is no OS inside. Ubuntu’s desktop appears only after steps 8–9. Installing takes roughly 10–20 minutes.

# Common mistake

The wrong Version: mark a 64-bit system as “32-bit” and the install will not start. Another one is pressing Start without the .iso: the machine says “No bootable medium”.`],
      figs: [{ art: 'i11-vbox-steps', cap: ['VirtualBox-та машина жасаудың 8 қадамы', '8 шагов создания машины в VirtualBox', '8 steps to a machine in VirtualBox'] }],
    }),
    page(['Жад, диск және снапшот', 'Память, диск и снимок', 'Memory, disk and snapshots'], [
      ['Жад: хост жадының жартысынан аспа', 'Память: не больше половины памяти хоста', 'Memory: no more than half the host’s RAM'],
      ['Динамикалық диск деректермен бірге өседі', 'Динамический диск растёт вместе с данными', 'A dynamic disk grows with the data'],
      ['Тұрақты диск орынды бірден алады', 'Фиксированный диск сразу занимает место', 'A fixed disk takes its space at once'],
      ['Снапшот — машинаның сақталған күйі', 'Снимок — сохранённое состояние машины', 'A snapshot is a saved state of the machine'],
    ], {
      read: [`# Неге?

Машинаға тым көп жад берсең, хост компьютер қатып қалады. Тым аз берсең, қонақ ОЖ баяулайды. Диск те солай: оның түрі хосттың дискісінде қанша орын алатынын анықтайды.

# Қалай?

**Жад.** VirtualBox жүгірткіде жасыл, сарғыш және қызыл аймақтарды көрсетеді. Ереже: машинаға хост жадының **жартысынан** артық берме. 8 GB компьютерде — ең көбі 4096 MB.

**Виртуалды диск** — хост дискісіндегі бір үлкен файл (.vdi). Оның екі түрі бар (1-сурет):

- **Dynamically allocated** (динамикалық) — файл алдымен кішкентай, қонақ ОЖ деректер жазған сайын өседі, бірақ таңдалған көлемнен аспайды.
- **Fixed size** (тұрақты) — файл бірден толық көлемді алады, іші бос болса да. Жұмысы сәл жылдамырақ.

**Снапшот** (снимок, snapshot) — машинаның сол сәттегі күйін сақтау. Бір нәрсе бүлінсе, бір басумен сол күйге ораласың. Сондықтан виртуалды машиналарды қауіпсіз тексеруге, басқа ОЖ-ның бағдарламаларына, оқуға және серверлерге қолданады (2-сурет).

# Мысал

50 GB динамикалық диск жасадық. Ubuntu орнатылғаннан кейін файл шамамен 9 GB, тағы файлдар жазылса — 20 GB. Тұрақты диск болса, үш жағдайда да 50 GB.

# Жиі қате

Динамикалық диск «кішірейеді» деп ойлау. Қонақ ОЖ-да файлды өшірсең де, .vdi файлы өзі кішірейіп кетпейді: ол тек өседі.`,
        `# Зачем?

Дашь машине слишком много памяти — зависнет компьютер-хост. Слишком мало — будет тормозить гостевая ОС. С диском так же: от его типа зависит, сколько места он займёт на диске хоста.

# Как?

**Память.** VirtualBox показывает на ползунке зелёную, оранжевую и красную зоны. Правило: не давай машине больше **половины** памяти хоста. На компьютере с 8 GB — не больше 4096 MB.

**Виртуальный диск** — один большой файл (.vdi) на диске хоста. Есть два типа (рисунок 1):

- **Dynamically allocated** (динамический) — файл сначала маленький и растёт, когда гостевая ОС записывает данные, но не больше выбранного размера.
- **Fixed size** (фиксированный) — файл сразу занимает весь объём, даже пустой. Работает немного быстрее.

**Снимок** (snapshot) — сохранённое состояние машины на этот момент. Если что-то сломалось, одним щелчком возвращаешься к нему. Поэтому ВМ используют для безопасной проверки, программ другой ОС, учёбы и серверов (рисунок 2).

# Пример

Создали динамический диск на 50 GB. После установки Ubuntu файл занимает примерно 9 GB, после новых файлов — 20 GB. Фиксированный диск во всех трёх случаях — 50 GB.

# Частая ошибка

Думать, что динамический диск «уменьшается». Даже если удалить файлы в гостевой ОС, сам файл .vdi не сожмётся: он только растёт.`,
        `# Why?

Give a machine too much memory and the host freezes; too little and the guest OS crawls. The disk is similar: its type decides how much space it takes on the host’s disk.

# How?

**Memory.** VirtualBox shows green, orange and red zones on the slider. The rule: give a machine no more than **half** of the host’s RAM. On an 8 GB computer that is at most 4096 MB.

A **virtual disk** is one big file (.vdi) on the host’s disk. There are two kinds (figure 1):

- **Dynamically allocated** — the file starts small and grows as the guest OS writes data, but never beyond the chosen size.
- **Fixed size** — the file takes its full size at once, even when empty. It works a little faster.

A **snapshot** saves the machine’s state at that moment. If something breaks, one click takes you back. That is why VMs are used for safe testing, another OS’s programs, learning and servers (figure 2).

# Example

We made a 50 GB dynamic disk. After installing Ubuntu the file is about 9 GB; after more files, 20 GB. A fixed disk is 50 GB in all three cases.

# Common mistake

Thinking a dynamic disk “shrinks”. Delete files in the guest OS and the .vdi file stays as big: it only grows.`],
      figs: [{ art: 'i11-disk-modes', cap: ['Динамикалық диск өседі, тұрақты диск бірден толық', 'Динамический диск растёт, фиксированный сразу полный', 'A dynamic disk grows, a fixed one is full from the start'] },
        { art: 'i11-vm-uses', cap: ['Виртуалды машиналар не үшін керек', 'Зачем нужны виртуальные машины', 'What virtual machines are for'] }],
    }),
    lab(['Симуляция: жаңа виртуалды машина', 'Симуляция: новая виртуальная машина', 'Simulation: a new virtual machine'], [
      ['«Қадам» бас: «New VM» терезесінің беттерінен өт.', 'Нажимай «Шаг»: пройди страницы окна «New VM».', 'Press “Step”: go through the pages of the “New VM” window.'],
      ['Жадты өзгерт: қай кезде аймақ қызылға ауысады?', 'Двигай память: когда зона станет красной?', 'Move the memory: when does the zone turn red?'],
      ['Dynamic пен Fixed-ті ауыстырып, хост дискісін бақыла.', 'Переключай Dynamic и Fixed и следи за диском хоста.', 'Switch Dynamic and Fixed and watch the host disk.'],
    ], { kind: 'vmwizard', hostGb: 8, diskGb: 120 }, ['Сұраңыз: «8 GB компьютерде жасыл аймақ қай жерде бітеді?» (Жауабы: 4096 MB.) Сосын Fixed size таңдап, 4-қадамда хост дискісінен бірден 25 GB кеткенін көрсетіңіз. Жұппен: біреуі Dynamic, біреуі Fixed таңдап, 5-қадамдағы хост дискісін салыстырыңдар.',
      'Спросите: «Где кончается зелёная зона на компьютере с 8 GB?» (Ответ: 4096 MB.) Затем выберите Fixed size и покажите, что на шаге 4 с диска хоста сразу ушло 25 GB. В парах: один выбирает Dynamic, другой Fixed — сравните диск хоста на шаге 5.',
      'Ask: “Where does the green zone end on an 8 GB computer?” (Answer: 4096 MB.) Then choose Fixed size and show that 25 GB left the host disk at step 4. In pairs: one picks Dynamic, the other Fixed — compare the host disk at step 5.']),

    tag(walk(['Мысал: баптауды таңдау', 'Пример: выбираем настройки', 'Example: choosing the settings'],
      ['Компьютерде 8 GB жад және 120 GB бос диск. Ubuntu машинасын жасаймыз, дискіге 25 GB белгілейміз, Dynamically allocated. Машинаға ең көбі қанша жад беруге болады? Ubuntu орнатылғаннан кейін (9 GB) хост дискісінде қанша орын қалады?',
        'На компьютере 8 GB памяти и 120 GB свободного диска. Создаём машину Ubuntu, диск 25 GB, Dynamically allocated. Сколько памяти можно дать машине максимум? Сколько места останется на диске хоста после установки Ubuntu (9 GB)?',
        'A computer has 8 GB of RAM and 120 GB of free disk. We create an Ubuntu machine with a 25 GB disk, Dynamically allocated. What is the most memory we can give it? How much host disk is left after Ubuntu is installed (9 GB)?'],
      [['Хост жады: 8 GB = 8 × 1024 = 8192 MB.', 'Память хоста: 8 GB = 8 × 1024 = 8192 MB.', 'Host RAM: 8 GB = 8 × 1024 = 8192 MB.'],
        ['Жартысы: 8192 ÷ 2 = 4096 MB — жасыл аймақтың шегі.', 'Половина: 8192 ÷ 2 = 4096 MB — граница зелёной зоны.', 'Half: 8192 ÷ 2 = 4096 MB — the edge of the green zone.'],
        ['Динамикалық диск файлы = жазылған деректер = 9 GB.', 'Файл динамического диска = записанные данные = 9 GB.', 'The dynamic disk file = data written = 9 GB.'],
        ['Хост дискісінде қалады: 120 − 9 = 111 GB.', 'На диске хоста останется: 120 − 9 = 111 GB.', 'Host disk left: 120 − 9 = 111 GB.']],
      ['Жад — ең көбі 4096 MB, бос диск — 111 GB. Fixed size болса, 120 − 25 = 95 GB қалар еді.', 'Память — не больше 4096 MB, свободный диск — 111 GB. С Fixed size осталось бы 120 − 25 = 95 GB.', 'Memory: at most 4096 MB; free disk: 111 GB. With Fixed size it would be 120 − 25 = 95 GB.'],
      { art: 'i11-disk-modes' }), 'example',
      ['6 минут. Есептің алдында сұраңыз: «1 GB неше MB?» (VirtualBox жадты 1024-пен есептейді.) Мысалды тақтада шығарып, «Шешімі» батырмасымен ашыңыз. Соңында сұраңыз: «Fixed size-ті қашан таңдаймыз?» (Жауабы: диск орны жеткілікті және жылдамдық маңызды болса.)',
        '6 минут. Перед задачей спросите: «Сколько MB в 1 GB?» (VirtualBox считает память по 1024.) Решите на доске, ответ откройте кнопкой «Решение». В конце спросите: «Когда выбирать Fixed size?» (Ответ: если места хватает и важна скорость.)',
        '6 minutes. Before the problem ask: “How many MB are in 1 GB?” (VirtualBox counts memory in 1024s.) Solve it on the board and reveal it with “Solution”. At the end ask: “When do we pick Fixed size?” (Answer: when there is enough space and speed matters.)']),

    tag(levels(['Практика: VM қолданбалары', 'Практика: приложения для ВМ', 'Practice: VM applications'], ['Үш деңгей. Жауапты қысқа жаз: L1 — қолданбаның аты, L2 мен L3 — тек сан.', 'Три уровня. Пиши кратко: L1 — название приложения, L2 и L3 — только число.', 'Three levels. Short answers: L1 the app’s name, L2 and L3 only a number.'], [
      { title: ['Тек macOS', 'Только macOS', 'macOS only'], prompt: ['Суреттегі кестеден қара: қай қолданба тек macOS-та жұмыс істейді және ақылы? Атауын ағылшынша жаз.', 'Посмотри таблицу на рисунке: какое приложение работает только в macOS и платное? Напиши название по-английски.', 'Look at the table in the picture: which application runs only on macOS and is paid? Write its name.'],
        accept: ['parallels', 'parallels desktop'], why: same('Parallels Desktop: macOS only, paid.') },
      { title: ['Динамикалық диск', 'Динамический диск', 'A dynamic disk'], prompt: ['Машинаға 40 GB динамикалық диск (Dynamically allocated) жасалды. Қонақ ОЖ ішіне 15 GB деректер жазды. .vdi файлы хост дискісінде неше GB орын алады?', 'Для машины создан динамический диск на 40 GB. Гостевая ОС записала 15 GB данных. Сколько GB занимает файл .vdi на диске хоста?', 'A 40 GB dynamically allocated disk was made for a machine. The guest OS wrote 15 GB of data. How many GB does the .vdi file take on the host disk?'],
        accept: ['15', '15 gb', '15gb'], why: same('Dynamic: 15 GB (≤ 40 GB). Fixed → 40 GB.') },
      { title: ['★ Жасыл аймақ', '★ Зелёная зона', '★ The green zone'], prompt: ['Хост компьютерде 12 GB жад. Машинаға жасыл аймақтан шықпай (хост жадының жартысынан аспай) ең көбі неше мегабайт (MB) беруге болады? 1 GB = 1024 MB.', 'У компьютера-хоста 12 GB памяти. Сколько мегабайт (MB) максимум можно дать машине, не выходя из зелёной зоны (не больше половины памяти хоста)? 1 GB = 1024 MB.', 'The host has 12 GB of RAM. At most how many megabytes (MB) can a machine get without leaving the green zone (no more than half the host’s RAM)? 1 GB = 1024 MB.'],
        accept: ['6144', '6144 mb', '6144mb'], why: same('12 × 1024 = 12288 MB; 12288 ÷ 2 = 6144 MB') },
    ]), 'practice', ['15 минут. Әр оқушы өз қарқынымен. L3-те қиналса: «Алдымен 12 GB-ты мегабайтқа аудар». Ортасында 1 минут көзге сергіту. Жұппен: оқулықтағы Practice кестесі — алты қолданбаның әрқайсысына 2 артықшылық, 2 кемшілік.',
      '15 минут. Каждый в своём темпе. На L3: «Сначала переведи 12 GB в мегабайты». В середине минута гимнастики для глаз. В парах: таблица Practice учебника — по 2 достоинства и 2 недостатка для каждого из шести приложений.',
      '15 minutes. Each student at their own pace. On L3: “First turn 12 GB into megabytes.” A one-minute eye break halfway. In pairs: the textbook Practice table — 2 pros and 2 cons for each of the six apps.']),

    tag(vquiz(['Тест 1: қолданбалар', 'Тест 1: приложения', 'Test 1: applications'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Қай қолданба әрі гипервизор, әрі басқа процессордың эмуляторы?', 'Какое приложение — и гипервизор, и эмулятор другого процессора?', 'Which application is both a hypervisor and an emulator of another processor?'], o: [same('QEMU'), same('Parallels Desktop'), same('Hyper-V'), same('VMware Fusion')], a: 0, why: ['QEMU — машина эмуляторы: мысалы, ARM-ды x86-та қайталай алады.', 'QEMU — эмулятор машины: например, повторяет ARM на x86.', 'QEMU is a machine emulator: it can imitate ARM on x86, for example.'] },
      { q: ['Қай қолданба Windows Pro-ға кіріктірілген?', 'Какое приложение встроено в Windows Pro?', 'Which application is built into Windows Pro?'], o: [same('VirtualBox'), same('Hyper-V'), same('Parallels Desktop'), same('QEMU')], a: 1, why: ['Hyper-V Windows Pro, Enterprise, Education және Server-де бар.', 'Hyper-V есть в Windows Pro, Enterprise, Education и Server.', 'Hyper-V comes with Windows Pro, Enterprise, Education and Server.'] },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Нәтижені пульттен көріп, қате көп кеткен сұрақты талдаңыз.', '7 минут: три вопроса и итог. Посмотрите результаты на пульте и разберите вопрос с наибольшим числом ошибок.', '7 minutes: three questions and the wrap-up. Check the results and go over the hardest question.']),
    tag(vquiz(['Тест 2: машина жасау', 'Тест 2: создание машины', 'Test 2: making a machine'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Start басқанда «No bootable medium» шықты. Не ұмытылды?', 'При Start появилось «No bootable medium». Что забыли?', 'Start shows “No bootable medium”. What was forgotten?'], o: [['ОЖ-ның .iso файлын көрсету', 'Указать файл .iso с ОС', 'Pointing to the OS .iso file'], ['Машинаның атын жазу', 'Написать имя машины', 'Typing the machine’s name'], ['Интернетті қосу', 'Включить интернет', 'Turning the internet on'], ['Жадты азайту', 'Уменьшить память', 'Lowering the memory']], a: 0, why: ['Бос машинада жүктелетін ОЖ жоқ — .iso файлын көрсету керек.', 'В пустой машине нет загружаемой ОС — нужно указать .iso.', 'An empty machine has nothing to boot — point it to the .iso.'] },
      { q: ['VirtualBox-тың виртуалды дискісінің пішімі қалай аталады?', 'Как называется формат виртуального диска VirtualBox?', 'What is VirtualBox’s virtual disk format called?'], o: [same('ISO'), same('VDI'), same('JVM'), same('RAM')], a: 1, why: ['VDI — VirtualBox Disk Image. ISO — орнату дискісінің бейнесі.', 'VDI — VirtualBox Disk Image. ISO — образ установочного диска.', 'VDI is the VirtualBox Disk Image. ISO is an install disc image.'] },
    ]), 'check'),
    tag(vquiz(['Тест 3: диск түрлері', 'Тест 3: типы дисков', 'Test 3: disk types'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['30 GB тұрақты (Fixed size) диск жасалды, іші бос. Хосттан қанша орын кетті?', 'Создан фиксированный диск 30 GB, внутри пусто. Сколько места ушло с хоста?', 'A 30 GB fixed-size disk was made, still empty. How much host space is used?'], o: [same('0 GB'), same('30 GB'), same('15 GB'), same('60 GB')], a: 1, why: ['Тұрақты диск бүкіл көлемін бірден алады.', 'Фиксированный диск сразу занимает весь объём.', 'A fixed disk takes its whole size at once.'] },
      { q: ['30 GB динамикалық диск, іші бос. Хосттан шамамен қанша орын кетті?', 'Динамический диск 30 GB, внутри пусто. Сколько примерно ушло с хоста?', 'A 30 GB dynamic disk, still empty. About how much host space is used?'], o: [same('≈ 0 GB'), same('30 GB'), same('15 GB'), same('60 GB')], a: 0, why: ['Динамикалық диск деректер жазылғанда ғана өседі.', 'Динамический диск растёт только при записи данных.', 'A dynamic disk grows only when data is written.'] },
    ]), 'check'),
    reflect(),
  ],
};
