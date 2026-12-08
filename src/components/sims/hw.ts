// Logic of the Informatics 11 chapter 3 simulations (virtual machines, touchscreens, phone sensors, mobile trends).
// Pure functions, checked by replica/unit/hw.test.mjs.

/** Layers a request of a guest program passes through, top to bottom. */
export const vmPath = (type: 1 | 2) => (type === 1 ? ['app', 'guest', 'hyper', 'hw'] : ['app', 'guest', 'hyper', 'host', 'hw']);
/** RAM the host keeps for itself (GB): the hypervisor alone (type 1) or the host OS with the hypervisor app (type 2). */
export const hostKeeps = (type: 1 | 2) => (type === 1 ? 1 : 4);
/** RAM left (GB) after the host part and every VM; negative = the last VM will not start. */
export const ramLeft = (total: number, type: 1 | 2, vms: number[]) => total - hostKeeps(type) - vms.reduce((a, b) => a + b, 0);

/** VirtualBox-like memory zone: up to half of the host RAM is safe, up to 3/4 risky, above that the host starves. */
export const ramZone = (mb: number, hostMb: number): 'ok' | 'warn' | 'bad' => (mb <= hostMb / 2 ? 'ok' : mb <= (hostMb * 3) / 4 ? 'warn' : 'bad');
/** Space a virtual disk file takes on the host (GB): a fixed disk takes all of its size at once, a dynamic one grows with the data written. */
export const diskOnHost = (mode: 'dynamic' | 'fixed', size: number, used: number) => (mode === 'fixed' ? size : Math.min(size, used));

export type Screen = 'resistive' | 'capacitive';
export type Obj = 'finger' | 'glove' | 'stylus' | 'cstylus';
/** Does the touch register? Resistive needs a press hard enough to bend the film; capacitive needs something that conducts. */
export const touches = (s: Screen, o: Obj, press: number) => (s === 'resistive' ? press >= 0.4 : o === 'finger' || o === 'cstylus');

/** Phone sensors from the scene: tilt (°, 0 = flat), turning speed (°/s), distance to the face (cm), light (lux), heading (°). */
export const sense = (x: { tilt: number; turn: number; near: number; lux: number; head: number }) => {
  const r = (x.tilt * Math.PI) / 180, g = 9.8;
  return {
    acc: { x: +(g * Math.sin(r)).toFixed(1), z: +(g * Math.cos(r)).toFixed(1) },
    land: Math.abs(x.tilt) > 45 && Math.abs(x.tilt) < 135, // auto-rotate: held on its side
    gyro: x.turn,
    off: x.near < 5, // proximity: the screen goes dark near the ear
    bright: Math.max(5, Math.min(100, Math.round(20 * Math.log10(Math.max(1, x.lux))))), // brighter screen in brighter light (log scale)
    dir: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round((((x.head % 360) + 360) % 360) / 45) % 8],
  };
};

/** Download time in seconds: size in GB (1 GB = 1000 MB, 1 byte = 8 bits), speed in Mbit/s. */
export const dlSeconds = (gb: number, mbps: number) => (gb * 1000 * 8) / mbps;
export const fmtTime = (s: number) => (s < 60 ? `${+s.toFixed(1)} s` : s < 3600 ? `${+(s / 60).toFixed(1)} min` : `${+(s / 3600).toFixed(1)} h`);

/** The six periods of the textbook (3.5, 3.6). */
export const PERIODS: [number, number][] = [[1999, 2002], [2003, 2006], [2007, 2010], [2011, 2014], [2015, 2018], [2019, 2022]];
export const periodOf = (y: number) => PERIODS.findIndex(([a, b]) => y >= a && y <= b);

