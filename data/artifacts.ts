import type { Artifact, CategoryId } from "./types";
import type { L } from "@/lib/i18n";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export const categories: { id: CategoryId; name: L }[] = [
  { id: "music", name: s("Музыка аспаптары", "Instruments", "Инструменты") },
  { id: "dwelling", name: s("Баспана", "Dwelling", "Жилище") },
  { id: "dress", name: s("Киім мен әшекей", "Dress & jewellery", "Одежда и украшения") },
  { id: "archaeology", name: s("Археология", "Archaeology", "Археология") },
  { id: "games", name: s("Ойын мен тұрмыс", "Games & daily life", "Игры и быт") },
  { id: "art", name: s("Қолөнер", "Craft", "Ремесло") },
];

const WIKI = (lang: string, title: string) => `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`;

export const artifacts: Artifact[] = [
  {
    slug: "dombra",
    model: "dombra",
    name: s("Домбыра", "Dombra", "Домбра"),
    category: "music",
    period: s("Ғасырлар бойы; қазіргі пішіні XIX–XX ғғ.", "Centuries-old; modern form 19th–20th c.", "Многовековая; современная форма XIX–XX вв."),
    material: s("Ағаш, ішек, сүйек", "Wood, strings, bone", "Дерево, струны, кость"),
    summary: s(
      "Екі ішекті шертпелі аспап — қазақ музыкасының жүрегі.",
      "A two-string plucked lute — the heart of Kazakh music.",
      "Двухструнный щипковый инструмент — сердце казахской музыки.",
    ),
    description: s(
      "Домбыраның екі ішегі бар, олар дәстүрлі түрде қой ішегінен иіріледі. Мойнына байланған пернелер дыбыс биіктігін белгілейді. Шанағы бір кесек ағаштан ойылып немесе жұқа тақтайлардан құрастырылады. Аймаққа қарай пішіні өзгереді: батыста сопақ, шығыста күрекше пішінді шанақтар кездеседі.",
      "The dombra has two strings, traditionally twisted from sheep gut. Frets tied around the neck mark the pitches. The body is carved from a single block of wood or assembled from thin staves. Its shape varies by region: oval bodies are common in the west, spade-like ones in the east.",
      "У домбры две струны, традиционно из бараньих жил. Лады, навязанные на гриф, задают высоту звука. Корпус выдалбливают из цельного куска дерева или собирают из тонких клёпок. Форма различается по регионам: на западе — овальная, на востоке — лопатообразная.",
    ),
    history: s(
      "Домбырада күй — сөзсіз аспаптық шығарма — орындалады. Құрманғазы Сағырбайұлы (1823–1896) мен Дина Нұрпейісова күйлері бүгін де орындалады. «Қазақтың дәстүрлі домбыра күй өнері» 2014 жылы ЮНЕСКО-ның материалдық емес мәдени мұра тізіміне енді. 2018 жылдан бері шілденің бірінші жексенбісі — Ұлттық домбыра күні.",
      "The dombra carries the küy, an instrumental piece without words. Küys by Kurmangazy Sagyrbayuly (1823–1896) and Dina Nurpeisova are still performed today. The Kazakh traditional art of Dombra Kuy was inscribed on UNESCO's Intangible Cultural Heritage list in 2014. Since 2018 the first Sunday of July is National Dombra Day.",
      "На домбре исполняют кюй — инструментальное произведение без слов. Кюи Курмангазы Сагырбайулы (1823–1896) и Дины Нурпеисовой звучат и сегодня. Искусство домбрового кюя включено в список нематериального наследия ЮНЕСКО в 2014 году. С 2018 года первое воскресенье июля — Национальный день домбры.",
    ),
    hotspots: [
      { id: "shanak", position: [0.34, -1.05, 0.2], title: s("Шанақ", "Shanak — body", "Шанак — корпус"), text: s("Дыбысты күшейтетін қуыс бөлік.", "The hollow body that amplifies the sound.", "Полый корпус, усиливающий звук.") },
      { id: "tiek", position: [0, -1.5, 0.24], title: s("Тиек", "Tiek — bridge", "Тиек — подставка"), text: s("Ішектерді қақпақтан көтеріп тұратын кішкентай тірек.", "A small bridge that lifts the strings above the soundboard.", "Маленькая подставка, поднимающая струны над декой.") },
      { id: "ishek", position: [0.05, -0.6, 0.24], title: s("Ішек", "Ishek — strings", "Ішек — струны"), text: s("Екі ішек әдетте кварта не квинта аралығында бапталады.", "The two strings are usually tuned a fourth or a fifth apart.", "Две струны обычно настраивают в кварту или квинту.") },
      { id: "perne", position: [0, 0.35, 0.12], title: s("Перне", "Perne — frets", "Перне — лады"), text: s("Мойынға байланған ішек пернелер.", "Gut frets tied around the neck.", "Жильные лады, навязанные на гриф.") },
      { id: "kulak", position: [0.16, 1.72, 0.05], title: s("Құлақ", "Kulak — tuning pegs", "Кулак — колки"), text: s("Ішектерді бұрап, баптайтын екі құлақ.", "Two pegs used to tune the strings.", "Два колка для настройки струн.") },
    ],
    vocab: [
      { id: "dombyra", word: "домбыра", meaning: s("домбыра", "dombra", "домбра") },
      { id: "ishek", word: "ішек", meaning: s("ішек", "string", "струна") },
      { id: "perne", word: "перне", meaning: s("перне", "fret", "лад") },
      { id: "kui", word: "күй", meaning: s("күй", "instrumental composition", "инструментальная пьеса") },
      { id: "shanak", word: "шанақ", meaning: s("шанақ", "instrument body", "корпус инструмента") },
    ],
    quiz: [
      { q: s("Дәстүрлі домбыраның неше ішегі бар?", "How many strings does a traditional dombra have?", "Сколько струн у традиционной домбры?"), options: [s("Бір", "One", "Одна"), s("Екі", "Two", "Две"), s("Үш", "Three", "Три"), s("Төрт", "Four", "Четыре")], answer: 1 },
      { q: s("«Күй» дегеніміз не?", "What is a küy?", "Что такое кюй?"), options: [s("Ән", "A song", "Песня"), s("Аспаптық шығарма", "An instrumental piece", "Инструментальная пьеса"), s("Би", "A dance", "Танец")], answer: 1 },
      { q: s("Ұлттық домбыра күні қашан?", "When is National Dombra Day?", "Когда отмечают День домбры?"), options: [s("Шілденің бірінші жексенбісі", "First Sunday of July", "Первое воскресенье июля"), s("22 наурыз", "22 March", "22 марта"), s("16 желтоқсан", "16 December", "16 декабря")], answer: 0 },
    ],
    related: ["kobyz", "ornament", "kiiz-uy"],
    sources: [
      { title: "UNESCO ICH — Kazakh traditional art of Dombra Kuy (2014)" },
      { title: "Wikipedia — Домбыра", url: WIKI("kk", "Домбыра") },
      { title: "Wikipedia — Dombra", url: WIKI("en", "Dombra") },
    ],
    palette: { inner: "#2f5a45", mid: "#143026", outer: "#07110c", accent: "#c29a5b" },
  },
  {
    slug: "kiiz-uy",
    model: "yurt",
    name: s("Киіз үй", "Yurt", "Юрта"),
    category: "dwelling",
    period: s("Көшпелі дәуірден бүгінге дейін", "From the nomadic era to today", "От кочевой эпохи до наших дней"),
    material: s("Ағаш, киіз, жүн бау", "Wood, felt, wool bands", "Дерево, войлок, шерстяные тесьмы"),
    summary: s(
      "Бір сағатта тігілетін, көшкенде түйеге артылатын үй.",
      "A home raised in an hour and carried by camel on migration.",
      "Дом, который ставят за час и перевозят на верблюде.",
    ),
    description: s(
      "Киіз үйдің ағаш сүйегі — кереге, уық, шаңырақ және есік. Оны туырлық, үзік және түндік деп аталатын киіздер жабады. Үйдің көлемі керегенің қанат санымен өлшенеді: «алты қанат үй», «он екі қанат үй». Ағаш бөліктерін үйшілер, киізін әйелдер басқан.",
      "The yurt's wooden frame is made of the lattice wall (kerege), roof poles (uyk), the crown (shanyrak) and the door. It is covered by felts called tuyrlyk, uzik and tundik. Size is counted in lattice sections: a 'six-wing yurt', a 'twelve-wing yurt'. Carpenters made the frame; women pressed the felt.",
      "Деревянный остов юрты — это кереге (решётчатые стены), уыки (жерди купола), шанырак и дверь. Его покрывают войлоками: туырлык, узик и тундик. Размер юрты считают по числу решёток-крыльев: «шестикрылая», «двенадцатикрылая». Остов делали мастера-плотники, войлок валяли женщины.",
    ),
    history: s(
      "Киіз үй — Еуразия даласындағы көшпелі өмірдің басты баспанасы. «Қырғыз және қазақ киіз үйлерін жасаудың дәстүрлі білімі мен дағдылары» 2014 жылы ЮНЕСКО тізіміне енгізілді. Бүгін киіз үй мерекелерде, Наурызда және туризмде қолданылады.",
      "The yurt was the principal dwelling of nomadic life across the Eurasian steppe. 'Traditional knowledge and skills in making Kyrgyz and Kazakh yurts' was inscribed on UNESCO's list in 2014. Today yurts are raised for celebrations, Nauryz and tourism.",
      "Юрта — главное жилище кочевой жизни Евразийской степи. «Традиционные знания и навыки изготовления киргизских и казахских юрт» внесены в список ЮНЕСКО в 2014 году. Сегодня юрты ставят на праздники, Наурыз и для туристов.",
    ),
    hotspots: [
      { id: "shanyrak", position: [0, 0.84, 0], title: s("Шаңырақ", "Shanyrak — crown", "Шанырак — венец"), text: s("Түтін шығып, жарық түсетін дөңгелек төбе.", "The round crown that lets smoke out and light in.", "Круглый венец: выход для дыма и вход для света.") },
      { id: "uyk", position: [0.9, 0.42, 0.36], title: s("Уық", "Uyk — roof poles", "Уык — жерди"), text: s("Керегені шаңыраққа жалғайтын иілген сырықтар.", "Curved poles joining the wall lattice to the crown.", "Изогнутые жерди, соединяющие стены с шаныраком.") },
      { id: "kerege", position: [1.5, -0.55, 0.58], title: s("Кереге", "Kerege — lattice wall", "Кереге — решётка"), text: s("Жиылмалы тор қабырға. Әр бөлігі «қанат» деп аталады.", "A folding lattice wall; each section is called a 'wing'.", "Складная решётчатая стена; каждая секция — «крыло».") },
      { id: "esik", position: [0, -0.5, 1.66], title: s("Есік", "Esik — door", "Есик — дверь"), text: s("Дәстүр бойынша күн шығысқа қаратылады.", "Traditionally faces east, toward the sunrise.", "Традиционно обращена на восток.") },
      { id: "tuyrlyk", position: [-1.6, -0.45, 0.2], title: s("Туырлық", "Tuyrlyk — wall felt", "Туырлык — войлок стен"), text: s("Керегені сырттан орайтын киіз.", "The felt wrapped around the lattice wall.", "Войлок, которым обтягивают стены.") },
    ],
    vocab: [
      { id: "kiiz-uy", word: "киіз үй", meaning: s("киіз үй", "yurt", "юрта") },
      { id: "shanyrak", word: "шаңырақ", meaning: s("шаңырақ", "crown of the yurt", "венец юрты") },
      { id: "uyk", word: "уық", meaning: s("уық", "roof pole", "купольная жердь") },
      { id: "kerege", word: "кереге", meaning: s("кереге", "lattice wall", "решётчатая стена") },
      { id: "kiiz", word: "киіз", meaning: s("киіз", "felt", "войлок") },
    ],
    quiz: [
      { q: s("Киіз үйдің тор қабырғасы қалай аталады?", "What is the yurt's lattice wall called?", "Как называется решётчатая стена юрты?"), options: [s("Уық", "Uyk", "Уык"), s("Кереге", "Kerege", "Кереге"), s("Түндік", "Tundik", "Тундик")], answer: 1 },
      { q: s("Үйдің көлемі неменен өлшенеді?", "How is a yurt's size counted?", "Чем измеряют размер юрты?"), options: [s("Уық ұзындығымен", "By pole length", "Длиной уыков"), s("Кереге қанатының санымен", "By number of lattice wings", "Числом крыльев кереге"), s("Есік биіктігімен", "By door height", "Высотой двери")], answer: 1 },
      { q: s("Есік дәстүрлі түрде қай жаққа қаратылады?", "Which way does the door traditionally face?", "Куда традиционно обращена дверь?"), options: [s("Шығысқа", "East", "На восток"), s("Батысқа", "West", "На запад"), s("Солтүстікке", "North", "На север")], answer: 0 },
    ],
    related: ["shanyrak", "ornament", "dombra"],
    sources: [
      { title: "UNESCO ICH — Traditional knowledge and skills in making Kyrgyz and Kazakh yurts (2014)" },
      { title: "Wikipedia — Киіз үй", url: WIKI("kk", "Киіз_үй") },
      { title: "Wikipedia — Yurt", url: WIKI("en", "Yurt") },
    ],
    palette: { inner: "#6a4a2c", mid: "#2b1f15", outer: "#0e0a07", accent: "#d8b47a" },
  },
  {
    slug: "shanyrak",
    model: "shanyrak",
    name: s("Шаңырақ", "Shanyrak", "Шанырак"),
    category: "dwelling",
    period: s("Ұрпақтан ұрпаққа", "Handed down through generations", "Передаётся из поколения в поколение"),
    material: s("Иілген ағаш", "Bent wood", "Гнутое дерево"),
    summary: s(
      "Киіз үйдің күмбезі және отбасы бірлігінің белгісі.",
      "The crown of the yurt and a symbol of family continuity.",
      "Венец юрты и символ единства семьи.",
    ),
    description: s(
      "Шаңырақ — шеңбер мен оны айқастыра байланған күлдіреуіштерден тұрады. Шеңбердегі ұяларға уықтардың ұшы кигізіледі. Үстінен түндік жабылады, оны ашып-жабу арқылы жарық пен ауаны реттейді.",
      "The shanyrak is a wooden ring with crossing arched bars called küldireuish. Roof poles slot into holes around the ring. A felt cover, the tündik, is pulled open or closed over it to control light and air.",
      "Шанырак — деревянный обод с перекрещенными дугами-кульдиреуишами. В гнёзда обода вставляют концы уыков. Сверху его закрывает войлок тундик: открывая и закрывая его, регулируют свет и воздух.",
    ),
    history: s(
      "Әке шаңырағы әдетте кенже ұлға қалады — «қара шаңырақ» ұғымы осыдан шыққан. Шаңырақ бейнесі Қазақстан Республикасының Мемлекеттік елтаңбасының орталығында орналасқан.",
      "The father's shanyrak traditionally passed to the youngest son — the origin of the expression 'qara shanyraq', the ancestral home. The shanyrak sits at the centre of the State Emblem of Kazakhstan.",
      "Отцовский шанырак традиционно оставался младшему сыну — отсюда понятие «қара шаңырақ», родовой дом. Шанырак изображён в центре Государственного герба Казахстана.",
    ),
    hotspots: [
      { id: "shenber", position: [1.12, 0.02, 0.2], title: s("Шеңбер", "Shenber — rim", "Шенбер — обод"), text: s("Шаңырақтың сыртқы дөңгелек жиегі.", "The outer wooden ring of the crown.", "Внешний деревянный обод венца.") },
      { id: "kuldireuish", position: [0, 0.42, 0], title: s("Күлдіреуіш", "Küldireuish — arches", "Кульдиреуиш — дуги"), text: s("Шеңберді бекітетін айқас доғалар.", "Crossing arches that brace the ring.", "Перекрещенные дуги, укрепляющие обод.") },
      { id: "uya", position: [-1.2, 0, 0.35], title: s("Уық ұясы", "Pole sockets", "Гнёзда для уыков"), text: s("Уықтың ұшы кигізілетін тесіктер.", "Holes where the roof poles are fitted.", "Отверстия, в которые вставляют уыки.") },
    ],
    vocab: [
      { id: "shanyrak", word: "шаңырақ", meaning: s("шаңырақ", "crown of the yurt", "венец юрты") },
      { id: "tundik", word: "түндік", meaning: s("түндік", "felt cover of the crown", "войлок над шаныраком") },
      { id: "kara-shanyrak", word: "қара шаңырақ", meaning: s("қара шаңырақ", "ancestral family home", "родовой дом") },
    ],
    quiz: [
      { q: s("Шаңырақ дәстүр бойынша кімге қалады?", "Who traditionally inherits the shanyrak?", "Кому традиционно достаётся шанырак?"), options: [s("Үлкен ұлға", "The eldest son", "Старшему сыну"), s("Кенже ұлға", "The youngest son", "Младшему сыну"), s("Қызына", "The daughter", "Дочери")], answer: 1 },
      { q: s("Шаңырақ қайда бейнеленген?", "Where is the shanyrak depicted?", "Где изображён шанырак?"), options: [s("Мемлекеттік елтаңбада", "On the State Emblem", "На Государственном гербе"), s("Теңгенің барлығында", "On every coin", "На всех монетах"), s("Еш жерде", "Nowhere", "Нигде")], answer: 0 },
    ],
    related: ["kiiz-uy", "ornament"],
    sources: [
      { title: "Wikipedia — Шаңырақ", url: WIKI("kk", "Шаңырақ") },
      { title: "Wikipedia — Emblem of Kazakhstan", url: WIKI("en", "Emblem_of_Kazakhstan") },
    ],
    palette: { inner: "#5c4a2e", mid: "#241c12", outer: "#0b0906", accent: "#d8b47a" },
  },
  {
    slug: "kobyz",
    model: "kobyz",
    name: s("Қобыз", "Kobyz", "Кобыз"),
    category: "music",
    period: s("Ежелгі дәуір; Қорқыт ата аңыздары", "Ancient; the Korkyt Ata legends", "Древность; легенды о Коркыт-ата"),
    material: s("Ағаш, түйе терісі, жылқы қылы", "Wood, camel skin, horsehair", "Дерево, верблюжья кожа, конский волос"),
    summary: s(
      "Жылқы қылынан тартылған ішекті ысқышты аспап.",
      "A bowed instrument strung with horsehair.",
      "Смычковый инструмент со струнами из конского волоса.",
    ),
    description: s(
      "Қылқобыздың екі ішегі мен ысқышы жылқы қылынан жасалады. Шанағының төменгі бөлігі терімен қапталады, жоғарғы бөлігі ашық қалады. Дыбысы қоңыр әрі ызыңды, табиғат үнін еске салады.",
      "The kyl-kobyz has two strings and a bow made of horsehair. The lower half of its body is covered with skin while the upper half stays open. Its sound is low and humming, close to the voices of nature.",
      "У кыл-кобыза две струны и смычок из конского волоса. Нижняя часть корпуса обтянута кожей, верхняя остаётся открытой. Звук низкий и вибрирующий, напоминающий голоса природы.",
    ),
    history: s(
      "Аңыз бойынша қобызды Қорқыт ата жасаған. Қобызды бақсылар да қолданған. XX ғасырда Дәулет Мықтыбаев пен Жаппас Қаламбаев қобыз өнерін сақтап қалды. «Қорқыт ата мұрасы» 2018 жылы ЮНЕСКО тізіміне енді.",
      "Legend credits Korkyt Ata with creating the kobyz. It was also used by baksy healers. In the 20th century masters such as Daulet Myktybayev and Zhappas Kalambayev kept the tradition alive. The heritage of Korkyt Ata was inscribed by UNESCO in 2018.",
      "По легенде, кобыз создал Коркыт-ата. Им пользовались и баксы-целители. В XX веке традицию сохранили мастера Даулет Мыктыбаев и Жаппас Каламбаев. Наследие Коркыт-ата включено в список ЮНЕСКО в 2018 году.",
    ),
    hotspots: [
      { id: "teri", position: [0, -1.15, 0.36], title: s("Тері", "Skin soundboard", "Кожаная дека"), text: s("Шанақтың төменгі бөлігін жабатын тері.", "Skin stretched over the lower body.", "Кожа, натянутая на нижнюю часть корпуса.") },
      { id: "ashyk", position: [0.3, -0.2, 0.25], title: s("Ашық шанақ", "Open upper body", "Открытая верхняя часть"), text: s("Қобыздың жоғарғы бөлігі ашық қалады.", "The upper body is left open.", "Верхняя часть корпуса открыта.") },
      { id: "kyl", position: [0.03, 0.5, 0.18], title: s("Қыл ішек", "Horsehair strings", "Струны из волоса"), text: s("Әр ішек — бір шоқ жылқы қылы.", "Each string is a bundle of horsehair.", "Каждая струна — пучок конского волоса.") },
      { id: "ysqysh", position: [1.15, -0.4, 0.2], title: s("Ысқыш", "Bow", "Смычок"), text: s("Доға пішінді, қылы тартылған ысқыш.", "An arched bow strung with horsehair.", "Дугообразный смычок с конским волосом.") },
    ],
    vocab: [
      { id: "kobyz", word: "қобыз", meaning: s("қобыз", "kobyz (bowed instrument)", "кобыз") },
      { id: "kyl", word: "қыл", meaning: s("қыл", "horsehair", "конский волос") },
      { id: "ysqysh", word: "ысқыш", meaning: s("ысқыш", "bow", "смычок") },
    ],
    quiz: [
      { q: s("Аңыз бойынша қобызды кім жасаған?", "Who created the kobyz according to legend?", "Кто, по легенде, создал кобыз?"), options: [s("Абай", "Abai", "Абай"), s("Қорқыт ата", "Korkyt Ata", "Коркыт-ата"), s("Құрманғазы", "Kurmangazy", "Курмангазы")], answer: 1 },
      { q: s("Қобыз ішегі неден жасалады?", "What are kobyz strings made of?", "Из чего делают струны кобыза?"), options: [s("Металдан", "Metal", "Металла"), s("Жылқы қылынан", "Horsehair", "Конского волоса"), s("Жібектен", "Silk", "Шёлка")], answer: 1 },
    ],
    related: ["dombra", "ornament"],
    sources: [
      { title: "UNESCO ICH — Heritage of Dede Qorqud / Korkyt Ata / Dede Korkut (2018)" },
      { title: "Wikipedia — Қобыз", url: WIKI("kk", "Қобыз") },
      { title: "Wikipedia — Kobyz", url: WIKI("en", "Kobyz") },
    ],
    palette: { inner: "#4a3a2a", mid: "#1d1711", outer: "#0a0806", accent: "#c29a5b" },
  },
  {
    slug: "saukele",
    model: "saukele",
    name: s("Сәукеле", "Saukele", "Саукеле"),
    category: "dress",
    period: s("XVIII–XIX ғғ. үлгілері", "18th–19th c. examples", "Образцы XVIII–XIX вв."),
    material: s("Киіз, барқыт, күміс, маржан, үкі", "Felt, velvet, silver, coral, owl feathers", "Войлок, бархат, серебро, коралл, перья филина"),
    summary: s(
      "Қалыңдықтың биік, мол безендірілген бас киімі.",
      "The bride's tall, richly decorated headdress.",
      "Высокий, богато украшенный головной убор невесты.",
    ),
    description: s(
      "Сәукеленің негізі киізден тігіліп, сырты барқытпен не шұғамен қапталады. Оны күміс тақталар, маржан, інжу және асыл тастар безендіреді. Төбесіне үкі қадалады, екі жағынан ұзын салпыншақтар түседі. Биіктігі кейде 70 см-ге жетеді.",
      "The saukele is built on a felt base covered with velvet or broadcloth. It is decorated with silver plaques, coral, pearls and gemstones. An owl-feather tuft (üki) crowns the top, and long pendants hang at the sides. Some reach about 70 cm in height.",
      "Основа саукеле — войлок, обтянутый бархатом или сукном. Его украшают серебряные бляхи, кораллы, жемчуг и самоцветы. На макушке — пучок перьев филина (үкі), по бокам спускаются длинные подвески. Высота иногда достигает 70 см.",
    ),
    history: s(
      "Сәукелені қыз ұзатылғанда киген, ол бірнеше жыл бойы әзірленген. Сәукеленің құны кейде көп малға теңелген. Бүгін ол ұлттық үйлену тойларында және сахнада қайта жаңғыруда.",
      "The saukele was worn when a bride left her family home, and could take years to prepare. Its value was sometimes counted in many head of livestock. Today it is returning in national weddings and on stage.",
      "Саукеле надевали, когда невесту провожали из родительского дома; его готовили годами. Его стоимость порой исчислялась большим количеством скота. Сегодня он возвращается на национальных свадьбах и на сцене.",
    ),
    hotspots: [
      { id: "uki", position: [0, 1.5, 0], title: s("Үкі", "Üki — owl feathers", "Үкі — перья филина"), text: s("Тұмар іспетті қорғаныш белгісі саналған.", "Regarded as a protective charm.", "Считались оберегом.") },
      { id: "tana", position: [0.02, 0.15, 0.42], title: s("Күміс тақталар", "Silver plaques", "Серебряные бляхи"), text: s("Ою салынған күміс әшекейлер.", "Silver ornaments engraved with patterns.", "Серебряные украшения с орнаментом.") },
      { id: "mandaisha", position: [0, -1.05, 0.58], title: s("Маңдайша", "Brow band", "Налобная лента"), text: s("Маңдайды көмкеретін безендірілген жиек.", "A decorated band framing the forehead.", "Украшенная лента вдоль лба.") },
      { id: "salpynshak", position: [0.72, -1.35, 0.05], title: s("Салпыншақ", "Side pendants", "Боковые подвески"), text: s("Иыққа дейін түсетін әшекей тізбектер.", "Chains of ornaments falling to the shoulders.", "Цепочки украшений, спускающиеся к плечам.") },
    ],
    vocab: [
      { id: "saukele", word: "сәукеле", meaning: s("сәукеле", "bridal headdress", "свадебный головной убор") },
      { id: "uki", word: "үкі", meaning: s("үкі", "owl feather tuft", "перья филина") },
      { id: "kalyndyk", word: "қалыңдық", meaning: s("қалыңдық", "bride", "невеста") },
      { id: "kumis", word: "күміс", meaning: s("күміс", "silver", "серебро") },
    ],
    quiz: [
      { q: s("Сәукелені кім киеді?", "Who wears the saukele?", "Кто носит саукеле?"), options: [s("Батыр", "A warrior", "Воин"), s("Қалыңдық", "A bride", "Невеста"), s("Бала", "A child", "Ребёнок")], answer: 1 },
      { q: s("Сәукеленің төбесіне не қадалады?", "What crowns the top of a saukele?", "Что венчает саукеле?"), options: [s("Үкі", "Owl feathers", "Перья филина"), s("Жебе", "An arrow", "Стрела"), s("Қоңырау", "A bell", "Колокольчик")], answer: 0 },
    ],
    related: ["ashekei", "golden-man", "ornament"],
    sources: [
      { title: "Wikipedia — Сәукеле", url: WIKI("kk", "Сәукеле") },
      { title: "Wikipedia — Saukele", url: WIKI("en", "Saukele") },
    ],
    palette: { inner: "#6e2a26", mid: "#30120f", outer: "#0f0606", accent: "#e2c08a" },
  },
  {
    slug: "kamshy",
    model: "kamshy",
    name: s("Қамшы", "Kamshy", "Камчы"),
    category: "games",
    period: s("Көшпелі дәуірден бері", "Since the nomadic era", "С кочевой эпохи"),
    material: s("Өрілген былғары, ағаш", "Braided leather, wood", "Плетёная кожа, дерево"),
    summary: s(
      "Атты көшпелінің серігі және құрмет белгісі.",
      "The rider's companion and a mark of respect.",
      "Спутник всадника и знак уважения.",
    ),
    description: s(
      "Қамшы ағаш саптан және бірнеше таспадан өрілген өрімнен тұрады. Сабының ұшында білекке ілетін бүлдірге болады. Шеберлер өрімнің тал санымен және сабының безендірілуімен ерекшеленген.",
      "A kamshy is a wooden handle with a lash braided from several leather strips. A loop at the end of the handle goes around the wrist. Craftsmen were known for the number of strands and the decoration of the handle.",
      "Камчы состоит из деревянной рукояти и плети, сплетённой из нескольких кожаных ремешков. На конце рукояти — петля для запястья. Мастеров отличали по числу прядей и отделке рукояти.",
    ),
    history: s(
      "Қамшы тек атқа мінуге арналмаған: оны үйдің керегесіне іліп қойған, дауда немесе құда түсуде белгі ретінде пайдаланған. Қамшыны басқа біреуге қарай сілтеу әдепсіздік саналған.",
      "The kamshy was not only for riding: it was hung on the yurt wall and used as a token in disputes or matchmaking. Pointing a whip at another person was considered rude.",
      "Камчы служила не только для верховой езды: её вешали на кереге юрты и использовали как знак в спорах и сватовстве. Направлять камчу на человека считалось неучтивым.",
    ),
    hotspots: [
      { id: "sap", position: [-1.15, 0.12, 0.12], title: s("Сап", "Sap — handle", "Сап — рукоять"), text: s("Ағаштан жасалған, кейде сүйекпен әшекейленген.", "Wooden, sometimes inlaid with bone.", "Деревянная, иногда инкрустирована костью.") },
      { id: "orim", position: [0.6, -0.12, 0.1], title: s("Өрім", "Örim — braided lash", "Орим — плеть"), text: s("Бірнеше былғары таспадан өріледі.", "Braided from several leather strips.", "Сплетена из нескольких кожаных ремешков.") },
      { id: "buldirge", position: [-1.9, 0.0, 0.1], title: s("Бүлдірге", "Buldirge — wrist loop", "Бульдирге — петля"), text: s("Білекке ілетін ілмек.", "A loop worn around the wrist.", "Петля, надеваемая на запястье.") },
    ],
    vocab: [
      { id: "kamshy", word: "қамшы", meaning: s("қамшы", "whip", "плеть") },
      { id: "orim", word: "өрім", meaning: s("өрім", "braid", "плетение") },
      { id: "at", word: "ат", meaning: s("ат", "horse", "конь") },
    ],
    quiz: [
      { q: s("Қамшының өрілген бөлігі қалай аталады?", "What is the braided part of the kamshy called?", "Как называется плетёная часть камчи?"), options: [s("Өрім", "Örim", "Орим"), s("Сап", "Sap", "Сап"), s("Тиек", "Tiek", "Тиек")], answer: 0 },
    ],
    related: ["asyk", "kiiz-uy"],
    sources: [{ title: "Wikipedia — Қамшы", url: WIKI("kk", "Қамшы") }],
    palette: { inner: "#4d3322", mid: "#21160f", outer: "#0b0806", accent: "#c29a5b" },
  },
  {
    slug: "asyk",
    model: "asyk",
    name: s("Асық", "Asyk", "Асык"),
    category: "games",
    period: s("Ежелгі дәуірден бүгінге дейін", "From antiquity to today", "С древности до наших дней"),
    material: s("Қой асығы, бояу", "Sheep knucklebone, paint", "Бараний астрагал, краска"),
    summary: s(
      "Қой асығымен ойналатын дәл көздеу ойыны.",
      "An aiming game played with sheep knucklebones.",
      "Игра на меткость с бараньими костями.",
    ),
    description: s(
      "Асықтың төрт қыры бар: алшы, тәйкі, бүк және шік. Ойыншы сақамен — үлкенірек, жиі боялған асықпен — қатардағы асықтарды атып шығарады. Ойын көз мөлшерін, дәлдікті және шыдамдылықты дамытады.",
      "An asyk has four sides: alshy, täiki, bük and shik. A player uses a saqa — a larger, often painted bone — to knock asyks out of a line. The game trains aim, precision and patience.",
      "У асыка четыре стороны: алшы, тайки, бук и шик. Игрок битой-сакой — более крупным, часто окрашенным асыком — выбивает асыки из ряда. Игра развивает глазомер, точность и терпение.",
    ),
    history: s(
      "Асық ойындары Орталық Азия даласында ерте заманнан белгілі. «Қазақтың дәстүрлі асық ойындары» 2017 жылы ЮНЕСКО тізіміне енгізілді. Асық ату Дүниежүзілік көшпенділер ойындарында да бар.",
      "Asyk games have been known across the Central Asian steppe since early times. Kazakh traditional asyk games were inscribed on UNESCO's list in 2017. Asyk atu is also played at the World Nomad Games.",
      "Игры в асыки известны в степях Центральной Азии с давних времён. Казахские традиционные игры в асыки внесены в список ЮНЕСКО в 2017 году. Асык ату есть и на Всемирных играх кочевников.",
    ),
    hotspots: [
      { id: "saka", position: [0, 0.55, 0.35], title: s("Сақа", "Saqa — the striker", "Сака — бита"), text: s("Атуға арналған үлкен, боялған асық.", "A larger painted bone used for shooting.", "Крупный окрашенный асык для броска.") },
      { id: "alshy", position: [-1.05, -0.2, 0.45], title: s("Алшы", "Alshy side", "Сторона алшы"), text: s("Асықтың тегіс қыры.", "The flat side of the knucklebone.", "Плоская сторона асыка.") },
      { id: "tayki", position: [1.1, -0.25, 0.4], title: s("Тәйкі", "Täiki side", "Сторона тайки"), text: s("Алшыға қарама-қарсы қыры.", "The side opposite alshy.", "Сторона напротив алшы.") },
    ],
    vocab: [
      { id: "asyk", word: "асық", meaning: s("асық", "knucklebone", "асык, альчик") },
      { id: "saka", word: "сақа", meaning: s("сақа", "striker bone", "бита") },
      { id: "oiyn", word: "ойын", meaning: s("ойын", "game", "игра") },
    ],
    quiz: [
      { q: s("Асықтың неше қыры бар?", "How many sides does an asyk have?", "Сколько сторон у асыка?"), options: [s("Екі", "Two", "Две"), s("Төрт", "Four", "Четыре"), s("Алты", "Six", "Шесть")], answer: 1 },
      { q: s("Атуға арналған үлкен асық қалай аталады?", "What is the striker bone called?", "Как называется бита?"), options: [s("Сақа", "Saqa", "Сака"), s("Бүк", "Bük", "Бук"), s("Шік", "Shik", "Шик")], answer: 0 },
    ],
    related: ["kamshy", "kiiz-uy"],
    sources: [
      { title: "UNESCO ICH — Kazakh traditional Assyk games (2017)" },
      { title: "Wikipedia — Асық ату", url: WIKI("kk", "Асық_ату") },
    ],
    palette: { inner: "#5a4630", mid: "#221a12", outer: "#0b0906", accent: "#e4cfa6" },
  },
  {
    slug: "golden-man",
    model: "golden",
    name: s("Алтын адам", "The Golden Man", "Золотой человек"),
    category: "archaeology",
    period: s("Сақ дәуірі, б.з.д. V–III ғғ. (шамамен)", "Saka period, c. 5th–3rd c. BCE", "Сакская эпоха, ок. V–III вв. до н. э."),
    material: s("Алтын, ағаш, тері (реконструкция)", "Gold, wood, leather (reconstruction)", "Золото, дерево, кожа (реконструкция)"),
    summary: s(
      "Есік қорғанынан табылған сақ жауынгерінің алтын киімі.",
      "The gold-clad Saka burial from the Issyk kurgan.",
      "Золотое облачение сакского воина из Иссыкского кургана.",
    ),
    description: s(
      "Бас киімі биік, сүйір және алтын әшекейлерге толы: жебелер, қанатты тұлпарлар, таутекелер мен құстар. Киімге мыңдаған алтын тақташалар тігілген. MURA-дағы модель — бас киімнің оңайлатылған, білім беруге арналған реконструкциясы.",
      "The headdress is tall and pointed, covered with gold figures: arrows, winged horses, mountain ibex and birds. Thousands of gold plaques were sewn onto the clothing. The MURA model is a simplified educational reconstruction of the headdress.",
      "Головной убор высокий и остроконечный, покрыт золотыми фигурами: стрелы, крылатые кони, горные козлы и птицы. На одежду были нашиты тысячи золотых бляшек. Модель в MURA — упрощённая образовательная реконструкция головного убора.",
    ),
    history: s(
      "1969–1970 жылдары археолог Кемал Ақышев Алматы маңындағы Есік қорғанын қазып, сақ жерлеуін тапты. Жерлеу мерзімі зерттеушілерде әртүрлі беріледі. Алтын адам — Қазақстан тәуелсіздігінің символдарының бірі; оның бейнесі Алматыдағы Тәуелсіздік монументінде тұр.",
      "In 1969–1970 archaeologist Kemal Akishev excavated the Issyk kurgan near Almaty and found a Saka burial. Researchers date it differently. The Golden Man became a symbol of Kazakhstan's independence and stands atop the Independence Monument in Almaty.",
      "В 1969–1970 годах археолог Кемаль Акишев раскопал Иссыкский курган близ Алматы и обнаружил сакское погребение. Датировки исследователей расходятся. Золотой человек стал символом независимости Казахстана и венчает Монумент Независимости в Алматы.",
    ),
    hotspots: [
      { id: "zhebe", position: [0.0, 0.55, 0.5], title: s("Жебелер", "Arrows", "Стрелы"), text: s("Бас киімнің алдындағы алтын жебелер.", "Gold arrows on the front of the headdress.", "Золотые стрелы на передней части убора.") },
      { id: "tulpar", position: [0.34, -0.55, 0.62], title: s("Қанатты тұлпар", "Winged horses", "Крылатые кони"), text: s("Мүйізді, қанатты тұлпарлар — күш пен қорғаныс белгісі.", "Horned winged horses — signs of power and protection.", "Рогатые крылатые кони — знаки силы и защиты.") },
      { id: "tauteke", position: [0, 1.6, 0], title: s("Таутеке", "Mountain ibex", "Горный козёл"), text: s("Төбедегі кішкентай таутеке мүсіні.", "A small ibex figure at the very top.", "Маленькая фигурка козла на вершине.") },
      { id: "takta", position: [-0.55, -0.65, 0.35], title: s("Алтын тақташалар", "Gold plaques", "Золотые бляшки"), text: s("Тері мен матаға тігілген жұқа алтын жапырақтар.", "Thin gold leaves sewn onto leather and cloth.", "Тонкие золотые пластины, нашитые на кожу и ткань.") },
    ],
    vocab: [
      { id: "altyn", word: "алтын", meaning: s("алтын", "gold", "золото") },
      { id: "qorgan", word: "қорған", meaning: s("қорған", "burial mound", "курган") },
      { id: "tulpar", word: "тұлпар", meaning: s("тұлпар", "legendary steed", "легендарный скакун") },
      { id: "zhebe", word: "жебе", meaning: s("жебе", "arrow", "стрела") },
    ],
    quiz: [
      { q: s("Алтын адам қай қорғаннан табылды?", "Which kurgan was the Golden Man found in?", "В каком кургане нашли Золотого человека?"), options: [s("Есік", "Issyk", "Иссык"), s("Бесшатыр", "Besshatyr", "Бесшатыр"), s("Берел", "Berel", "Берель")], answer: 0 },
      { q: s("Қазбаны кім басқарды?", "Who led the excavation?", "Кто руководил раскопками?"), options: [s("Әлкей Марғұлан", "Alkey Margulan", "Алькей Маргулан"), s("Кемал Ақышев", "Kemal Akishev", "Кемаль Акишев"), s("Шоқан Уәлиханов", "Shokan Ualikhanov", "Чокан Валиханов")], answer: 1 },
    ],
    related: ["saukele", "ashekei", "ornament"],
    sources: [
      { title: "Wikipedia — Есік қорғаны", url: WIKI("kk", "Есік_қорғаны") },
      { title: "Wikipedia — Issyk kurgan", url: WIKI("en", "Issyk_kurgan") },
    ],
    palette: { inner: "#6b5126", mid: "#2a2010", outer: "#0b0905", accent: "#e8c27a" },
  },
  {
    slug: "ashekei",
    model: "jewelry",
    name: s("Ұлттық әшекейлер", "Kazakh jewellery", "Национальные украшения"),
    category: "dress",
    period: s("XIX–XX ғғ. үлгілері", "19th–20th c. examples", "Образцы XIX–XX вв."),
    material: s("Күміс, ақық, маржан", "Silver, carnelian, coral", "Серебро, сердолик, коралл"),
    summary: s(
      "Күмістен соғылған білезік, сақина, сырға және алқа.",
      "Bracelets, rings, earrings and necklaces forged from silver.",
      "Браслеты, кольца, серьги и ожерелья из серебра.",
    ),
    description: s(
      "Зергерлер күмісті жиі қолданған: ол тазалық пен қорғаныс белгісі саналған. Әшекейлерде бедерлеу, қаралау, бүршіктеу және асыл тас орнату тәсілдері қолданылады. Қызыл ақық пен маржан күміс аясында ерекше көрінеді.",
      "Kazakh jewellers favoured silver, considered a sign of purity and protection. Pieces use chasing, niello, granulation and stone setting. Red carnelian and coral stand out against the silver.",
      "Ювелиры чаще всего работали с серебром — символом чистоты и защиты. В изделиях применяли чеканку, чернение, зернь и закрепку камней. Красный сердолик и коралл особенно выразительны на серебре.",
    ),
    history: s(
      "Әшекей әйелдің жасы мен әлеуметтік жағдайын көрсеткен: қызға, келіншекке және ана жасындағы әйелге арналған үлгілер әртүрлі болған. Білезік пен сақина жиі жұп болып жасалған.",
      "Jewellery signalled a woman's age and status: pieces for a girl, a young bride and an older woman differed. Bracelets and rings were often made as matching sets.",
      "Украшения указывали на возраст и статус женщины: для девушки, молодой невестки и зрелой женщины изделия различались. Браслеты и кольца часто делали парными.",
    ),
    hotspots: [
      { id: "bilezik", position: [0.95, 0.1, 0.25], title: s("Білезік", "Bilezik — bracelet", "Билезик — браслет"), text: s("Кең, ою салынған күміс білезік.", "A wide silver bracelet with engraved ornament.", "Широкий серебряный браслет с орнаментом.") },
      { id: "akyk", position: [0, 0.05, 1.0], title: s("Ақық", "Carnelian", "Сердолик"), text: s("Қызыл ақық — жиі қолданылған асыл тас.", "Red carnelian, a favourite stone.", "Красный сердолик — любимый камень мастеров.") },
      { id: "zhuzik", position: [-1.25, -0.6, 0.25], title: s("Жүзік", "Zhüzik — ring", "Жузик — кольцо"), text: s("Білезікпен жұп болып жасалған сақина.", "A ring made as a pair with the bracelet.", "Кольцо, сделанное в пару к браслету.") },
    ],
    vocab: [
      { id: "bilezik", word: "білезік", meaning: s("білезік", "bracelet", "браслет") },
      { id: "syrga", word: "сырға", meaning: s("сырға", "earring", "серьга") },
      { id: "zhuzik", word: "жүзік", meaning: s("жүзік", "ring", "кольцо") },
      { id: "zerger", word: "зергер", meaning: s("зергер", "jeweller", "ювелир") },
    ],
    quiz: [
      { q: s("Қазақ зергерлері ең жиі қай металды қолданған?", "Which metal did Kazakh jewellers use most?", "Какой металл чаще всего использовали ювелиры?"), options: [s("Мыс", "Copper", "Медь"), s("Күміс", "Silver", "Серебро"), s("Темір", "Iron", "Железо")], answer: 1 },
    ],
    related: ["saukele", "golden-man"],
    sources: [{ title: "Wikipedia — Kazakh jewelry", url: WIKI("en", "Kazakh_jewelry") }],
    palette: { inner: "#3e4a46", mid: "#18201d", outer: "#080b0a", accent: "#d9dcd6" },
  },
  {
    slug: "ornament",
    model: "ornament",
    name: s("Қазақ ою-өрнектері", "Kazakh ornament", "Казахский орнамент"),
    category: "art",
    period: s("Сақ дәуірінен бүгінге дейін", "From the Saka era to today", "От сакской эпохи до наших дней"),
    material: s("Киіз, мата, ағаш, металл", "Felt, cloth, wood, metal", "Войлок, ткань, дерево, металл"),
    summary: s(
      "Мүйіз, із және өсімдік пішіндерінен туған таңбалар тілі.",
      "A visual language born from horns, tracks and plants.",
      "Язык знаков, рождённый из рогов, следов и растений.",
    ),
    description: s(
      "Ою киізге, сырмаққа, ағашқа және күміске салынады. Ең танымал мотив — қошқар мүйіз, ол молшылық пен береке белгісі. Түйетабан, құсмұрын, сынықмүйіз сияқты мотивтер де кең тараған. Түстің де мағынасы бар: көк — аспан, қызыл — от пен күн, ақ — ақиқат пен қуаныш.",
      "Ornament appears on felt, quilted rugs, wood and silver. The best-known motif is the ram's horn, qoshqar müiiz, a sign of abundance. Motifs like the camel's foot, bird's beak and broken horn are also widespread. Colours carry meaning too: blue for the sky, red for fire and sun, white for truth and joy.",
      "Орнамент наносят на войлок, сырмаки, дерево и серебро. Самый известный мотив — бараний рог, қошқар мүйіз, знак изобилия. Широко распространены «верблюжий след», «птичий клюв», «сломанный рог». Цвета тоже значимы: синий — небо, красный — огонь и солнце, белый — истина и радость.",
    ),
    history: s(
      "Мүйіз пішінді өрнектер сақ дәуіріндегі «аң стилі» өнерінде кездеседі. Бүгін ою ұлттық брендтерде, сәулетте және Қазақстанның Мемлекеттік туының сабында қолданылады.",
      "Horn-shaped motifs already appear in the Saka 'animal style'. Today ornament appears in national brands, architecture and along the hoist of the State Flag of Kazakhstan.",
      "Рогообразные мотивы встречаются уже в сакском «зверином стиле». Сегодня орнамент используют в национальных брендах, архитектуре и у древка Государственного флага Казахстана.",
    ),
    hotspots: [
      { id: "koshkar", position: [0, 0.15, 0.2], title: s("Қошқар мүйіз", "Ram's horn", "Бараний рог"), text: s("Молшылық пен береке тілегі.", "A wish for abundance and prosperity.", "Пожелание изобилия и достатка.") },
      { id: "zhiek", position: [1.3, -0.95, 0.2], title: s("Жиек", "Border", "Кайма"), text: s("Өрнекті қоршайтын қайталанатын жолақ.", "A repeating band framing the pattern.", "Повторяющаяся лента вокруг узора.") },
      { id: "tuietaban", position: [-0.95, 0.75, 0.2], title: s("Түйетабан", "Camel's foot", "Верблюжий след"), text: s("Жол мен сапардың белгісі.", "A sign of the road and the journey.", "Знак дороги и странствия.") },
    ],
    vocab: [
      { id: "oiu", word: "ою", meaning: s("ою", "ornament motif", "орнамент") },
      { id: "koshkar-muiiz", word: "қошқар мүйіз", meaning: s("қошқар мүйіз", "ram's horn motif", "бараний рог") },
      { id: "syrmak", word: "сырмақ", meaning: s("сырмақ", "quilted felt rug", "стёганый войлочный ковёр") },
      { id: "tus", word: "түс", meaning: s("түс", "colour", "цвет") },
    ],
    quiz: [
      { q: s("«Қошқар мүйіз» нені білдіреді?", "What does the ram's horn motif mean?", "Что означает мотив «бараний рог»?"), options: [s("Молшылықты", "Abundance", "Изобилие"), s("Қайғыны", "Grief", "Скорбь"), s("Соғысты", "War", "Войну")], answer: 0 },
      { q: s("Оюда көк түс нені білдіреді?", "What does blue mean in ornament?", "Что означает синий цвет?"), options: [s("Жерді", "Earth", "Землю"), s("Аспанды", "Sky", "Небо"), s("Отты", "Fire", "Огонь")], answer: 1 },
    ],
    related: ["kiiz-uy", "ashekei", "golden-man"],
    sources: [{ title: "Wikipedia — Қазақ ою-өрнектері", url: WIKI("kk", "Қазақ_ою-өрнектері") }],
    palette: { inner: "#5c2b22", mid: "#24120e", outer: "#0b0605", accent: "#d9a35d" },
  },
];

export const heroSlugs = ["dombra", "kiiz-uy", "saukele", "golden-man"] as const;
export const artifactBySlug = (slug: string) => artifacts.find((a) => a.slug === slug);
