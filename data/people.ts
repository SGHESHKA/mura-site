import type { L } from "@/lib/i18n";
import type { QuizQuestion, Source } from "./types";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });
const WIKI = (lang: "kk" | "ru" | "en", q: string) => `https://${lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`;

export type FieldId = "thought" | "state" | "literature" | "music" | "science" | "hero";

export const fields: { id: FieldId; name: L }[] = [
  { id: "thought", name: s("Ойшыл", "Thinker", "Мыслитель") },
  { id: "state", name: s("Мемлекет қайраткері", "Statesman", "Государственный деятель") },
  { id: "literature", name: s("Әдебиет", "Literature", "Литература") },
  { id: "music", name: s("Музыка", "Music", "Музыка") },
  { id: "science", name: s("Ғылым", "Science", "Наука") },
  { id: "hero", name: s("Батыр", "War hero", "Герой") },
];

export type Person = {
  slug: string;
  name: L;
  /** letters for the decorative medallion that stands in for a portrait */
  mono: string;
  years: L;
  field: FieldId;
  role: L;
  summary: L;
  bio: L[];
  facts: L[];
  legacy: L;
  quiz: QuizQuestion[];
  sources: Source[];
  /** Optional portrait in /public, e.g. "/people/abai.jpg". Leave empty to show the medallion. */
  photo?: string;
  tone: { bg: string; accent: string };
};

