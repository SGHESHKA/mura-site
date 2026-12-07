import type { L } from "@/lib/i18n";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export type Era = { id: string; date: L; title: L; text: L; artifact?: string; person?: string; motif: "horn" | "sun" | "wave" | "star" | "arrow" | "book" | "flag" };

export const eras: Era[] = [
  {
    id: "saka",
    date: s("б.з.д. V–III ғғ.", "5th–3rd c. BCE", "V–III вв. до н. э."),
    title: s("Сақтар және Алтын адам", "The Saka and the Golden Man", "Саки и Золотой человек"),
    text: s(
      "Жетісу мен Тянь-Шань бөктерінде сақ тайпалары қорғандар тұрғызды. Есік қорғанынан табылған алтын киімді жерлеу — сол дәуірдің ең танымал ескерткіші.",
      "Saka tribes raised burial mounds in Zhetysu and the Tian Shan foothills. The gold-clad burial from the Issyk kurgan is the era's best-known find.",
      "Сакские племена возводили курганы в Жетысу и предгорьях Тянь-Шаня. Погребение в золотом облачении из Иссыкского кургана — самая известная находка эпохи.",
    ),
    artifact: "golden-man",
    motif: "sun",
  },
  {
    id: "turk",
    date: s("552 ж. бастап", "from 552", "с 552 г."),
    title: s("Түрік қағанаты", "The Turkic Khaganate", "Тюркский каганат"),
    text: s(
      "Түріктер Ұлы Даланың үлкен бөлігін біріктірді. Орхон-Енисей жазбалары түркі тілдеріндегі ең ежелгі мәтіндердің қатарында.",
      "The Turks united much of the Great Steppe. The Orkhon-Yenisei inscriptions are among the earliest texts in Turkic languages.",
      "Тюрки объединили большую часть Великой степи. Орхоно-енисейские надписи — одни из древнейших текстов на тюркских языках.",
    ),
    motif: "arrow",
  },
  {
    id: "farabi",
    date: s("870–950 жж.", "870–950", "870–950 гг."),
    title: s("Әл-Фараби және Отырар", "Al-Farabi and Otrar", "Аль-Фараби и Отрар"),
    text: s(
      "Отырар маңында туған ойшыл Әбу Насыр әл-Фараби философия, музыка және логика бойынша еңбектер жазды. Ұлы Жібек жолындағы қалалар сауда мен білім орталығы болды.",
      "Born near Otrar, the thinker Abu Nasr al-Farabi wrote on philosophy, music and logic. Silk Road cities became centres of trade and learning.",
      "Мыслитель Абу Наср аль-Фараби, родившийся близ Отрара, писал о философии, музыке и логике. Города Великого шёлкового пути стали центрами торговли и знания.",
    ),
    person: "al-farabi",
    motif: "book",
  },
  {
    id: "yasawi",
    date: s("XII ғ.; кесене 1389–1405", "12th c.; mausoleum 1389–1405", "XII в.; мавзолей 1389–1405"),
    title: s("Қожа Ахмет Ясауи", "Khoja Ahmed Yasawi", "Ходжа Ахмед Ясави"),
    text: s(
      "Түркістанда өмір сүрген ақын әрі сопы Ясауидің кесенесін Әмір Темір салдырды. Кесене 2003 жылы ЮНЕСКО-ның Дүниежүзілік мұра тізіміне енді.",
      "Yasawi, a poet and Sufi of Turkistan, is honoured by a mausoleum commissioned by Timur. It became a UNESCO World Heritage Site in 2003.",
      "Мавзолей поэта и суфия Ясави в Туркестане построен по приказу Тимура. В 2003 году он включён в Список всемирного наследия ЮНЕСКО.",
    ),
    motif: "star",
  },
  {
    id: "khanate",
    date: s("1465 ж.", "1465", "1465 г."),
    title: s("Қазақ хандығы", "The Kazakh Khanate", "Казахское ханство"),
    text: s(
      "Керей мен Жәнібек сұлтандар Шу мен Қозыбасы өңірінде Қазақ хандығының негізін қалады. 2015 жылы хандықтың 550 жылдығы атап өтілді.",
      "Sultans Kerey and Zhanibek founded the Kazakh Khanate in the Chu and Kozybasy area. Its 550th anniversary was marked in 2015.",
      "Султаны Керей и Жанибек основали Казахское ханство в районе Чу и Козыбасы. В 2015 году отмечалось его 550-летие.",
    ),
    artifact: "kiiz-uy",
    motif: "horn",
  },
  {
    id: "zhut",
    date: s("1723 ж.", "1723", "1723 г."),
    title: s("Ақтабан шұбырынды", "The Years of Great Disaster", "Годы великого бедствия"),
    text: s(
      "Жоңғар шапқыншылығы қазақ руларын ауыр қасіретке ұшыратты. Кейін үш жүздің жасақтары бірігіп, Аңырақай шайқасында (шамамен 1729) жеңіске жетті.",
      "The Dzungar invasion brought great suffering to Kazakh clans. Later the forces of the three zhuz united and won at Anyrakay (c. 1729).",
      "Джунгарское нашествие принесло казахским родам великое бедствие. Позднее войска трёх жузов объединились и победили при Анракае (ок. 1729).",
    ),
    motif: "wave",
  },
  {
    id: "abai",
    date: s("1845–1904 жж.", "1845–1904", "1845–1904 гг."),
    title: s("Абай Құнанбайұлы", "Abai Kunanbayuly", "Абай Кунанбаев"),
    text: s(
      "Ақын, ойшыл және аудармашы Абай қазақ жазба әдеби тілінің негізін қалаушылардың бірі. Оның «Қара сөздері» бүгін де оқылады.",
      "Poet, thinker and translator, Abai is a founder of Kazakh written literature. His 'Words of Edification' are still widely read.",
      "Поэт, мыслитель и переводчик Абай — один из основоположников казахской письменной литературы. Его «Слова назидания» читают и сегодня.",
    ),
    artifact: "dombra",
    person: "abai",
    motif: "book",
  },
  {
    id: "alash",
    date: s("1917 ж.", "1917", "1917 г."),
    title: s("Алаш қозғалысы", "The Alash movement", "Движение Алаш"),
    text: s(
      "Әлихан Бөкейхан, Ахмет Байтұрсынұлы, Міржақып Дулатұлы бастаған зиялылар Алаш автономиясын жариялады. Байтұрсынұлы қазақ әліпбиі мен грамматикасын реформалады.",
      "Intellectuals led by Alikhan Bokeikhan, Akhmet Baitursynuly and Mirzhakyp Dulatuly proclaimed the Alash autonomy. Baitursynuly reformed the Kazakh alphabet and grammar.",
      "Интеллигенция во главе с Алиханом Букейханом, Ахметом Байтурсынулы и Миржакыпом Дулатулы провозгласила автономию Алаш. Байтурсынулы реформировал казахский алфавит и грамматику.",
    ),
    person: "alikhan-bokeikhan",
    motif: "book",
  },
  {
    id: "zheltoksan",
    date: s("1986 ж. желтоқсан", "December 1986", "Декабрь 1986"),
    title: s("Желтоқсан оқиғасы", "The December events", "Декабрьские события"),
    text: s(
      "Алматыда жастар республика басшылығына қатысты шешімге қарсы шықты. Бұл оқиға тәуелсіздікке апарар жолдың маңызды кезеңі саналады.",
      "Young people in Almaty protested a decision on the republic's leadership. The events are seen as an important step toward independence.",
      "Молодёжь Алматы вышла протестовать против решения о руководстве республики. Эти события считаются важным шагом к независимости.",
    ),
    motif: "star",
  },
  {
    id: "independence",
    date: s("1991 ж. 16 желтоқсан", "16 December 1991", "16 декабря 1991"),
    title: s("Тәуелсіздік", "Independence", "Независимость"),
    text: s(
      "Қазақстан Республикасы өз тәуелсіздігін жариялады. Алтын адам бейнесі Алматыдағы Тәуелсіздік монументіне орнатылды.",
      "The Republic of Kazakhstan declared its independence. The Golden Man figure was placed atop the Independence Monument in Almaty.",
      "Республика Казахстан провозгласила независимость. Фигура Золотого человека установлена на Монументе Независимости в Алматы.",
    ),
    artifact: "golden-man",
    motif: "flag",
  },
];
