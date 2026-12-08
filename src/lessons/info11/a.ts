// 3.1 Virtual machine: host and guest OS, process VM and system VM, the hypervisor, type 1 and type 2, sharing RAM.
import { quiz, walk, type LabLesson } from '../sheetsLab/dsl';
import { EV, hwTitle, lab, levels, page, plan11, reflect, same, tag, today, vquiz } from './lib';

export const H1: LabLesson = {
  id: 'info11-hw-1',
  title: ['3.1 Виртуалды машина', '3.1 Виртуальная машина', '3.1 Virtual machine'],
  summary: ['Виртуалды машина — бір компьютердің ішіндегі бағдарламалық «компьютер». Хост және қонақ ОЖ, процесс және жүйелік виртуалды машина, гипервизор, 1-тип және 2-тип, жадты бөлу.',
    'Виртуальная машина — программный «компьютер» внутри другого компьютера. Хостовая и гостевая ОС, процессная и системная виртуальная машина, гипервизор, тип 1 и тип 2, разделение памяти.',
    'A virtual machine is a software “computer” inside another computer. Host and guest OS, process and system VMs, the hypervisor, type 1 and type 2, sharing memory.'],
  objectives: [
    ['Виртуалды машинаның не екенін және не үшін қолданылатынын түсіндіру', 'Объяснять, что такое виртуальная машина и зачем она нужна', 'Explain what a virtual machine is and what it is for'],
    ['Хост ОЖ мен қонақ ОЖ-ны, процесс және жүйелік виртуалды машинаны ажырату', 'Различать хостовую и гостевую ОС, процессную и системную ВМ', 'Tell the host OS from the guest OS, and a process VM from a system VM'],
    ['1-тип және 2-тип гипервизорды салыстыру, жадты виртуалды машиналарға бөлуді есептеу', 'Сравнивать гипервизоры типа 1 и 2, рассчитывать распределение памяти между ВМ', 'Compare type 1 and type 2 hypervisors and work out how RAM is shared between VMs'],
  ],
  terms: [
    ['virtual machine (VM)', 'Виртуалды машина — компьютерді бағдарламалық түрде қайталайтын жүйе', 'Виртуальная машина — программная копия компьютера', 'A computer made in software'],
    ['host OS', 'Хост ОЖ — компьютерде шын орнатылған операциялық жүйе', 'Хостовая ОС — ОС, реально установленная на компьютере', 'The operating system really installed on the computer'],
    ['guest OS', 'Қонақ ОЖ — виртуалды машинаның ішінде жұмыс істейтін ОЖ', 'Гостевая ОС — ОС внутри виртуальной машины', 'The operating system running inside a VM'],
    ['hypervisor', 'Гипервизор (VMM) — виртуалды машиналарды жасайтын және жабдықты бөлетін бағдарлама', 'Гипервизор (VMM) — программа, создающая ВМ и делящая оборудование', 'The program (VMM) that makes VMs and shares the hardware'],
    ['native (bare metal)', 'Жергілікті, 1-тип — гипервизор тікелей жабдыққа орнатылады', 'Родной, тип 1 — гипервизор ставится прямо на оборудование', 'Type 1: the hypervisor is installed straight on the hardware'],
  ],
  plan: plan11('3.1', ['Операциялық жүйенің міндетін, процессор, жедел жад (RAM) және диск ұғымдарын біледі.', 'Знают назначение операционной системы, процессор, оперативную память (RAM) и диск.', 'They know what an operating system does and what the CPU, RAM and disk are.'], {
    aim: ['Барлық оқушылар: виртуалды машинаның, хост және қонақ ОЖ-ның анықтамасын береді. Көпшілігі: 1-тип пен 2-тип гипервизорды сурет бойынша ажыратып, артықшылығын атайды. Кейбірі: бірнеше виртуалды машинаға жадты бөлу есебін шығарады (★).',
      'Все ученики: дают определение виртуальной машины, хостовой и гостевой ОС. Большинство: различают по схеме гипервизоры типа 1 и 2 и называют их достоинства. Некоторые: решают задачу о распределении памяти между несколькими ВМ (★).',
      'All students define a virtual machine, the host OS and the guest OS. Most tell a type 1 from a type 2 hypervisor on a diagram and name their strengths. Some solve a problem on sharing RAM between several VMs (★).'],
    codes: ['11.1.1.1', '11.1.1.1', '11.1.1.1'],
    diff: ['L1: гипервизордың типін анықтау. L2: 16 GB жадқа неше виртуалды машина сияды. L3 (★): екі машина іске қосылғаннан кейін қалған жад. Симуляцияда кез келген жад мөлшерін байқап көруге болады. Жұппен: бір оқушы 1-тип, екіншісі 2-тип артықшылықтарын жазады (оқулықтағы Activity).',
      'L1: определить тип гипервизора. L2: сколько ВМ поместится в 16 GB. L3 (★): сколько памяти останется после запуска двух машин. В симуляции можно попробовать любой объём памяти. В парах: один пишет достоинства типа 1, другой — типа 2 (Activity учебника).',
      'L1: name the hypervisor type. L2: how many VMs fit into 16 GB. L3 (★): how much RAM is left after two VMs start. Any amount of RAM can be tried in the simulation. In pairs: one writes the strengths of type 1, the other of type 2 (the textbook Activity).'],
    assess: ['Деңгейлі тапсырмалар: 1 + 2 + 3 ұпай (автоматты). Тест: 3 сұрақ, әрқайсысы 1 ұпай. Қалыптастырушы бағалау: «Хост ОЖ мен қонақ ОЖ-ның айырмасы неде?» (Literacy сұрағы).',
      'Уровневые задания: 1 + 2 + 3 балла (автоматически). Тест: 3 вопроса по 1 баллу. Формативное оценивание: «Чем хостовая ОС отличается от гостевой?» (вопрос Literacy).',
      'Level tasks: 1 + 2 + 3 points (automatic). Test: 3 questions, 1 point each. Formative check: “How is the host OS different from the guest OS?” (Literacy question).'],
    d: [['Сабақ жоспарын оқып, ОЖ туралы сұраққа жауап береді', 'Читает план урока и отвечает на вопрос об ОС', 'Reads the lesson plan and answers a question on the OS'],
      ['Үш бетті оқиды; симуляцияда типті ауыстырып, сұраныстың жолын қадаммен көреді, жадты бөледі', 'Читает три страницы; в симуляции меняет тип, проходит путь запроса по шагам, делит память', 'Reads three pages; in the simulation switches the type, steps through the request path and shares RAM'],
      ['Мұғаліммен бірге мектеп компьютерінің жадын виртуалды машиналарға бөледі', 'Вместе с учителем делит память школьного компьютера между ВМ', 'With the teacher shares the RAM of a school computer between VMs'],
      ['L1–L3 тапсырмаларын шешеді (★ — қалауы бойынша)', 'Решает L1–L3 (★ — по желанию)', 'Solves L1–L3 (★ optional)'],
      ['Үш сұрақты тест тапсырып, қорытынды жасайды', 'Проходит тест из трёх вопросов и подводит итог', 'Takes a three-question test and sums up']],
    t: [['Жоспарды көрсетеді, сұрақтың жауаптарын пульттен қарайды', 'Показывает план, смотрит ответы на пульте', 'Shows the plan and watches the answers'],
      ['Беттерді түсіндіреді; симуляцияда 2-типтегі артық қабатты көрсетеді', 'Объясняет страницы; в симуляции показывает лишний слой в типе 2', 'Explains the pages; shows the extra layer of type 2 in the simulation'],
      ['Есепті тақтада қадаммен шығарады', 'Решает задачу на доске по шагам', 'Solves the problem on the board step by step'],
      ['Пульттен бақылайды; қиналған оқушыға суретті нұсқайды', 'Следит на пульте; затрудняющемуся показывает рисунок', 'Watches the remote; points a stuck student to the picture'],
      ['Тест нәтижесін талдап, рефлексия өткізеді', 'Разбирает итоги теста, проводит рефлексию', 'Goes over the test and runs the reflection']],
    ev: EV,
  }),
  slides: [
    hwTitle(['3.1 Виртуалды машина', '3.1 Виртуальная машина', '3.1 Virtual machine'], 'i11-vm-idea'),
    today([
      ['Виртуалды машина деген не: хост және қонақ ОЖ.', 'Что такое виртуальная машина: хостовая и гостевая ОС.', 'What a VM is: the host and guest OS.'],
      ['Процесс VM және жүйелік VM: айырмасы неде.', 'Процессная и системная ВМ: в чём разница.', 'Process VM and system VM: the difference.'],
      ['Гипервизор: 1-тип және 2-тип.', 'Гипервизор: тип 1 и тип 2.', 'The hypervisor: type 1 and type 2.'],
      ['Симуляция: сұраныстың жолы және жадты бөлу.', 'Симуляция: путь запроса и деление памяти.', 'Simulation: the request path and sharing RAM.'],
    ], ['5 минут. Сұраңыз: «Бір компьютерде Windows-ты өшірмей, Linux-ты қалай іске қосуға болады?» Жауаптарды тыңдап, сабақтың соңында қайта оралыңыз.', '5 минут. Спросите: «Как запустить Linux на компьютере, не выключая Windows?» Выслушайте ответы и вернитесь к ним в конце урока.', '5 minutes. Ask: “How can you run Linux on a computer without shutting Windows down?” Listen and come back to the answers at the end.']),
    tag(quiz(['Қайталау: операциялық жүйе', 'Повторение: операционная система', 'Review: the operating system'], ['Операциялық жүйенің басты міндеті қайсы?', 'Какая главная задача операционной системы?', 'What is the main job of an operating system?'],
      [['Мәтінді әдемі пішімдеу', 'Красиво оформлять текст', 'Format text nicely'], ['Жабдықты басқарып, оны бағдарламаларға бөлу', 'Управлять оборудованием и делить его между программами', 'Manage the hardware and share it between programs'], ['Сайттарды іздеу', 'Искать сайты', 'Search for websites'], ['Вирустарды жасау', 'Создавать вирусы', 'Make viruses']], 1,
      ['ОЖ процессорды, жадты, дискіні басқарып, бағдарламаларға бөледі. Гипервизор дәл осыны бірнеше ОЖ үшін жасайды.', 'ОС управляет процессором, памятью, диском и делит их между программами. Гипервизор делает то же для нескольких ОС.', 'The OS manages the CPU, memory and disk and shares them between programs. A hypervisor does the same for several operating systems.']), 'warmup'),

    page(['Виртуалды машина: хост және қонақ', 'Виртуальная машина: хост и гость', 'A virtual machine: host and guest'], [
      ['Виртуалды машина — бағдарлама түріндегі компьютер', 'Виртуальная машина — компьютер в виде программы', 'A VM is a computer made of software'],
      ['Хост ОЖ — шын орнатылған, қонақ ОЖ — VM ішінде', 'Хостовая ОС — настоящая, гостевая — внутри ВМ', 'Host OS is the real one, guest OS runs inside the VM'],
      ['Бір компьютерде бірнеше VM болуы мүмкін', 'На одном компьютере может быть несколько ВМ', 'One computer can hold several VMs'],
      ['Шегі — жад пен дискінің көлемі', 'Предел — объём памяти и диска', 'The limit is the amount of RAM and disk'],
    ], {
      read: [`# Неге?

Мектепте бағдарламаны Linux-та тексеру керек, ал компьютерде Windows тұр. Екінші компьютер сатып алу қымбат, ал Windows-ты өшіріп, Linux орнату ұзақ әрі қауіпті. Шешімі — **виртуалды машина** (виртуальная машина, virtual machine, VM).

# Қалай?

Виртуалды машина — **бағдарламалық компьютер**. Ол кәдімгі бағдарлама сияқты іске қосылады, бірақ ішінде өз процессоры, жады, дискісі мен желі картасы бар сияқты көрінеді. Шын мәнінде бұлардың бәрі нақты компьютерден «қарызға» алынады (1-сурет).

- **Хост ОЖ** (host OS) — компьютерге шын орнатылған операциялық жүйе, мысалы Windows.
- **Қонақ ОЖ** (guest OS) — виртуалды машинаның ішінде жұмыс істейтін ОЖ, мысалы Ubuntu.

Қонақ ОЖ өзін бөлек компьютерде тұрмын деп «ойлайды». Оның ішінде бағдарлама орнатуға, файл жасауға, тіпті бүлдіруге болады, ал хост ОЖ зардап шекпейді.

# Мысал

16 GB жады бар ноутбукте Windows тұр. Оған VirtualBox орнатып, екі виртуалды машина жасаймыз: Ubuntu мен Windows 7. Үш ОЖ бір уақытта жұмыс істейді, әрқайсысы бөлек терезеде.

# Жиі қате

«Виртуалды машина компьютерді күштірек етеді» деп ойлау. Жоқ: виртуалды машиналар **бір ғана** жабдықты бөліседі. Жад пен диск жетпесе, машиналар баяулайды немесе мүлде іске қосылмайды.`,
        `# Зачем?

В школе нужно проверить программу в Linux, а на компьютере стоит Windows. Покупать второй компьютер дорого, а сносить Windows и ставить Linux долго и рискованно. Решение — **виртуальная машина** (virtual machine, VM).

# Как?

Виртуальная машина — это **программный компьютер**. Она запускается как обычная программа, но внутри выглядит так, будто у неё свой процессор, память, диск и сетевая карта. На самом деле всё это «одалживается» у настоящего компьютера (рисунок 1).

- **Хостовая ОС** (host OS) — операционная система, реально установленная на компьютере, например Windows.
- **Гостевая ОС** (guest OS) — ОС, работающая внутри виртуальной машины, например Ubuntu.

Гостевая ОС «думает», что стоит на отдельном компьютере. Внутри можно ставить программы, создавать файлы и даже всё сломать — хостовая ОС не пострадает.

# Пример

На ноутбуке с 16 GB памяти стоит Windows. Ставим VirtualBox и создаём две виртуальные машины: Ubuntu и Windows 7. Три ОС работают одновременно, каждая в своём окне.

# Частая ошибка

Думать, что виртуальная машина делает компьютер мощнее. Нет: все ВМ делят **одно и то же** оборудование. Если не хватит памяти или диска, машины будут тормозить или вовсе не запустятся.`,
        `# Why?

At school you need to test a program on Linux, but the computer runs Windows. A second computer is expensive, and wiping Windows to install Linux is slow and risky. The answer is a **virtual machine** (VM).

# How?

A virtual machine is a **computer made of software**. It starts like an ordinary program, yet inside it looks as if it had its own CPU, memory, disk and network card. In fact all of these are “borrowed” from the real computer (figure 1).

- The **host OS** is the operating system really installed on the computer, for example Windows.
- The **guest OS** runs inside the virtual machine, for example Ubuntu.

The guest OS “thinks” it is on a computer of its own. You can install programs inside it, create files, even break it — the host OS is not harmed.

# Example

A laptop with 16 GB of RAM runs Windows. We install VirtualBox and create two virtual machines: Ubuntu and Windows 7. Three operating systems run at the same time, each in its own window.

# Common mistake

Thinking a VM makes the computer more powerful. It does not: all VMs share **the same** hardware. When memory or disk runs out, the machines slow down or do not start at all.`],
      figs: [{ art: 'i11-vm-idea', cap: ['Бір жабдық, бір хост ОЖ, бірнеше қонақ ОЖ', 'Одно оборудование, одна хостовая ОС, несколько гостевых', 'One set of hardware, one host OS, several guest OSes'] }],
      notes: ['12 минут: үш бет және симуляция. Сұраңыз: «Виртуалды машинадағы вирус хост ОЖ-ға өте ме?» (Жауабы: әдетте жоқ — VM оқшауланған, сондықтан күдікті файлдарды сонда ашады.) Жұппен: 1 минутта бір-біріне хост пен қонақтың айырмасын түсіндіріңдер.',
        '12 минут: три страницы и симуляция. Спросите: «Перейдёт ли вирус из ВМ в хостовую ОС?» (Ответ: обычно нет — ВМ изолирована, поэтому подозрительные файлы открывают в ней.) В парах: за минуту объясните друг другу разницу хоста и гостя.',
        '12 minutes: three pages and the simulation. Ask: “Does a virus in a VM reach the host OS?” (Answer: usually not — a VM is isolated, which is why suspicious files are opened there.) In pairs: in one minute explain host versus guest to each other.'],
    }),
    page(['Процесс VM және жүйелік VM', 'Процессная и системная ВМ', 'Process VM and system VM'], [
      ['Процесс VM — бір бағдарламаға арналған', 'Процессная ВМ — для одной программы', 'A process VM serves one program'],
      ['Мысалы, Java бағдарламалары JVM-де жүреді', 'Например, программы на Java работают в JVM', 'For example, Java programs run in the JVM'],
      ['Жүйелік VM — тұтас компьютер, өз ОЖ-сымен', 'Системная ВМ — целый компьютер со своей ОС', 'A system VM is a whole computer with its own OS'],
    ], {
      read: [`# Неге?

«Виртуалды машина» сөзін екі түрлі мағынада естисің: Java бағдарламашысы да, сервер әкімшісі де оны қолданады. Бірақ олар әртүрлі нәрсені айтады. Виртуалды машиналар **екі үлкен топқа** бөлінеді (1-сурет).

# Қалай?

**Процесс виртуалды машинасы** (process VM) хост ОЖ-да кәдімгі қолданба ретінде жұмыс істейді және **бір ғана процесті** (бағдарламаны) қолдайды. Ол бағдарлама басталғанда іске қосылып, бағдарлама аяқталғанда жабылады. Оның міндеті — бағдарламаның кез келген ОЖ-да бірдей жұмыс істеуі.

Ең белгілі мысалы — **Java виртуалды машинасы (JVM)**. Java бағдарламасы бір рет компиляцияланып, Windows-та да, Linux-та да, macOS-та да JVM ішінде орындалады.

**Жүйелік виртуалды машина** (system VM) — тұтас компьютердің көшірмесі. Ішінде өз ОЖ-сы мен бағдарламалары бар. Нақты компьютердің ресурстарын бірнеше осындай машинаға **гипервизор** (hypervisor) немесе **виртуалды машина мониторы** (VMM) бөледі.

# Мысал

Minecraft: Java Edition ойынын іске қосқанда, компьютерде JVM процесі пайда болады — бұл процесс VM. Ал VirtualBox-та Ubuntu орнатсақ, бұл — жүйелік VM.

# Жиі қате

JVM-ді «ішінде Linux тұрған компьютер» деп ойлау. JVM-де қонақ ОЖ жоқ: ол тек бір бағдарламаны орындайды.`,
        `# Зачем?

Слово «виртуальная машина» используют и Java-программист, и администратор серверов, но имеют в виду разное. Виртуальные машины делят на **две большие группы** (рисунок 1).

# Как?

**Процессная виртуальная машина** (process VM) работает в хостовой ОС как обычное приложение и поддерживает **один процесс** (программу). Она запускается вместе с программой и закрывается, когда программа завершается. Её задача — чтобы программа одинаково работала в любой ОС.

Самый известный пример — **виртуальная машина Java (JVM)**. Программу на Java компилируют один раз, а выполняется она в JVM и в Windows, и в Linux, и в macOS.

**Системная виртуальная машина** (system VM) — копия целого компьютера. Внутри своя ОС и свои программы. Ресурсы настоящего компьютера между такими машинами делит **гипервизор** (hypervisor), или **монитор виртуальных машин** (VMM).

# Пример

Когда запускаешь Minecraft: Java Edition, на компьютере появляется процесс JVM — это процессная ВМ. А если установить Ubuntu в VirtualBox, это системная ВМ.

# Частая ошибка

Думать, что JVM — «компьютер, внутри которого стоит Linux». В JVM нет гостевой ОС: она выполняет только одну программу.`,
        `# Why?

Both a Java programmer and a server administrator say “virtual machine”, but they mean different things. Virtual machines fall into **two big groups** (figure 1).

# How?

A **process virtual machine** runs in the host OS as an ordinary application and supports **a single process** (program). It starts with the program and closes when the program ends. Its job is to make a program run the same on any OS.

The best-known example is the **Java Virtual Machine (JVM)**. A Java program is compiled once and runs inside the JVM on Windows, Linux and macOS alike.

A **system virtual machine** is a copy of a whole computer, with its own OS and programs inside. The real computer’s resources are shared between such machines by a **hypervisor**, also called a **virtual machine monitor** (VMM).

# Example

When you start Minecraft: Java Edition, a JVM process appears on the computer — that is a process VM. Installing Ubuntu in VirtualBox gives a system VM.

# Common mistake

Thinking the JVM is “a computer with Linux inside”. The JVM has no guest OS: it runs one program only.`],
      figs: [{ art: 'i11-vm-kinds', cap: ['Процесс VM бір бағдарламаны, жүйелік VM тұтас ОЖ-ны іске қосады', 'Процессная ВМ запускает одну программу, системная — целую ОС', 'A process VM runs one program, a system VM a whole OS'] }],
    }),
    page(['Гипервизордың екі типі', 'Два типа гипервизоров', 'Two types of hypervisors'], [
      ['1-тип (native, bare metal): жабдықтың үстінде', 'Тип 1 (native, bare metal): прямо на оборудовании', 'Type 1 (native, bare metal): right on the hardware'],
      ['2-тип (hosted): хост ОЖ-дағы бағдарлама', 'Тип 2 (hosted): программа в хостовой ОС', 'Type 2 (hosted): a program in a host OS'],
      ['1-тип жылдам, 2-тип орнатуға оңай', 'Тип 1 быстрее, тип 2 проще установить', 'Type 1 is faster, type 2 is easier to install'],
      ['Жад бөлінеді, көбеймейді', 'Память делится, а не умножается', 'RAM is shared, not multiplied'],
    ], {
      read: [`# Неге?

Гипервизорды қайда орнататынымыз оның жылдамдығы мен қолданылуын анықтайды. Сондықтан гипервизорлар **екі типке** бөлінеді (1-сурет).

# Қалай?

**1-тип гипервизор** (native, bare metal — «жалаңаш темір») тікелей компьютердің жабдығына орнатылады. Хост ОЖ **жоқ**: гипервизордың өзі жабдықты басқарады. Сондықтан ол жылдам және сенімді. Мысалдары: Microsoft Hyper-V, VMware ESXi. Олар көбіне серверлерде, деректер орталықтарында қолданылады.

**2-тип гипервизор** (hosted) — хост ОЖ-ға орнатылатын кәдімгі бағдарлама. Қонақ ОЖ-ның сұранысы жабдыққа жеткенше хост ОЖ арқылы өтеді — бұл **артық қабат**, сондықтан 2-тип сәл баяу. Есесіне оны кез келген ноутбукке оңай орнатуға болады. Мысалдары: VirtualBox, VMware Workstation.

**Жадты бөлу.** Әр виртуалды машинаға жадтың белгілі бір бөлігі беріледі. Хосттың өзіне де жад керек (2-сурет).

# Мысал

16 GB жады бар компьютер, 2-тип гипервизор. Хост ОЖ мен гипервизорға 4 GB керек. Әр машинаға 4 GB берсек: 4 + 4 + 4 = 12, тағы 4 GB бос қалады. Ал 6 GB-тан берсек: 4 + 6 + 6 = 16, үшінші машинаға орын жоқ.

# Жиі қате

Әр машинаға компьютердің бүкіл жадын беруге болады деп ойлау. Машиналарға берілген жадтың қосындысы хост жадынан аспауы керек.`,
        `# Зачем?

От того, куда установлен гипервизор, зависят его скорость и применение. Поэтому гипервизоры делят на **два типа** (рисунок 1).

# Как?

**Гипервизор типа 1** (native, bare metal — «голое железо») устанавливается прямо на оборудование компьютера. Хостовой ОС **нет**: оборудованием управляет сам гипервизор. Поэтому он быстрый и надёжный. Примеры: Microsoft Hyper-V, VMware ESXi. Их чаще используют на серверах и в дата-центрах.

**Гипервизор типа 2** (hosted) — обычная программа, установленная в хостовую ОС. Запрос гостевой ОС идёт к оборудованию через хостовую ОС — это **лишний слой**, поэтому тип 2 немного медленнее. Зато его легко поставить на любой ноутбук. Примеры: VirtualBox, VMware Workstation.

**Деление памяти.** Каждой виртуальной машине выделяется часть памяти. Самому хосту память тоже нужна (рисунок 2).

# Пример

Компьютер с 16 GB, гипервизор типа 2. Хостовой ОС и гипервизору нужно 4 GB. Если дать каждой машине по 4 GB: 4 + 4 + 4 = 12, свободно ещё 4 GB. А если по 6 GB: 4 + 6 + 6 = 16, третьей машине места нет.

# Частая ошибка

Думать, что каждой машине можно отдать всю память компьютера. Сумма памяти машин не должна превышать память хоста.`,
        `# Why?

Where a hypervisor is installed decides how fast it is and what it is used for. So hypervisors come in **two types** (figure 1).

# How?

A **type 1 hypervisor** (native, “bare metal”) is installed straight on the computer’s hardware. There is **no** host OS: the hypervisor itself controls the hardware, so it is fast and reliable. Examples: Microsoft Hyper-V, VMware ESXi. They are used mostly on servers and in data centres.

A **type 2 hypervisor** (hosted) is an ordinary program installed in a host OS. A guest’s request reaches the hardware through the host OS — an **extra layer**, so type 2 is a little slower. In return it is easy to install on any laptop. Examples: VirtualBox, VMware Workstation.

**Sharing RAM.** Every virtual machine gets its own part of the memory, and the host needs memory too (figure 2).

# Example

A computer with 16 GB and a type 2 hypervisor. The host OS and the hypervisor need 4 GB. Give each machine 4 GB: 4 + 4 + 4 = 12, and 4 GB stay free. Give them 6 GB each: 4 + 6 + 6 = 16, and there is no room for a third machine.

# Common mistake

Thinking each machine can get all the computer’s memory. The memory given to the machines must add up to no more than the host has.`],
      figs: [{ art: 'i11-hyper-types', cap: ['1-типте хост ОЖ жоқ, 2-типте бар', 'В типе 1 хостовой ОС нет, в типе 2 есть', 'Type 1 has no host OS, type 2 has one'] },
        { art: 'i11-ram-share', cap: ['Машиналарға берілген жад хост жадынан аспайды', 'Память машин не превышает память хоста', 'The machines’ memory never exceeds the host’s'] }],
      notes: ['Тарихтан: IBM 1972 жылы VM/370 жүйесін шығарды — алғашқы ресми виртуалды машина ОЖ-ларының бірі. Сұраңыз: «Деректер орталығы неге 1-типті таңдайды?» (Жауабы: артық қабат жоқ, жылдам әрі сенімді.)',
        'Из истории: IBM в 1972 году выпустила VM/370 — одну из первых официальных ОС виртуальных машин. Спросите: «Почему дата-центр выбирает тип 1?» (Ответ: нет лишнего слоя, быстрее и надёжнее.)',
        'History: in 1972 IBM released VM/370, one of the first official virtual machine operating systems. Ask: “Why does a data centre choose type 1?” (Answer: no extra layer, so it is faster and more reliable.)'],
    }),
    lab(['Симуляция: гипервизор қабаттары', 'Симуляция: слои гипервизора', 'Simulation: hypervisor layers'], [
      ['«Қадам» бас: 1-машинаның сұранысы дискіге қалай жетеді?', 'Нажимай «Шаг»: как запрос машины 1 доходит до диска?', 'Press “Step”: how does VM 1’s request reach the disk?'],
      ['1-тип пен 2-типті ауыстырып, қабаттарды сана.', 'Переключи тип 1 и тип 2 и посчитай слои.', 'Switch between type 1 and type 2 and count the layers.'],
      ['Машина қос, жадын өзгерт: қашан жад жетпей қалады?', 'Добавь машину, измени память: когда её не хватит?', 'Add a machine and change its RAM: when does memory run out?'],
    ], { kind: 'vmstack', type: 2 }, ['Сыныпқа тапсырма: «8 GB компьютерде, 2-тип, неше 2 GB-тық машина іске қосылады?» (Жауабы: (8 − 4) ÷ 2 = 2.) Симуляцияда 8 GB таңдап, тексеріңіз. Сосын 1-типке ауыстырып, тағы бір машина қосылатынын көрсетіңіз.',
      'Задание классу: «Компьютер 8 GB, тип 2 — сколько машин по 2 GB запустится?» (Ответ: (8 − 4) ÷ 2 = 2.) Выберите 8 GB в симуляции и проверьте. Затем переключите на тип 1 и покажите, что поместится ещё одна.',
      'Task for the class: “An 8 GB computer, type 2: how many 2 GB machines start?” (Answer: (8 − 4) ÷ 2 = 2.) Pick 8 GB in the simulation and check. Then switch to type 1 and show that one more fits.']),

    tag(walk(['Мысал: компьютер сыныбына виртуалды машиналар', 'Пример: виртуальные машины для компьютерного класса', 'Example: virtual machines for a computer lab'],
      ['Мектеп компьютерінде 32 GB жад, Windows және VirtualBox (2-тип). Хост ОЖ мен VirtualBox-қа 6 GB қалдырамыз. Сабаққа Ubuntu машиналары керек, әрқайсысына 4 GB. Неше машина іске қосылады және қанша жад бос қалады?',
        'На школьном компьютере 32 GB памяти, Windows и VirtualBox (тип 2). Хостовой ОС и VirtualBox оставляем 6 GB. Для урока нужны машины с Ubuntu, по 4 GB каждая. Сколько машин запустится и сколько памяти останется?',
        'A school computer has 32 GB of RAM, Windows and VirtualBox (type 2). We leave 6 GB for the host OS and VirtualBox. The lesson needs Ubuntu machines with 4 GB each. How many machines start, and how much RAM is left?'],
      [['Машиналарға қалатын жад: 32 − 6 = 26 GB.', 'Памяти для машин: 32 − 6 = 26 GB.', 'RAM for the machines: 32 − 6 = 26 GB.'],
        ['Неше машина: 26 ÷ 4 = 6,5 → бүтін бөлігі 6.', 'Сколько машин: 26 ÷ 4 = 6,5 → целая часть 6.', 'How many: 26 ÷ 4 = 6.5 → the whole part is 6.'],
        ['Бос қалады: 26 − 6 × 4 = 2 GB.', 'Останется: 26 − 6 × 4 = 2 GB.', 'Left over: 26 − 6 × 4 = 2 GB.'],
        ['Тексеру: 6 + 6 × 4 + 2 = 32 ✓', 'Проверка: 6 + 6 × 4 + 2 = 32 ✓', 'Check: 6 + 6 × 4 + 2 = 32 ✓']],
      ['6 машина, 2 GB бос қалады. Жетінші машина іске қосылмайды: оған 4 GB керек.', '6 машин, свободно 2 GB. Седьмая машина не запустится: ей нужно 4 GB.', '6 machines, 2 GB left. A seventh will not start: it needs 4 GB.'],
      { art: 'i11-ram-share' }), 'example',
      ['6 минут. Алдымен сыныптан болжам сұраңыз: «Сегіз машина сия ма?» Есепті тақтада қадаммен шығарып, «Шешімі» батырмасымен жауапты ашыңыз. Сұраңыз: «1-тип гипервизорға ауыссақ, не өзгереді?» (Жауабы: хостқа аз жад керек, тағы бір машина сиюы мүмкін.)',
        '6 минут. Сначала спросите прогноз: «Поместится ли восемь машин?» Решите задачу на доске по шагам, ответ откройте кнопкой «Решение». Спросите: «Что изменится с гипервизором типа 1?» (Ответ: хосту нужно меньше памяти, может поместиться ещё одна машина.)',
        '6 minutes. First ask for a guess: “Will eight machines fit?” Solve it on the board step by step and reveal the answer with “Solution”. Ask: “What changes with a type 1 hypervisor?” (Answer: the host needs less RAM, one more machine may fit.)']),

    tag(levels(['Практика: виртуалды машиналар', 'Практика: виртуальные машины', 'Practice: virtual machines'], ['Үш деңгей. Жауапқа тек санды жаз.', 'Три уровня. В ответе пиши только число.', 'Three levels. Write only the number.'], [
      { title: ['Гипервизордың типі', 'Тип гипервизора', 'Hypervisor type'], prompt: ['Серверге алдымен ешқандай ОЖ орнатылмаған, гипервизор тікелей жабдыққа орнатылды. Бұл қай тип? Санмен жаз: 1 немесе 2.', 'На сервер сначала не ставили никакую ОС, гипервизор установили прямо на оборудование. Это какой тип? Напиши число: 1 или 2.', 'No OS was installed on the server first; the hypervisor went straight onto the hardware. Which type is it? Write 1 or 2.'],
        accept: ['1', 'type 1', '1-тип', 'тип 1'], why: same('Хост ОЖ жоқ → 1-тип (native, bare metal).') },
      { title: ['Неше машина сияды?', 'Сколько машин поместится?', 'How many machines fit?'], prompt: ['Компьютерде 16 GB жад, 2-тип гипервизор. Хост ОЖ-ға 4 GB керек. Әр машинаға 3 GB. Ең көбі неше машина іске қосылады?', 'На компьютере 16 GB, гипервизор типа 2. Хостовой ОС нужно 4 GB. Каждой машине по 3 GB. Сколько машин запустится максимум?', 'A computer has 16 GB and a type 2 hypervisor. The host OS needs 4 GB. Each machine gets 3 GB. At most how many machines start?'],
        accept: ['4'], why: same('(16 − 4) ÷ 3 = 12 ÷ 3 = 4') },
      { title: ['★ Қанша жад қалады?', '★ Сколько памяти останется?', '★ How much RAM is left?'], prompt: ['32 GB жады бар компьютер, хост ОЖ-ға 6 GB. Екі машина жұмыс істеп тұр: 8 GB және 4 GB. Тағы 3 GB-тық машиналар қосамыз. Неше машина қосуға болады? Бос қалған жадпен бірге емес, тек машина санын жаз.', 'Компьютер с 32 GB, хостовой ОС нужно 6 GB. Уже работают две машины: 8 GB и 4 GB. Добавляем машины по 3 GB. Сколько ещё машин можно добавить? Напиши только число машин.', 'A 32 GB computer, the host OS needs 6 GB. Two machines already run: 8 GB and 4 GB. We add 3 GB machines. How many more can we add? Write only the number of machines.'],
        accept: ['4'], why: same('32 − 6 − 8 − 4 = 14; 14 ÷ 3 = 4 (2 GB қалады / остаётся / left)') },
    ]), 'practice', ['15 минут. Әр оқушы өз қарқынымен. L2-де қиналса, сұраңыз: «Алдымен хостқа неше гигабайт кетеді?» Ортасында 1 минут көзге сергіту. Жұппен: оқулықтағы Practice — процесс және жүйелік VM-нің 3 артықшылығы мен кемшілігін дәптерге жазыңдар.',
      '15 минут. Каждый в своём темпе. Если на L2 трудно, спросите: «Сколько гигабайт сначала уходит хосту?» В середине минута гимнастики для глаз. В парах: Practice учебника — по 3 достоинства и недостатка процессной и системной ВМ в тетрадь.',
      '15 minutes. Each student at their own pace. If L2 is hard, ask: “How many gigabytes go to the host first?” A one-minute eye break halfway. In pairs: the textbook Practice — 3 pros and 3 cons of process and system VMs in the notebook.']),

    tag(vquiz(['Тест 1: хост пен қонақ', 'Тест 1: хост и гость', 'Test 1: host and guest'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['Қонақ ОЖ (guest OS) деген не?', 'Что такое гостевая ОС?', 'What is a guest OS?'], o: [['Виртуалды машинаның ішіндегі ОЖ', 'ОС внутри виртуальной машины', 'The OS inside a virtual machine'], ['Компьютерге шын орнатылған ОЖ', 'ОС, реально установленная на компьютере', 'The OS really installed on the computer'], ['Гипервизордың басқа аты', 'Другое название гипервизора', 'Another name for the hypervisor'], ['Антивирус', 'Антивирус', 'An antivirus']], a: 0, why: ['Қонақ ОЖ виртуалды машинада, хост ОЖ шын компьютерде жұмыс істейді.', 'Гостевая ОС работает в ВМ, хостовая — на настоящем компьютере.', 'The guest OS runs in the VM, the host OS on the real computer.'] },
      { q: ['Хост ОЖ (host OS) деген не?', 'Что такое хостовая ОС?', 'What is a host OS?'], o: [['Виртуалды машинаның ішіндегі ОЖ', 'ОС внутри виртуальной машины', 'The OS inside a virtual machine'], ['Компьютерге шын орнатылған ОЖ', 'ОС, реально установленная на компьютере', 'The OS really installed on the computer'], ['Бұлттағы сервер', 'Сервер в облаке', 'A server in the cloud'], ['Java бағдарламасы', 'Программа на Java', 'A Java program']], a: 1, why: ['Хост ОЖ — компьютерде шын тұрған ОЖ, оның үстінде 2-тип гипервизор жұмыс істейді.', 'Хостовая ОС — настоящая ОС компьютера, на ней работает гипервизор типа 2.', 'The host OS is the computer’s real OS; a type 2 hypervisor runs on it.'] },
    ]), 'check', ['7 минут: үш сұрақ және қорытынды. Нәтижені пульттен көріп, ең көп қате кеткен сұрақты бірге талдаңыз.', '7 минут: три вопроса и итог. Посмотрите результаты на пульте, разберите вопрос с наибольшим числом ошибок.', '7 minutes: three questions and the wrap-up. Check the results on the remote and go over the question with the most mistakes.']),
    tag(vquiz(['Тест 2: процесс және жүйелік VM', 'Тест 2: процессная и системная ВМ', 'Test 2: process and system VM'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['JVM (Java виртуалды машинасы) — бұл…', 'JVM (виртуальная машина Java) — это…', 'The JVM (Java Virtual Machine) is…'], o: [['процесс VM: бір бағдарламаны орындайды', 'процессная ВМ: выполняет одну программу', 'a process VM: it runs one program'], ['жүйелік VM: ішінде Linux бар', 'системная ВМ: внутри Linux', 'a system VM with Linux inside'], ['1-тип гипервизор', 'гипервизор типа 1', 'a type 1 hypervisor'], ['хост ОЖ', 'хостовая ОС', 'a host OS']], a: 0, why: ['JVM бір Java бағдарламасымен бірге басталып, бірге аяқталады — процесс VM.', 'JVM запускается и завершается вместе с одной программой — процессная ВМ.', 'The JVM starts and ends with one Java program — a process VM.'] },
      { q: ['VirtualBox-та орнатылған Ubuntu — бұл…', 'Ubuntu, установленная в VirtualBox, — это…', 'Ubuntu installed in VirtualBox is…'], o: [['процесс VM', 'процессная ВМ', 'a process VM'], ['жүйелік VM', 'системная ВМ', 'a system VM'], ['хост ОЖ', 'хостовая ОС', 'the host OS'], ['1-тип гипервизор', 'гипервизор типа 1', 'a type 1 hypervisor']], a: 1, why: ['Ішінде тұтас ОЖ бар — жүйелік VM.', 'Внутри целая ОС — системная ВМ.', 'A whole OS inside — a system VM.'] },
    ]), 'check'),
    tag(vquiz(['Тест 3: гипервизор типтері', 'Тест 3: типы гипервизоров', 'Test 3: hypervisor types'], ['Дұрыс жауапты таңда.', 'Выбери верный ответ.', 'Choose the right answer.'], [
      { q: ['2-тип гипервизор неге 1-типтен баяу?', 'Почему гипервизор типа 2 медленнее типа 1?', 'Why is a type 2 hypervisor slower than type 1?'], o: [['Сұраныс хост ОЖ арқылы өтеді', 'Запрос идёт через хостовую ОС', 'Requests pass through the host OS'], ['Ол ақылы', 'Он платный', 'It costs money'], ['Оған интернет керек', 'Ему нужен интернет', 'It needs the internet'], ['Ол тек Linux-та жұмыс істейді', 'Работает только в Linux', 'It runs only on Linux']], a: 0, why: ['2-типте жабдық пен гипервизордың арасында хост ОЖ тұр — артық қабат.', 'В типе 2 между оборудованием и гипервизором стоит хостовая ОС — лишний слой.', 'In type 2 the host OS sits between the hardware and the hypervisor — an extra layer.'] },
      { q: ['Қайсысы 2-тип (hosted) гипервизор?', 'Какой гипервизор типа 2 (hosted)?', 'Which one is a type 2 (hosted) hypervisor?'], o: [['VMware ESXi', 'VMware ESXi', 'VMware ESXi'], ['VirtualBox', 'VirtualBox', 'VirtualBox'], ['BIOS', 'BIOS', 'BIOS'], ['JVM', 'JVM', 'JVM']], a: 1, why: ['VirtualBox Windows, Linux не macOS-ке бағдарлама ретінде орнатылады — 2-тип. ESXi — 1-тип.', 'VirtualBox ставится как программа в Windows, Linux или macOS — тип 2. ESXi — тип 1.', 'VirtualBox installs as a program on Windows, Linux or macOS — type 2. ESXi is type 1.'] },
    ]), 'check'),
    reflect(),
  ],
};