export const people: Person[] = [
  {
    slug: "al-farabi",
    name: s("Әбу Насыр әл-Фараби", "Abu Nasr al-Farabi", "Абу Наср аль-Фараби"),
    mono: "Ф",
    years: s("шам. 870–950", "c. 870–950", "ок. 870–950"),
    field: "thought",
    role: s("Философ, ғалым, музыка теоретигі", "Philosopher, scholar, music theorist", "Философ, учёный, теоретик музыки"),
    summary: s(
      "Отырар маңында туған ойшыл, «Екінші ұстаз» атанған.",
      "A thinker born near Otrar, known as the “Second Teacher”.",
      "Мыслитель, родившийся близ Отрара, прозванный «Вторым учителем».",
    ),
    bio: [
      s(
        "Әл-Фараби Сырдария бойындағы Фараб (Отырар) өңірінде туған. Жас кезінде Бағдатқа барып, философия, логика, математика және музыка ғылымын терең меңгерді. Өмірінің соңын Халеп пен Дамаскіде өткізіп, 950 жылы Дамаскіде қайтыс болды.",
        "Al-Farabi was born in the Farab (Otrar) area on the Syr Darya. As a young man he went to Baghdad, where he mastered philosophy, logic, mathematics and the science of music. He spent his last years in Aleppo and Damascus and died in Damascus in 950.",
        "Аль-Фараби родился в области Фараб (Отрар) на Сырдарье. В молодости он отправился в Багдад, где изучил философию, логику, математику и науку о музыке. Последние годы провёл в Алеппо и Дамаске и умер в Дамаске в 950 году.",
      ),
      s(
        "Ол Аристотель еңбектеріне түсініктемелер жазып, грек философиясын араб тілді ғылымға жеткізді. Сондықтан оны Аристотельден кейінгі «Екінші ұстаз» деп атады. «Ізгі қала тұрғындарының көзқарастары» еңбегінде бақытқа жетелейтін әділ қоғамды сипаттады.",
        "He wrote commentaries on Aristotle and carried Greek philosophy into Arabic-language scholarship, which is why he was called the “Second Teacher” after Aristotle. In “The Views of the People of the Virtuous City” he described a just society that leads its people to happiness.",
        "Он писал комментарии к Аристотелю и передал греческую философию арабоязычной науке, поэтому его называли «Вторым учителем» после Аристотеля. В трактате «О взглядах жителей добродетельного города» он описал справедливое общество, ведущее людей к счастью.",
      ),
    ],
    facts: [
      s("«Музыканың ұлы кітабы» еңбегінде дыбыс пен аспаптарды ғылыми тұрғыдан сипаттады.", "His “Great Book of Music” describes sound and instruments scientifically.", "В «Большой книге музыки» он научно описал звук и инструменты."),
      s("Алматыдағы Қазақ ұлттық университеті оның атымен аталған.", "Al-Farabi Kazakh National University in Almaty bears his name.", "Его имя носит Казахский национальный университет в Алматы."),
    ],
    legacy: s(
      "Философия, логика және музыка теориясындағы еңбектері Шығыс пен Батыс ғылымына әсер етті.",
      "His work in philosophy, logic and music theory influenced scholarship in both East and West.",
      "Его труды по философии, логике и теории музыки повлияли на науку Востока и Запада.",
    ),
    quiz: [
      { q: s("Әл-Фарабиді қалай атаған?", "What was al-Farabi called?", "Как называли аль-Фараби?"), options: [s("Екінші ұстаз", "The Second Teacher", "Второй учитель"), s("Дала данышпаны", "Sage of the steppe", "Мудрец степи"), s("Ұлт ұстазы", "Teacher of the nation", "Учитель нации"), s("Ақындар әкесі", "Father of poets", "Отец поэтов")], answer: 0 },
      { q: s("Әл-Фараби қай қаланың маңында туған?", "Near which city was al-Farabi born?", "Близ какого города родился аль-Фараби?"), options: [s("Түркістан", "Turkistan", "Туркестан"), s("Отырар", "Otrar", "Отрар"), s("Тараз", "Taraz", "Тараз"), s("Сайрам", "Sairam", "Сайрам")], answer: 1 },
    ],
    sources: [{ title: "Wikipedia — Әл-Фараби", url: WIKI("kk", "Әл-Фараби") }],
    tone: { bg: "#23301f", accent: "#d6c58f" },
  },
  {
    slug: "abylai-khan",
    name: s("Абылай хан", "Abylai Khan", "Абылай-хан"),
    mono: "А",
    years: s("1711–1781", "1711–1781", "1711–1781"),
    field: "state",
    role: s("Қазақ ханы, қолбасшы", "Kazakh khan and commander", "Казахский хан, полководец"),
    summary: s(
      "Жоңғар шапқыншылығына қарсы күрескен қолбасшы, үш жүздің ханы.",
      "A commander in the struggle against the Dzungars, khan of all three zhuzes.",
      "Полководец в борьбе против джунгар, хан трёх жузов.",
    ),
    bio: [
      s(
        "Абылайдың шын аты — Әбілмансұр. Аңыз бойынша ол жекпе-жекте жоңғар батыры Шарышты жеңіп, атасы Абылайдың атын ұран етіп айқайлаған, содан бері осы есіммен танылды.",
        "Abylai's real name was Abilmansur. According to tradition, he defeated the Dzungar warrior Sharysh in single combat while shouting the name of his grandfather, Abylai, as a battle cry — and the name stayed with him.",
        "Настоящее имя Абылая — Абильмансур. По преданию, он победил в поединке джунгарского батыра Шарыша, выкрикивая как боевой клич имя своего деда Абылая, и с тех пор носил это имя.",
      ),
      s(
        "Ол Жоңғар хандығына қарсы соғыстарда қазақ жасақтарын басқарды және Ресей мен Цин империясы арасында шебер дипломатия жүргізді. 1771 жылы Түркістанда үш жүздің ханы болып жарияланды. Қожа Ахмет Ясауи кесенесінде жерленген.",
        "He led Kazakh forces in the wars against the Dzungar Khanate and conducted skilful diplomacy between the Russian and Qing empires. In 1771 he was proclaimed khan of all three zhuzes in Turkistan. He is buried in the Mausoleum of Khoja Ahmed Yasawi.",
        "Он возглавлял казахские войска в войнах с Джунгарским ханством и вёл искусную дипломатию между Российской и Цинской империями. В 1771 году в Туркестане его провозгласили ханом трёх жузов. Похоронен в мавзолее Ходжи Ахмеда Ясави.",
      ),
    ],
    facts: [
      s("Шоқан Уәлиханов — Абылай ханның шөбересі.", "Shokan Ualikhanov was Abylai Khan's great-grandson.", "Чокан Валиханов — правнук Абылай-хана."),
      s("Бұқар жырау Абылайдың кеңесшісі болған.", "The poet Bukhar Zhyrau was Abylai's adviser.", "Поэт Бухар-жырау был советником Абылая."),
    ],
    legacy: s(
      "Қазақ жерінің тұтастығын сақтаған хан ретінде есте қалды.",
      "Remembered as the khan who held the Kazakh lands together.",
      "Остался в памяти как хан, сохранивший единство казахских земель.",
    ),
    quiz: [
      { q: s("Абылай 1771 жылы қай қалада хан болып жарияланды?", "In which city was Abylai proclaimed khan in 1771?", "В каком городе Абылая провозгласили ханом в 1771 году?"), options: [s("Түркістан", "Turkistan", "Туркестан"), s("Омбы", "Omsk", "Омск"), s("Отырар", "Otrar", "Отрар"), s("Ташкент", "Tashkent", "Ташкент")], answer: 0 },
      { q: s("Абылайдың шын аты қандай?", "What was Abylai's real name?", "Каково настоящее имя Абылая?"), options: [s("Ибраһим", "Ibrahim", "Ибрагим"), s("Әбілмансұр", "Abilmansur", "Абильмансур"), s("Мұхаммед-Қанафия", "Muhammad-Kanafiya", "Мухаммед-Канафия"), s("Әбілқайыр", "Abulkhair", "Абулхаир")], answer: 1 },
    ],
    sources: [{ title: "Wikipedia — Абылай хан", url: WIKI("kk", "Абылай хан") }],
    tone: { bg: "#3a1f17", accent: "#e0b673" },
  },
  {
    slug: "kurmangazy",
    name: s("Құрманғазы Сағырбайұлы", "Kurmangazy Sagyrbaiuly", "Курмангазы Сагырбаев"),
    mono: "Қ",
    years: s("1823–1896", "1823–1896", "1823–1896"),
    field: "music",
    role: s("Күйші, композитор", "Küy composer and dombra player", "Кюйши, композитор"),
    summary: s(
      "«Сарыарқа» мен «Адай» күйлерінің авторы, төкпе күйдің шебері.",
      "Composer of the küys “Saryarka” and “Adai”, master of the tökpe style.",
      "Автор кюев «Сарыарка» и «Адай», мастер стиля токпе.",
    ),
    bio: [
      s(
        "Құрманғазы Бөкей Ордасында (қазіргі Батыс Қазақстан облысы) туған. Өмір жылдары әдебиетте әртүрлі беріледі; көбіне 1823–1896 жылдар көрсетіледі. Жастайынан домбыра тартып, Ұзақ күйшіден үйренген.",
        "Kurmangazy was born in the Bukey Horde, in today's West Kazakhstan region. Sources give different dates for his life; 1823–1896 is most often cited. He played the dombra from childhood and learned from the küy master Uzak.",
        "Курмангазы родился в Букеевской Орде, на территории нынешней Западно-Казахстанской области. Годы жизни в источниках различаются; чаще всего указывают 1823–1896. С детства играл на домбре и учился у кюйши Узака.",
      ),
      s(
        "Ол әділетсіздікке қарсы шыққаны үшін бірнеше рет қуғын көріп, түрмеге қамалған. Күйлері екпінді, қуатты қағысымен ерекшеленеді — бұл батыс өңірінің төкпе мектебі. «Сарыарқа», «Адай», «Балбырауын», «Кішкентай» күйлері бүгін де жиі орындалады.",
        "He was persecuted and imprisoned several times for standing up to injustice. His küys are known for their driving, powerful strumming — the tökpe school of the western region. “Saryarka”, “Adai”, “Balbyrauyn” and “Kishkentai” are still played often today.",
        "За выступления против несправедливости его не раз преследовали и сажали в тюрьму. Его кюи отличаются стремительным, мощным боем — это западная школа токпе. «Сарыарка», «Адай», «Балбырауын», «Кишкентай» и сегодня часто исполняют.",
      ),
    ],
    facts: [
      s("Алматыдағы Қазақ ұлттық консерваториясы Құрманғазы есімімен аталған.", "The Kazakh National Conservatory in Almaty is named after Kurmangazy.", "Казахская национальная консерватория в Алматы носит имя Курмангазы."),
      s("Қазақ ұлт аспаптар оркестрі де оның есімін алған.", "The Kazakh national orchestra of folk instruments also bears his name.", "Его имя носит и Казахский оркестр народных инструментов."),
    ],
    legacy: s(
      "Күйлері домбыра өнерінің классикасына айналды.",
      "His küys became classics of the dombra repertoire.",
      "Его кюи стали классикой домбрового искусства.",
    ),
    quiz: [
      { q: s("Құрманғазының атақты күйі қайсы?", "Which is a famous küy by Kurmangazy?", "Какой известный кюй сочинил Курмангазы?"), options: [s("«Сарыарқа»", "“Saryarka”", "«Сарыарка»"), s("«Көзімнің қарасы»", "“Kozimnin karasy”", "«Козимнин карасы»"), s("«Абай жолы»", "“Abai's Path”", "«Путь Абая»"), s("«Маса»", "“Masa”", "«Маса»")], answer: 0 },
      { q: s("Құрманғазы қай күй мектебінің шебері?", "Which küy school did Kurmangazy master?", "Мастером какой школы кюя был Курмангазы?"), options: [s("Шертпе", "Shertpe", "Шертпе"), s("Төкпе", "Tökpe", "Токпе"), s("Жыр", "Zhyr", "Жыр"), s("Айтыс", "Aitys", "Айтыс")], answer: 1 },
    ],
    sources: [{ title: "Wikipedia — Құрманғазы Сағырбайұлы", url: WIKI("kk", "Құрманғазы Сағырбайұлы") }],
    tone: { bg: "#3a2416", accent: "#dcb878" },
  },
  {
    slug: "shokan-ualikhanov",
    name: s("Шоқан Уәлиханов", "Shokan Ualikhanov", "Чокан Валиханов"),
    mono: "ШУ",
    years: s("1835–1865", "1835–1865", "1835–1865"),
    field: "science",
    role: s("Ғалым, саяхатшы, этнограф", "Scholar, traveller, ethnographer", "Учёный, путешественник, этнограф"),
    summary: s(
      "Орталық Азияны зерттеген ғалым, Қашғарға құпия сапар жасаған.",
      "A scholar of Central Asia who made a secret journey to Kashgar.",
      "Исследователь Центральной Азии, совершивший тайное путешествие в Кашгар.",
    ),
    bio: [
      s(
        "Шоқанның шын аты — Мұхаммед-Қанафия, «Шоқан» есімін анасы берген. Ол Құсмұрында туып, Омбы кадет корпусында оқыды. Жас кезінде орыс жазушысы Ф. М. Достоевскиймен дос болды.",
        "Shokan's real name was Muhammad-Kanafiya; “Shokan” was a name given by his mother. Born in Kushmurun, he studied at the Omsk Cadet Corps. As a young man he became a friend of the Russian writer Fyodor Dostoevsky.",
        "Настоящее имя Чокана — Мухаммед-Канафия, а «Чокан» — имя, данное матерью. Он родился в Кушмуруне и учился в Омском кадетском корпусе. В молодости дружил с писателем Ф. М. Достоевским.",
      ),
      s(
        "1858–1859 жылдары ол саудагер болып киініп, Қашғарға барып, сол өлкенің тарихы мен тұрмысы туралы құнды еңбек жазды. Қырғыздың «Манас» эпосының бір бөлімін алғаш жазып алғандардың бірі. 1865 жылы 29 жасында қайтыс болды.",
        "In 1858–1859, disguised as a merchant, he travelled to Kashgar and wrote a valuable account of the region's history and way of life. He was among the first to write down part of the Kyrgyz epic “Manas”. He died in 1865 at the age of 29.",
        "В 1858–1859 годах, переодевшись купцом, он побывал в Кашгаре и написал ценный труд об истории и быте этого края. Одним из первых записал часть киргизского эпоса «Манас». Умер в 1865 году в возрасте 29 лет.",
      ),
    ],
    facts: [
      s("Шоқан — Абылай ханның шөбересі.", "Shokan was a great-grandson of Abylai Khan.", "Чокан — правнук Абылай-хана."),
      s("Ол жақсы суретші болған: сапар кезінде көптеген сурет салған.", "He was a good artist and made many drawings on his journeys.", "Он хорошо рисовал и делал много зарисовок в путешествиях."),
    ],
    legacy: s(
      "Қазақ ғылымы мен этнографиясының негізін салушылардың бірі.",
      "One of the founders of Kazakh scholarship and ethnography.",
      "Один из основоположников казахской науки и этнографии.",
    ),
    quiz: [
      { q: s("Шоқан 1858–1859 жылдары қай қалаға құпия сапар жасады?", "Which city did Shokan secretly visit in 1858–1859?", "В какой город Чокан тайно отправился в 1858–1859 годах?"), options: [s("Бұхара", "Bukhara", "Бухара"), s("Қашғар", "Kashgar", "Кашгар"), s("Самарқан", "Samarkand", "Самарканд"), s("Құлжа", "Ghulja", "Кульджа")], answer: 1 },
      { q: s("Шоқанның досы болған орыс жазушысы кім?", "Which Russian writer was Shokan's friend?", "Какой русский писатель был другом Чокана?"), options: [s("Л. Толстой", "Leo Tolstoy", "Л. Толстой"), s("А. Пушкин", "Alexander Pushkin", "А. Пушкин"), s("Ф. Достоевский", "Fyodor Dostoevsky", "Ф. Достоевский"), s("А. Чехов", "Anton Chekhov", "А. Чехов")], answer: 2 },
    ],
    sources: [{ title: "Wikipedia — Шоқан Уәлиханов", url: WIKI("kk", "Шоқан Уәлиханов") }],
    tone: { bg: "#1d2a2e", accent: "#a9c4c9" },
  },
  {
    slug: "abai",
    name: s("Абай Құнанбайұлы", "Abai Kunanbaiuly", "Абай Кунанбаев"),
    mono: "А",
    years: s("1845–1904", "1845–1904", "1845–1904"),
    field: "literature",
    role: s("Ақын, ойшыл, аудармашы, композитор", "Poet, thinker, translator, composer", "Поэт, мыслитель, переводчик, композитор"),
    summary: s(
      "Қазақ жазба әдебиетінің негізін қалаушы, «Қара сөздердің» авторы.",
      "A founder of Kazakh written literature and author of the “Book of Words”.",
      "Основоположник казахской письменной литературы, автор «Слов назидания».",
    ),
    bio: [
      s(
        "Абайдың шын аты — Ибраһим, «Абай» есімін әжесі Зере берген. Ол Шыңғыстау баурайында туып, Семейдегі Ахмет Риза медресесінде оқыды. Шығыс ақындарын, кейін орыс және Еуропа әдебиетін өз бетімен терең оқыды.",
        "Abai's real name was Ibrahim; the name “Abai” was given by his grandmother Zere. Born at the foot of the Shyngystau hills, he studied at the Akhmet Riza madrasa in Semey. He read the poets of the East deeply, and later Russian and European literature on his own.",
        "Настоящее имя Абая — Ибрагим, а имя «Абай» дала ему бабушка Зере. Он родился у подножия Чингизтау и учился в семипалатинском медресе Ахмета Ризы. Самостоятельно и глубоко изучал поэтов Востока, а позже русскую и европейскую литературу.",
      ),
      s(
        "Өлеңдерінде ол білімге, еңбекке және адамгершілікке шақырды. Қырық бес «Қара сөзінде» қоғам мен адам мінезі туралы ой толғады. Пушкин, Лермонтов және Крылов шығармаларын қазақ тіліне аударып, «Көзімнің қарасы» сияқты әндер шығарды.",
        "In his poetry he called for learning, hard work and humanity. In his forty-five “Words” he reflected on society and human character. He translated Pushkin, Lermontov and Krylov into Kazakh and composed songs such as “Kozimnin karasy”.",
        "В стихах он призывал к знаниям, труду и человечности. В сорока пяти «Словах назидания» размышлял об обществе и характере человека. Переводил на казахский Пушкина, Лермонтова и Крылова и сочинял песни, например «Козимнин карасы».",
      ),
    ],
    facts: [
      s("«Қара сөздер» — 45 философиялық прозалық толғау.", "The “Book of Words” consists of 45 philosophical prose pieces.", "«Слова назидания» — 45 философских прозаических размышлений."),
      s("Мұхтар Әуезов Абай өмірі туралы «Абай жолы» роман-эпопеясын жазды.", "Mukhtar Auezov wrote the epic novel “Abai's Path” about his life.", "Мухтар Ауэзов написал о нём роман-эпопею «Путь Абая»."),
    ],
    legacy: s(
      "Қазақ әдеби тілі мен ұлттық ойдың символына айналды.",
      "He became a symbol of the Kazakh literary language and national thought.",
      "Стал символом казахского литературного языка и национальной мысли.",
    ),
    quiz: [
      { q: s("Абайдың шын аты қандай?", "What was Abai's real name?", "Каково настоящее имя Абая?"), options: [s("Ибраһим", "Ibrahim", "Ибрагим"), s("Мұхаммед", "Muhammad", "Мухаммед"), s("Ахмет", "Akhmet", "Ахмет"), s("Әлихан", "Alikhan", "Алихан")], answer: 0 },
      { q: s("Абайдың «Қара сөздері» нешеу?", "How many “Words” did Abai write?", "Сколько «Слов назидания» написал Абай?"), options: [s("12", "12", "12"), s("30", "30", "30"), s("45", "45", "45"), s("100", "100", "100")], answer: 2 },
    ],
    sources: [{ title: "Wikipedia — Абай Құнанбайұлы", url: WIKI("kk", "Абай Құнанбайұлы") }],
    tone: { bg: "#2a2418", accent: "#e3c98d" },
  },
  {
    slug: "zhambyl",
    name: s("Жамбыл Жабаев", "Zhambyl Zhabayev", "Джамбул Джабаев"),
    mono: "Ж",
    years: s("1846–1945", "1846–1945", "1846–1945"),
    field: "literature",
    role: s("Ақын, жыршы, айтыскер", "Akyn, epic singer, aitys poet", "Акын, жыршы, мастер айтыса"),
    summary: s(
      "Домбырамен суырыпсалма өлең айтқан ұлы айтыскер ақын.",
      "A great improvising poet who sang his verse to the dombra.",
      "Великий акын-импровизатор, певший стихи под домбру.",
    ),
    bio: [
      s(
        "Жамбыл Жетісудағы Жамбыл тауының етегінде туып, есімін сол таудан алған. Жас кезінен айтысқа түсіп, Сүйінбай ақынды ұстаз тұтты. Ол «Көрұғлы», «Өтеген батыр» сияқты жырларды жатқа айтқан.",
        "Zhambyl was born at the foot of Mount Zhambyl in Zhetysu and was named after the mountain. He took part in aitys poetic duels from a young age and regarded the akyn Suyinbai as his teacher. He knew epics such as “Koroglu” and “Oteghen Batyr” by heart.",
        "Джамбул родился у подножия горы Джамбул в Жетысу и получил имя по этой горе. С юности участвовал в айтысах, своим учителем считал акына Суюнбая. Знал наизусть эпосы «Кёроглы», «Утеген-батыр» и другие.",
      ),
      s(
        "Ол 99 жылдай ғұмыр кешті. Ұлы Отан соғысы кезінде қоршаудағы Ленинград тұрғындарына арнаған «Ленинградтық өрендерім» өлеңі кеңінен танылды.",
        "He lived for nearly 99 years. During the Second World War his poem to the people of besieged Leningrad, “Leningraders, my children!”, became widely known.",
        "Он прожил почти 99 лет. В годы Великой Отечественной войны широко известным стало его стихотворение «Ленинградцы, дети мои!», обращённое к жителям блокадного Ленинграда.",
      ),
    ],
    facts: [
      s("1938–1997 жылдары Тараз қаласы Жамбыл деп аталған.", "From 1938 to 1997 the city of Taraz was called Zhambyl.", "С 1938 по 1997 год город Тараз назывался Джамбул."),
      s("Айтыс — екі ақынның домбырамен суырыпсалма сөз сайысы.", "Aitys is an improvised poetic duel between two akyns with dombras.", "Айтыс — импровизированное поэтическое состязание двух акынов под домбру."),
    ],
    legacy: s(
      "Халық ауыз әдебиетінің ең жарқын өкілдерінің бірі.",
      "One of the brightest voices of Kazakh oral poetry.",
      "Один из ярчайших представителей устной поэзии.",
    ),
    quiz: [
      { q: s("Жамбыл қандай өнермен атақты болды?", "Which art made Zhambyl famous?", "Каким искусством прославился Джамбул?"), options: [s("Айтыс", "Aitys", "Айтыс"), s("Кескіндеме", "Painting", "Живопись"), s("Сәулет", "Architecture", "Архитектура"), s("Зергерлік", "Jewellery", "Ювелирное дело")], answer: 0 },
      { q: s("Жамбыл шамамен қанша жыл өмір сүрді?", "About how long did Zhambyl live?", "Сколько примерно лет прожил Джамбул?"), options: [s("59", "59", "59"), s("75", "75", "75"), s("88", "88", "88"), s("99", "99", "99")], answer: 3 },
    ],
    sources: [{ title: "Wikipedia — Жамбыл Жабаев", url: WIKI("kk", "Жамбыл Жабаев") }],
    tone: { bg: "#26301e", accent: "#c9cf8f" },
  },
  {
    slug: "alikhan-bokeikhan",
    name: s("Әлихан Бөкейхан", "Alikhan Bokeikhan", "Алихан Букейхан"),
    mono: "ӘБ",
    years: s("1866–1937", "1866–1937", "1866–1937"),
    field: "state",
    role: s("Алаш қозғалысының көшбасшысы", "Leader of the Alash movement", "Лидер движения Алаш"),
    summary: s(
      "Алашорда үкіметінің төрағасы, ғалым және публицист.",
      "Chairman of the Alash Orda government, scholar and journalist.",
      "Председатель правительства Алаш-Орды, учёный и публицист.",
    ),
    bio: [
      s(
        "Әлихан Бөкейхан Омбыдағы техникалық училищені, кейін Санкт-Петербургтегі Орман институтын бітірді. Ол қазақ даласын зерттеген экспедицияларға қатысып, мақалалар жазды.",
        "Alikhan Bokeikhan graduated from the technical school in Omsk and then from the Forestry Institute in St Petersburg. He took part in expeditions studying the Kazakh steppe and wrote many articles.",
        "Алихан Букейхан окончил техническое училище в Омске, а затем Лесной институт в Санкт-Петербурге. Участвовал в экспедициях по изучению казахской степи и много писал.",
      ),
      s(
        "1906 жылы Ресейдің І Мемлекеттік думасының депутаты болды. 1917 жылы Алаш партиясын басқарып, Алашорда автономиялық үкіметінің төрағасы болып сайланды. 1937 жылы Мәскеуде атылды, кейін ақталды.",
        "In 1906 he was elected to the First State Duma of Russia. In 1917 he led the Alash party and was elected chairman of the autonomous Alash Orda government. He was shot in Moscow in 1937 and later rehabilitated.",
        "В 1906 году был избран депутатом I Государственной думы. В 1917 году возглавил партию Алаш и стал председателем автономного правительства Алаш-Орды. В 1937 году расстрелян в Москве, позднее реабилитирован.",
      ),
    ],
    facts: [
      s("Ахмет Байтұрсынұлы, Міржақып Дулатұлы сияқты зиялылармен бірге «Қазақ» газетінде жазды.", "He wrote for the newspaper “Qazaq” together with Akhmet Baitursynuly and Mirzhakyp Dulatuly.", "Писал в газету «Қазақ» вместе с Ахметом Байтурсынулы и Миржакыпом Дулатулы."),
    ],
    legacy: s(
      "Қазақ ұлттық мемлекеттілігі идеясының негізін қалаушы.",
      "A founder of the idea of Kazakh national statehood.",
      "Один из основоположников идеи казахской национальной государственности.",
    ),
    quiz: [
      { q: s("1917 жылы Алашорда үкіметін кім басқарды?", "Who led the Alash Orda government in 1917?", "Кто возглавил правительство Алаш-Орды в 1917 году?"), options: [s("Әлихан Бөкейхан", "Alikhan Bokeikhan", "Алихан Букейхан"), s("Абай Құнанбайұлы", "Abai Kunanbaiuly", "Абай Кунанбаев"), s("Қаныш Сәтбаев", "Kanysh Satbayev", "Каныш Сатпаев"), s("Шоқан Уәлиханов", "Shokan Ualikhanov", "Чокан Валиханов")], answer: 0 },
    ],
    sources: [{ title: "Wikipedia — Әлихан Бөкейхан", url: WIKI("kk", "Әлихан Бөкейхан") }],
    tone: { bg: "#1f2430", accent: "#b9c2dc" },
  },
  {
    slug: "akhmet-baitursynuly",
    name: s("Ахмет Байтұрсынұлы", "Akhmet Baitursynuly", "Ахмет Байтурсынулы"),
    mono: "АБ",
    years: s("1872–1937", "1872–1937", "1872–1937"),
    field: "science",
    role: s("Тілші ғалым, ақын, ағартушы", "Linguist, poet, educator", "Лингвист, поэт, просветитель"),
    summary: s(
      "Қазақ әліпбиі мен грамматикасының реформаторы, «Ұлт ұстазы».",
      "Reformer of the Kazakh alphabet and grammar, the “Teacher of the Nation”.",
      "Реформатор казахского алфавита и грамматики, «Учитель нации».",
    ),
    bio: [
      s(
        "Ахмет Байтұрсынұлы Торғай өңірінде туып, Орынбордағы мұғалімдер мектебін бітірді. Ауыл мектептерінде сабақ беріп, балаларды ана тілінде оқытудың жолын іздеді.",
        "Akhmet Baitursynuly was born in the Torgai region and graduated from the teachers' school in Orenburg. He taught in village schools and looked for ways to teach children in their mother tongue.",
        "Ахмет Байтурсынулы родился в Тургайском крае и окончил учительскую школу в Оренбурге. Преподавал в аульных школах и искал пути обучения детей на родном языке.",
      ),
      s(
        "Ол араб жазуына негізделген қазақ әліпбиін жетілдірді — бұл «төте жазу» деп аталады. 1913–1918 жылдары «Қазақ» газетін шығарды. «Маса» өлеңдер жинағын жазып, Крылов мысалдарын аударды. 1937 жылы атылды, 1988 жылы ақталды.",
        "He reformed the Arabic-based Kazakh alphabet, known as “tote zhazu”. From 1913 to 1918 he published the newspaper “Qazaq”. He wrote the poetry collection “Masa” (The Mosquito) and translated Krylov's fables. He was shot in 1937 and rehabilitated in 1988.",
        "Он усовершенствовал казахский алфавит на арабской основе — «тоте жазу». В 1913–1918 годах издавал газету «Қазақ». Написал сборник стихов «Маса» («Комар») и переводил басни Крылова. Расстрелян в 1937 году, реабилитирован в 1988-м.",
      ),
    ],
    facts: [
      s("Қазақ тіл білімінің көптеген терминдерін алғаш ұсынған.", "He coined many of the first terms of Kazakh linguistics.", "Ввёл многие первые термины казахского языкознания."),
      s("Қостанайдағы өңірлік университет оның есімімен аталған.", "The regional university in Kostanay is named after him.", "Его имя носит региональный университет в Костанае."),
    ],
    legacy: s(
      "Қазақ тіл білімі мен әдебиеттану ғылымының негізін салды.",
      "He laid the foundations of Kazakh linguistics and literary studies.",
      "Заложил основы казахского языкознания и литературоведения.",
    ),
    quiz: [
      { q: s("Байтұрсынұлы шығарған газеттің аты?", "What was the newspaper Baitursynuly published?", "Как называлась газета, которую издавал Байтурсынулы?"), options: [s("«Қазақ»", "“Qazaq”", "«Қазақ»"), s("«Айқап»", "“Aikap”", "«Айкап»"), s("«Дала уәлаяты»", "“Dala Walayaty”", "«Дала уалаяты»"), s("«Егемен»", "“Egemen”", "«Егемен»")], answer: 0 },
      { q: s("Ахмет Байтұрсынұлын халық қалай атайды?", "What is Akhmet Baitursynuly called?", "Как называют Ахмета Байтурсынулы?"), options: [s("Дала бұлбұлы", "Nightingale of the steppe", "Соловей степи"), s("Ұлт ұстазы", "Teacher of the nation", "Учитель нации"), s("Екінші ұстаз", "Second Teacher", "Второй учитель"), s("Күй атасы", "Father of küy", "Отец кюя")], answer: 1 },
    ],
    sources: [{ title: "Wikipedia — Ахмет Байтұрсынұлы", url: WIKI("kk", "Ахмет Байтұрсынұлы") }],
    tone: { bg: "#2c1e26", accent: "#d8a9b8" },
  },
  {
    slug: "mukhtar-auezov",
    name: s("Мұхтар Әуезов", "Mukhtar Auezov", "Мухтар Ауэзов"),
    mono: "МӘ",
    years: s("1897–1961", "1897–1961", "1897–1961"),
    field: "literature",
    role: s("Жазушы, драматург, ғалым", "Writer, playwright, scholar", "Писатель, драматург, учёный"),
    summary: s(
      "«Абай жолы» роман-эпопеясының авторы.",
      "Author of the epic novel “Abai's Path”.",
      "Автор романа-эпопеи «Путь Абая».",
    ),
    bio: [
      s(
        "Мұхтар Әуезов Абай туған Шыңғыстау өңірінде дүниеге келді. Семейдегі мұғалімдер семинариясын, кейін Ленинград университетін бітірді. Алғашқы пьесасы «Еңлік – Кебек» 1917 жылы жазылды.",
        "Mukhtar Auezov was born in the Shyngystau area, Abai's homeland. He studied at the teachers' seminary in Semey and later graduated from Leningrad University. His first play, “Enlik – Kebek”, was written in 1917.",
        "Мухтар Ауэзов родился в Чингизтау, на родине Абая. Учился в семипалатинской учительской семинарии, затем окончил Ленинградский университет. Первая пьеса «Енлик – Кебек» написана в 1917 году.",
      ),
      s(
        "Төрт кітаптан тұратын «Абай жолы» роман-эпопеясы ХІХ ғасырдағы қазақ өмірінің кең суретін береді және көптеген тілге аударылды. Бұл еңбегі үшін 1959 жылы Лениндік сыйлық алды. Ол қырғыздың «Манас» эпосын да зерттеді.",
        "His four-book epic novel “Abai's Path” paints a broad picture of 19th-century Kazakh life and has been translated into many languages. It earned him the Lenin Prize in 1959. He also studied the Kyrgyz epic “Manas”.",
        "Роман-эпопея «Путь Абая» в четырёх книгах рисует широкую картину казахской жизни XIX века и переведён на многие языки. За него Ауэзов получил Ленинскую премию в 1959 году. Он также исследовал киргизский эпос «Манас».",
      ),
    ],
    facts: [
      s("Алматыдағы Қазақ мемлекеттік академиялық драма театры оның атымен аталған.", "The Kazakh State Academic Drama Theatre in Almaty bears his name.", "Его имя носит Казахский государственный академический театр драмы в Алматы."),
    ],
    legacy: s(
      "Қазақ прозасы мен драматургиясын әлемдік деңгейге шығарды.",
      "He brought Kazakh prose and drama to a world audience.",
      "Вывел казахскую прозу и драматургию на мировой уровень.",
    ),
    quiz: [
      { q: s("Мұхтар Әуезовтің атақты роман-эпопеясы?", "What is Mukhtar Auezov's famous epic novel?", "Как называется знаменитый роман-эпопея Ауэзова?"), options: [s("«Абай жолы»", "“Abai's Path”", "«Путь Абая»"), s("«Көшпенділер»", "“The Nomads”", "«Кочевники»"), s("«Қан мен тер»", "“Blood and Sweat”", "«Кровь и пот»"), s("«Ақбілек»", "“Akbilek”", "«Акбилек»")], answer: 0 },
    ],
    sources: [{ title: "Wikipedia — Мұхтар Әуезов", url: WIKI("kk", "Мұхтар Әуезов") }],
    tone: { bg: "#2b2a1c", accent: "#d5cf98" },
  },
  {
    slug: "kanysh-satbayev",
    name: s("Қаныш Сәтбаев", "Kanysh Satbayev", "Каныш Сатпаев"),
    mono: "ҚС",
    years: s("1899–1964", "1899–1964", "1899–1964"),
    field: "science",
    role: s("Геолог, академик", "Geologist, academician", "Геолог, академик"),
    summary: s(
      "Жезқазған кен орнын зерттеген геолог, Ғылым академиясының тұңғыш президенті.",
      "The geologist who studied the Zhezkazgan deposit and the first president of the Academy of Sciences.",
      "Геолог, исследовавший Жезказганское месторождение, первый президент Академии наук.",
    ),
    bio: [
      s(
        "Қаныш Сәтбаев Павлодар өңірінде туып, Томск технологиялық институтында тау-кен инженері мамандығын алды. Жас кезінен қазақ даласының жер қойнауын зерттеуді мақсат етті.",
        "Kanysh Satbayev was born in the Pavlodar region and trained as a mining engineer at the Tomsk Technological Institute. From a young age he set out to study the mineral wealth of the Kazakh steppe.",
        "Каныш Сатпаев родился в Павлодарском крае и получил специальность горного инженера в Томском технологическом институте. С молодости поставил целью изучить недра казахской степи.",
      ),
      s(
        "Ол Жезқазғандағы мыс кенінің қоры өте мол екенін дәлелдеп, өңірдің өнеркәсіпке айналуына жол ашты. 1946 жылы Қазақ КСР Ғылым академиясының тұңғыш президенті болып сайланды.",
        "He proved that the copper reserves of Zhezkazgan were vast, opening the way for the region's industry. In 1946 he became the first president of the Academy of Sciences of the Kazakh SSR.",
        "Он доказал огромные запасы меди Жезказгана, открыв путь к промышленному развитию края. В 1946 году стал первым президентом Академии наук Казахской ССР.",
      ),
    ],
    facts: [
      s("Сәтбаев қаласы мен Алматыдағы Сәтбаев университеті оның есімімен аталған.", "The city of Satbayev and Satbayev University in Almaty are named after him.", "В его честь названы город Сатпаев и Satbayev University в Алматы."),
      s("Бір минерал «сәтбаевит» деп аталған.", "A mineral, satpaevite, was named after him.", "В его честь назван минерал сатпаевит."),
    ],
    legacy: s(
      "Қазақстанның тау-кен өнеркәсібі мен ғылымының негізін қалады.",
      "He laid the foundations of Kazakhstan's mining industry and science.",
      "Заложил основы горнодобывающей промышленности и науки Казахстана.",
    ),
    quiz: [
      { q: s("Сәтбаев қай кен орнын зерттеп, атақ алды?", "Which deposit made Satbayev famous?", "Изучение какого месторождения прославило Сатпаева?"), options: [s("Жезқазған", "Zhezkazgan", "Жезказган"), s("Теңіз", "Tengiz", "Тенгиз"), s("Қашаған", "Kashagan", "Кашаган"), s("Екібастұз", "Ekibastuz", "Экибастуз")], answer: 0 },
      { q: s("1946 жылы Сәтбаев қандай қызметке сайланды?", "What did Satbayev become in 1946?", "Кем стал Сатпаев в 1946 году?"), options: [s("Ғылым академиясының тұңғыш президенті", "First president of the Academy of Sciences", "Первый президент Академии наук"), s("Университет ректоры", "University rector", "Ректор университета"), s("Министр", "Minister", "Министр"), s("Театр директоры", "Theatre director", "Директор театра")], answer: 0 },
    ],
    sources: [{ title: "Wikipedia — Қаныш Сәтбаев", url: WIKI("kk", "Қаныш Сәтбаев") }],
    tone: { bg: "#1f2a26", accent: "#9fc9b3" },
  },
  {
    slug: "baurzhan-momyshuly",
    name: s("Бауыржан Момышұлы", "Baurzhan Momyshuly", "Бауыржан Момышулы"),
    mono: "БМ",
    years: s("1910–1982", "1910–1982", "1910–1982"),
    field: "hero",
    role: s("Офицер, жазушы, Кеңес Одағының Батыры", "Officer, writer, Hero of the Soviet Union", "Офицер, писатель, Герой Советского Союза"),
    summary: s(
      "1941 жылы Мәскеуді қорғаған Панфилов дивизиясының батыры.",
      "A hero of the Panfilov Division who defended Moscow in 1941.",
      "Герой Панфиловской дивизии, защищавший Москву в 1941 году.",
    ),
    bio: [
      s(
        "Бауыржан Момышұлы Жамбыл облысында туған. 1941 жылы Алматыда жасақталған 316-атқыштар дивизиясының (кейін 8-гвардиялық Панфилов дивизиясы) құрамында Мәскеу түбіндегі шайқастарға қатысты.",
        "Baurzhan Momyshuly was born in the Zhambyl region. In 1941 he fought in the battles near Moscow with the 316th Rifle Division, formed in Almaty (later the 8th Guards Panfilov Division).",
        "Бауыржан Момышулы родился в Жамбылской области. В 1941 году воевал под Москвой в составе 316-й стрелковой дивизии, сформированной в Алма-Ате (позже 8-я гвардейская Панфиловская дивизия).",
      ),
      s(
        "Оның ерлігі Александр Бектің «Волоколам тас жолы» повесінде суреттелді. Соғыстан кейін «Артымызда Мәскеу» т.б. кітаптар жазды. Кеңес Одағының Батыры атағы оған 1990 жылы, қайтыс болғаннан кейін берілді.",
        "His courage was described in Alexander Bek's novel “Volokolamsk Highway”. After the war he wrote books including “Moscow Is Behind Us”. He was named a Hero of the Soviet Union posthumously in 1990.",
        "Его подвиг описан в повести Александра Бека «Волоколамское шоссе». После войны он написал книги, в том числе «За нами Москва». Звание Героя Советского Союза присвоено ему посмертно в 1990 году.",
      ),
    ],
    facts: [
      s("«Ұшқан ұя» повесінде балалық шағы мен әулеті туралы жазды.", "In the novella “Ushkan Uya” (The Nest We Left) he wrote about his childhood and family.", "В повести «Ұшқан ұя» он написал о детстве и своей семье."),
    ],
    legacy: s(
      "Батылдық пен адалдықтың үлгісі ретінде құрметтеледі.",
      "Honoured as a model of courage and integrity.",
      "Почитается как образец мужества и честности.",
    ),
    quiz: [
      { q: s("1941 жылы Момышұлы қай қаланы қорғауға қатысты?", "Which city did Momyshuly help defend in 1941?", "Какой город защищал Момышулы в 1941 году?"), options: [s("Мәскеу", "Moscow", "Москва"), s("Сталинград", "Stalingrad", "Сталинград"), s("Киев", "Kyiv", "Киев"), s("Берлин", "Berlin", "Берлин")], answer: 0 },
      { q: s("Момышұлына Кеңес Одағының Батыры атағы қашан берілді?", "When was Momyshuly named Hero of the Soviet Union?", "Когда Момышулы присвоили звание Героя Советского Союза?"), options: [s("1942", "1942", "1942"), s("1945", "1945", "1945"), s("1965", "1965", "1965"), s("1990", "1990", "1990")], answer: 3 },
    ],
    sources: [{ title: "Wikipedia — Бауыржан Момышұлы", url: WIKI("kk", "Бауыржан Момышұлы") }],
    tone: { bg: "#2a2020", accent: "#d9a89a" },
  },
  {
    slug: "aliya-moldagulova",
    name: s("Әлия Молдағұлова", "Aliya Moldagulova", "Алия Молдагулова"),
    mono: "ӘМ",
    years: s("1925–1944", "1925–1944", "1925–1944"),
    field: "hero",
    role: s("Мерген, Кеңес Одағының Батыры", "Sniper, Hero of the Soviet Union", "Снайпер, Герой Советского Союза"),
    summary: s(
      "18 жасында қаза тапқан мерген қыз.",
      "A sniper who fell in battle at the age of 18.",
      "Девушка-снайпер, погибшая в 18 лет.",
    ),
    bio: [
      s(
        "Әлия Ақтөбе облысында туып, ерте жетім қалды. Ленинградта нағашысының қолында өсті. Соғыс басталғанда майданға сұранып, Орталық әйелдер мергендер мектебін бітірді.",
        "Aliya was born in the Aktobe region and was orphaned early. She grew up in Leningrad with her uncle. When the war began she asked to go to the front and graduated from the Central Women's Sniper School.",
        "Алия родилась в Актюбинской области и рано осиротела. Росла в Ленинграде у дяди. С началом войны попросилась на фронт и окончила Центральную женскую школу снайперов.",
      ),
      s(
        "1944 жылғы 14 қаңтарда Псков облысындағы Новосокольники маңындағы шайқаста ерлікпен қаза тапты. Сол жылы оған Кеңес Одағының Батыры атағы берілді.",
        "She was killed in action on 14 January 1944 near Novosokolniki in the Pskov region. That same year she was posthumously named a Hero of the Soviet Union.",
        "Погибла в бою 14 января 1944 года под Новосокольниками в Псковской области. В том же году ей посмертно присвоено звание Героя Советского Союза.",
      ),
    ],
    facts: [
      s("Алматы мен Ақтөбеде Әлияға ескерткіштер орнатылған.", "Monuments to Aliya stand in Almaty and Aktobe.", "Памятники Алие установлены в Алматы и Актобе."),
    ],
    legacy: s(
      "Қазақ қыздарының ерлігінің символы.",
      "A symbol of the courage of Kazakh women.",
      "Символ мужества казахских девушек.",
    ),
    quiz: [
      { q: s("Әлия Молдағұлова майданда кім болды?", "What was Aliya Moldagulova's role at the front?", "Кем была Алия Молдагулова на фронте?"), options: [s("Мерген", "Sniper", "Снайпер"), s("Ұшқыш", "Pilot", "Лётчица"), s("Дәрігер", "Doctor", "Врач"), s("Байланысшы", "Radio operator", "Связистка")], answer: 0 },
    ],
    sources: [{ title: "Wikipedia — Әлия Молдағұлова", url: WIKI("kk", "Әлия Молдағұлова") }],
    tone: { bg: "#281f26", accent: "#cfa7c1" },
  },
  {
    slug: "manshuk-mametova",
    name: s("Мәншүк Мәметова", "Manshuk Mametova", "Маншук Маметова"),
    mono: "ММ",
    years: s("1922–1943", "1922–1943", "1922–1943"),
    field: "hero",
    role: s("Пулеметші, Кеңес Одағының Батыры", "Machine gunner, Hero of the Soviet Union", "Пулемётчица, Герой Советского Союза"),
    summary: s(
      "Кеңес Одағының Батыры атанған тұңғыш қазақ қызы.",
      "The first Kazakh woman to be named a Hero of the Soviet Union.",
      "Первая казахская девушка — Герой Советского Союза.",
    ),
    bio: [
      s(
        "Мәншүк Батыс Қазақстан облысының Орда ауданында туып, Алматыда апасы Әминаның отбасында өсті. Медициналық институтта оқып, 1942 жылы майданға аттанды.",
        "Manshuk was born in the Orda district of the West Kazakhstan region and grew up in Almaty in the family of her aunt Amina. She studied at the medical institute and went to the front in 1942.",
        "Маншук родилась в Урдинском районе Западно-Казахстанской области и выросла в Алма-Ате в семье тёти Амины. Училась в медицинском институте и в 1942 году ушла на фронт.",
      ),
      s(
        "Ол 21-гвардиялық атқыштар дивизиясында пулеметші болды. 1943 жылғы 15 қазанда Невель қаласы үшін шайқаста жаралы бола тұра соңғы демі қалғанша атысып, қаза тапты. 1944 жылы оған Кеңес Одағының Батыры атағы берілді.",
        "She served as a machine gunner in the 21st Guards Rifle Division. On 15 October 1943, in the battle for the town of Nevel, she kept firing though wounded until she was killed. In 1944 she was posthumously named a Hero of the Soviet Union.",
        "Она служила пулемётчицей в 21-й гвардейской стрелковой дивизии. 15 октября 1943 года в бою за город Невель, будучи раненой, вела огонь до последнего и погибла. В 1944 году ей посмертно присвоено звание Героя Советского Союза.",
      ),
    ],
    facts: [
      s("Мәншүк — Батыс Қазақстанның, Орал өңірінің перзенті.", "Manshuk was a daughter of West Kazakhstan, the Oral region.", "Маншук — уроженка Западного Казахстана, Уральского края."),
    ],
    legacy: s(
      "Есімі мектептерге, көшелерге және ескерткіштерге берілген.",
      "Schools, streets and monuments across Kazakhstan bear her name.",
      "Её имя носят школы, улицы и памятники по всему Казахстану.",
    ),
    quiz: [
      { q: s("Мәншүк Мәметова майданда кім болды?", "What was Manshuk Mametova's role at the front?", "Кем была Маншук Маметова на фронте?"), options: [s("Пулеметші", "Machine gunner", "Пулемётчица"), s("Мерген", "Sniper", "Снайпер"), s("Танкист", "Tank driver", "Танкистка"), s("Ұшқыш", "Pilot", "Лётчица")], answer: 0 },
      { q: s("Мәншүк қай облыста туған?", "In which region was Manshuk born?", "В какой области родилась Маншук?"), options: [s("Ақтөбе", "Aktobe", "Актюбинская"), s("Батыс Қазақстан", "West Kazakhstan", "Западно-Казахстанская"), s("Павлодар", "Pavlodar", "Павлодарская"), s("Жамбыл", "Zhambyl", "Жамбылская")], answer: 1 },
    ],
    sources: [{ title: "Wikipedia — Мәншүк Мәметова", url: WIKI("kk", "Мәншүк Мәметова") }],
    tone: { bg: "#2c1c1a", accent: "#e1a58f" },
  },
];

export const personBySlug = (slug: string) => people.find((p) => p.slug === slug);