type Tri3 = [string, string, string];
export interface Ev { y: number; dev: string; what: Tri3; icon: string; maybe?: boolean }
/** Hardware "firsts" of the textbook (3.5). `maybe`: sources disagree on "the first", the lesson says "one of the first". */
export const HW_EVENTS: Ev[] = [
  { y: 1999, dev: 'Motorola Timeport L7089', what: ['үш жиілікті GSM антеннасы', 'трёхдиапазонный GSM', 'tri-band GSM antenna'], icon: '📶' },
  { y: 1999, dev: 'Kyocera VP-210', what: ['бейнеқоңырауға алдыңғы камера', 'фронтальная камера для видеозвонков', 'front camera for video calls'], icon: '🤳' },
  { y: 1999, dev: 'Benefon Esc!', what: ['GPS навигатор', 'GPS-навигатор', 'GPS navigator'], icon: '🧭' },
  { y: 2000, dev: 'Sharp J-SH04', what: ['артқы камера', 'основная (задняя) камера', 'rear camera'], icon: '📷' },
  { y: 2001, dev: 'Siemens SL45', what: ['жад картасы (32 МБ)', 'карта памяти (32 МБ)', 'memory card (32 MB)'], icon: '💾' },
  { y: 2003, dev: 'Calypso C1250i', what: ['Wi‑Fi (интернет арқылы қоңырау)', 'Wi‑Fi (звонки через интернет)', 'Wi‑Fi (internet calls)'], icon: '🛜' },
  { y: 2007, dev: 'Nokia 6131 NFC', what: ['NFC', 'NFC', 'NFC'], icon: '💳' },
  { y: 2007, dev: 'LG Prada', what: ['сыйымдылықты сенсорлық экран', 'ёмкостный сенсорный экран', 'capacitive touchscreen'], icon: '👆' },
  { y: 2009, dev: 'Palm Pre', what: ['сымсыз зарядтау', 'беспроводная зарядка', 'wireless charging'], icon: '🔋' },
  { y: 2011, dev: 'LG Optimus 3D', what: ['3D экран, қос камера', '3D-экран, двойная камера', '3D screen, dual camera'], icon: '🎥' },
  { y: 2011, dev: 'Motorola Atrix', what: ['саусақ ізінің сканері', 'сканер отпечатка пальца', 'fingerprint scanner'], icon: '🖐', maybe: true },
  { y: 2012, dev: 'Oppo Find 5', what: ['Full HD экран', 'экран Full HD', 'Full HD screen'], icon: '🖥', maybe: true },
  { y: 2015, dev: 'Fujitsu Arrows NX F-04G', what: ['көздің нұрлы қабығын сканерлеу', 'сканер радужки глаза', 'iris scanner'], icon: '👁' },
  { y: 2016, dev: 'Xiaomi Mi Mix', what: ['жиексіз экран', 'безрамочный экран', 'bezel-less screen'], icon: '📱' },
  { y: 2017, dev: 'Sharp Aquos S2', what: ['ойық (notch)', 'вырез (чёлка)', 'notch'], icon: '🔲' },
  { y: 2018, dev: 'Vivo X20 Plus UD', what: ['экран астындағы саусақ сканері', 'сканер отпечатка под экраном', 'on-screen fingerprint sensor'], icon: '🖐' },
  { y: 2018, dev: 'Huawei P20 Pro', what: ['үш камера', 'тройная камера', 'triple camera'], icon: '📷' },
  { y: 2018, dev: 'Samsung Galaxy A9', what: ['артында төрт камера', 'четыре камеры сзади', 'four rear cameras'], icon: '📷' },
  { y: 2018, dev: 'Vivo NEX', what: ['шығып тұратын алдыңғы камера', 'выдвижная фронтальная камера', 'pop-up front camera'], icon: '🤳' },
  { y: 2018, dev: 'Royole FlexPai', what: ['бүктелетін смартфон', 'складной смартфон', 'foldable smartphone'], icon: '📖' },
  { y: 2019, dev: 'Samsung Galaxy S10 5G', what: ['5G желісі', 'сеть 5G', '5G network'], icon: '📡' },
  { y: 2019, dev: 'Samsung Galaxy S10', what: ['ультрадыбыстық саусақ сканері', 'ультразвуковой сканер отпечатка', 'ultrasonic fingerprint sensor'], icon: '🖐' },
  { y: 2019, dev: 'Nokia 9 PureView', what: ['артында бес камера', 'пять камер сзади', 'five rear cameras'], icon: '📷' },
];
/** Software "firsts" (3.6); Apple Pay is 2014 (Apple newsroom, 16 Oct 2014), not 2015 as in the textbook. */
export const SW_EVENTS: Ev[] = [
  { y: 1999, dev: 'Nokia 7110', what: ['WAP: телефондағы алғашқы интернет беттері', 'WAP: первые интернет-страницы на телефоне', 'WAP: the first web pages on a phone'], icon: '🌐' },
  { y: 1999, dev: 'Nokia 7110', what: ['T9: сөзді болжап теру', 'T9: предиктивный ввод', 'T9 predictive text'], icon: '⌨', maybe: true },
  { y: 2000, dev: 'Ericsson R380', what: ['Symbian — алғашқы заманауи мобильді ОЖ', 'Symbian — первая современная мобильная ОС', 'Symbian, the first modern mobile OS'], icon: '⚙' },
  { y: 2000, dev: 'Sony CMD-J5', what: ['полифониялық әуендер', 'полифонические мелодии', 'polyphonic ringtones'], icon: '🎵', maybe: true },
  { y: 2000, dev: 'Samsung SPH-M100', what: ['MP3 ойнатқыш', 'MP3-плеер', 'MP3 player'], icon: '🎧' },
  { y: 2001, dev: 'Ericsson R520m', what: ['Bluetooth', 'Bluetooth', 'Bluetooth'], icon: '🔵', maybe: true },
  { y: 2002, dev: 'Sony Ericsson T68i', what: ['MMS (суретті хабарлама)', 'MMS (сообщение с картинкой)', 'MMS (picture messages)'], icon: '🖼', maybe: true },
  { y: 2003, dev: 'Siemens SX1', what: ['толықтырылған шындық ойыны', 'игра с дополненной реальностью', 'augmented reality game'], icon: '🦟' },
  { y: 2005, dev: 'Opera Mini', what: ['телефонда толық веб-шолу', 'полноценный веб на телефоне', 'full web browsing on phones'], icon: '🧭' },
  { y: 2007, dev: 'iPhone OS 1', what: ['саусақпен басқарылатын ОЖ', 'ОС для управления пальцем', 'an OS made for fingers'], icon: '🍎' },
  { y: 2008, dev: 'Android 1.0', what: ['Android ОЖ', 'ОС Android', 'Android OS'], icon: '🤖' },
  { y: 2008, dev: 'App Store, Android Market', what: ['қосымшалар дүкені', 'магазины приложений', 'app stores'], icon: '🛒' },
  { y: 2010, dev: 'Google Voice Actions', what: ['дауыспен басқару', 'голосовое управление', 'voice control'], icon: '🎙' },
  { y: 2011, dev: 'Siri', what: ['дауыстық көмекші', 'голосовой ассистент', 'voice assistant'], icon: '💬' },
  { y: 2011, dev: 'iCloud', what: ['бұлттық сақтау', 'облачное хранилище', 'cloud storage'], icon: '☁' },
  { y: 2011, dev: 'Android 4.0', what: ['бетті тану (Face Unlock)', 'распознавание лица (Face Unlock)', 'facial recognition (Face Unlock)'], icon: '🙂' },
  { y: 2012, dev: 'Google Drive', what: ['файлдар бұлтта', 'файлы в облаке', 'files in the cloud'], icon: '📁' },
  { y: 2014, dev: 'Samsung Galaxy S5', what: ['жүрек соғысын өлшеу', 'измерение пульса', 'heart rate monitor'], icon: '❤' },
  { y: 2014, dev: 'Apple Pay', what: ['телефонмен төлеу', 'оплата телефоном', 'paying with a phone'], icon: '💳' },
  { y: 2015, dev: 'Android Pay', what: ['телефонмен төлеу', 'оплата телефоном', 'paying with a phone'], icon: '💳' },
  { y: 2017, dev: 'Huawei Mate 10', what: ['ЖИ процессоры (NPU)', 'процессор для ИИ (NPU)', 'AI processor (NPU)'], icon: '🧠', maybe: true },
  { y: 2019, dev: 'Google Maps Live View', what: ['AR навигация', 'AR-навигация', 'AR navigation'], icon: '🗺' },
  { y: 2019, dev: '5G', what: ['5G қосымшаларда', '5G в приложениях', '5G in apps'], icon: '📡' },
];
export const PERIOD_NAMES: Tri3[] = [
  ['Кнопкалы телефонның өсуі', 'Рост кнопочного телефона', 'Growth of the feature phone'], ['Мобильді деректер төңкерісі', 'Революция мобильных данных', 'Mobile data revolution'],
  ['Смартфонға айналу', 'Телефон умнеет', 'Getting smarter'], ['Өмір серігі', 'Спутник жизни', 'Life companion'], ['Өлшем маңызды', 'Размер имеет значение', 'Size matters'], ['5G дәуірінің басы', 'Начало эры 5G', 'The beginning of the 5G era'],
];
