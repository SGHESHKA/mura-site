import type { L } from "@/lib/i18n";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

/** A motif is drawn as strokes inside a 100×100 box. `r` rotates a copy around the centre. */
export type MotifPath = { d: string; r?: number };
export type Motif = { id: string; name: L; meaning: L; paths: MotifPath[] };

const rot = (d: string, angles: number[]): MotifPath[] => angles.map((r) => ({ d, r }));

export const motifs: Motif[] = [
  {
    id: "koshkar",
    name: s("Қошқар мүйіз", "Ram's horn", "Бараний рог"),
    meaning: s("Молшылық, береке, күш.", "Abundance, prosperity, strength.", "Изобилие, достаток, сила."),
    paths: [
      { d: "M50 92 L50 60 C50 40 40 28 27 30 C14 32 12 50 23 55 C32 58 38 48 31 42" },
      { d: "M50 60 C50 40 60 28 73 30 C86 32 88 50 77 55 C68 58 62 48 69 42" },
    ],
  },
  {
    id: "synyk",
    name: s("Сынық мүйіз", "Broken horn", "Сломанный рог"),
    meaning: s("Төзімділік пен табандылық.", "Endurance and resolve.", "Стойкость и упорство."),
    paths: [
      { d: "M50 92 V62 H26 V28 H44 V46 H34" },
      { d: "M50 62 H74 V28 H56 V46 H66" },
    ],
  },
  {
    id: "kusmuryn",
    name: s("Құсмұрын", "Bird's beak", "Птичий клюв"),
    meaning: s("Еркіндік пен биіктік.", "Freedom and height.", "Свобода и высота."),
    paths: [
      { d: "M50 92 V58" },
      { d: "M50 58 C40 48 30 48 20 56 C28 38 46 34 50 14 C54 34 72 38 80 56 C70 48 60 48 50 58" },
    ],
  },
  {
    id: "tuietaban",
    name: s("Түйетабан", "Camel's foot", "Верблюжий след"),
    meaning: s("Жол, сапар, ұзақ ғұмыр.", "The road, the journey, long life.", "Дорога, странствие, долголетие."),
    paths: rot("M50 12 C64 12 64 34 50 44 C36 34 36 12 50 12 Z", [0, 90, 180, 270]),
  },
  {
    id: "kun",
    name: s("Күн", "Sun", "Солнце"),
    meaning: s("Өмір, жылу, жарық.", "Life, warmth and light.", "Жизнь, тепло и свет."),
    paths: [
      { d: "M50 36 A14 14 0 1 1 49.99 36 Z" },
      ...rot("M50 6 C56 14 56 22 50 28 C44 22 44 14 50 6 Z", [0, 45, 90, 135, 180, 225, 270, 315]),
    ],
  },
  {
    id: "zhuldyz",
    name: s("Жұлдыз", "Star", "Звезда"),
    meaning: s("Бағдар мен үміт.", "Guidance and hope.", "Ориентир и надежда."),
    paths: [
      ...rot("M50 8 L58 42 L50 50 L42 42 Z", [0, 90, 180, 270]),
      ...rot("M50 22 L54 44 L50 50 L46 44 Z", [45, 135, 225, 315]),
    ],
  },
];

export const swatches = [
  { id: "gold", hex: "#C29A5B", name: s("Алтын", "Gold", "Золото") },
  { id: "ivory", hex: "#F5F1E8", name: s("Ақ", "White", "Белый") },
  { id: "red", hex: "#A8322A", name: s("Қызыл", "Red", "Красный") },
  { id: "blue", hex: "#2E7FB8", name: s("Көк", "Blue", "Синий") },
  { id: "forest", hex: "#244537", name: s("Жасыл", "Green", "Зелёный") },
  { id: "felt", hex: "#2B211A", name: s("Қоңыр", "Brown", "Коричневый") },
  { id: "black", hex: "#101512", name: s("Қара", "Black", "Чёрный") },
  { id: "yellow", hex: "#E0B43C", name: s("Сары", "Yellow", "Жёлтый") },
];
