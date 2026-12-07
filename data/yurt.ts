import type { L } from "@/lib/i18n";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export type YurtObject = {
  id: string;
  word: string;
  meaning: L;
  text: L;
  position: [number, number, number];
  /** where the camera looks from when this object is selected */
  view: [number, number, number];
};

export const yurtObjects: YurtObject[] = [
  {
    id: "shanyrak",
    word: "шаңырақ",
    meaning: s("шаңырақ", "crown of the yurt", "венец юрты"),
    text: s(
      "Күн сәулесі шаңырақтан түсіп, керегенің бойымен жылжиды — бұрын уақытты осылай білген.",
      "Sunlight falls through the shanyrak and moves along the walls — people once told the time this way.",
      "Солнечный луч падает через шанырак и движется по стенам — раньше по нему определяли время.",
    ),
    position: [0, 3.55, 0],
    view: [0.1, 1.2, 0.6],
  },
  {
    id: "uyk",
    word: "уық",
    meaning: s("уық", "roof pole", "купольная жердь"),
    text: s(
      "Уықтың төменгі ұшы керегенің басына байланады, жоғарғы ұшы шаңыраққа кигізіледі.",
      "The lower end of each pole is tied to the lattice; the upper end slots into the crown.",
      "Нижний конец уыка привязывают к решётке, верхний вставляют в шанырак.",
    ),
    position: [2.25, 2.65, 0.4],
    view: [-1.2, 1.4, 0.4],
  },
  {
    id: "kerege",
    word: "кереге",
    meaning: s("кереге", "lattice wall", "решётчатая стена"),
    text: s(
      "Кереге жиналғанда ықшам бума болады, ашылғанда тор қабырғаға айналады.",
      "Folded, the kerege is a compact bundle; opened, it becomes the lattice wall.",
      "В сложенном виде кереге — компактная связка, в раскрытом — стена-решётка.",
    ),
    position: [-3.85, 1.0, -0.8],
    view: [-0.6, 1.3, 0.2],
  },
  {
    id: "tekemet",
    word: "текемет",
    meaning: s("текемет", "pressed felt rug", "валяный ковёр"),
    text: s(
      "Текемет жүнді басу арқылы жасалады: өрнек киізбен бірге басылады.",
      "A tekemet is made by pressing wool: the pattern is felted right into it.",
      "Текемет делают валянием шерсти: узор вваливают прямо в войлок.",
    ),
    position: [0.6, 0.06, 1.1],
    view: [0, 2.2, -1.4],
  },
  {
    id: "syrmak",
    word: "сырмақ",
    meaning: s("сырмақ", "quilted mosaic rug", "стёганый ковёр"),
    text: s(
      "Сырмақ түрлі түсті киіз бөліктерінен құралып, сырып тігіледі.",
      "A syrmak is pieced from coloured felt and quilted with stitching.",
      "Сырмак собирают из цветных кусков войлока и простёгивают.",
    ),
    position: [0, 0.07, -2.7],
    view: [0, 1.8, 0.6],
  },
  {
    id: "sandyk",
    word: "сандық",
    meaning: s("сандық", "chest", "сундук"),
    text: s(
      "Сандыққа құнды заттар мен қыздың жасауы салынған. Үстіне жүк жиналған.",
      "Valuables and a bride's dowry were kept in the chest; bedding was stacked on top.",
      "В сундуке хранили ценности и приданое; сверху складывали постель.",
    ),
    position: [-2.05, 0.42, -3.05],
    view: [0.4, 1.3, 0.2],
  },
  {
    id: "dombyra",
    word: "домбыра",
    meaning: s("домбыра", "dombra", "домбра"),
    text: s(
      "Домбыра төрге, көрінетін жерге ілінген — қонақ келсе, күй тартылған.",
      "The dombra hung in a visible place at the tör; when guests came, a küy was played.",
      "Домбра висела на виду у төр; когда приходили гости, звучал кюй.",
    ),
    position: [3.55, 1.25, -1.45],
    view: [0.4, 1.3, 0.6],
  },
  {
    id: "besik",
    word: "бесік",
    meaning: s("бесік", "cradle", "колыбель"),
    text: s(
      "Бесік — сәбидің ағаш төсегі. Баланы бесікке салу тойы «бесік той» деп аталады.",
      "The besik is a baby's wooden cradle. The ceremony of first laying a child in it is the 'besik toi'.",
      "Бесик — деревянная колыбель младенца. Обряд первого укладывания — «бесик той».",
    ),
    position: [-3.0, 0.45, 1.7],
    view: [0.6, 1.3, -0.6],
  },
];
