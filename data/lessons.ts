import type { L } from "@/lib/i18n";
import type { VocabItem } from "./types";

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export type Exercise =
  | { kind: "choice"; q: L; options: L[]; answer: number; explain?: L }
  | { kind: "listen"; word: string; options: string[]; answer: number }
  | { kind: "match"; pairs: string[] }; // ids of vocab items

export type Lesson = {
  slug: string;
  title: L;
  intro: L;
  artifact?: string;
  glyph: string; // artifact slug used for illustration
  xp: number;
  culture: L;
  words: VocabItem[];
  exercises: Exercise[];
};

export const lessons: Lesson[] = [
  {
    slug: "dombyra",
    title: s("Домбыра әлемі", "The world of the dombra", "Мир домбры"),
    intro: s(
      "Домбыраның бөліктерін атап, күй туралы білейік.",
      "Name the parts of the dombra and learn about the küy.",
      "Назовём части домбры и узнаем о кюе.",
    ),
    artifact: "dombra",
    glyph: "dombra",
    xp: 40,
    culture: s(
      "«Нағыз қазақ — қазақ емес, нағыз қазақ — домбыра» деген сөз бар. Домбыра әр үйдің төрінде ілулі тұрған.",
      "A popular saying goes: 'The true Kazakh is the dombra.' A dombra used to hang in the place of honour in every home.",
      "Есть поговорка: «Настоящий казах — это домбра». Домбра висела на почётном месте в каждом доме.",
    ),
    words: [
      { id: "dombyra", word: "домбыра", meaning: s("домбыра", "dombra", "домбра") },
      { id: "ishek", word: "ішек", meaning: s("ішек", "string", "струна") },
      { id: "perne", word: "перне", meaning: s("перне", "fret", "лад") },
      { id: "kui", word: "күй", meaning: s("күй", "instrumental composition", "инструментальная пьеса") },
      { id: "shanak", word: "шанақ", meaning: s("шанақ", "instrument body", "корпус инструмента") },
    ],
    exercises: [
      { kind: "choice", q: s("Дәстүрлі домбыраның неше ішегі бар?", "How many strings does a traditional dombra have?", "Сколько струн у традиционной домбры?"), options: [s("Бір", "One", "Одна"), s("Екі", "Two", "Две"), s("Үш", "Three", "Три")], answer: 1, explain: s("Домбыраның екі ішегі бар.", "The dombra has two strings.", "У домбры две струны.") },
      { kind: "match", pairs: ["dombyra", "ishek", "perne", "kui", "shanak"] },
      { kind: "choice", q: s("«Перне» ағылшынша қалай?", "What is 'perne' in English?", "Как по-русски «перне»?"), options: [s("string", "string", "струна"), s("fret", "fret", "лад"), s("body", "body", "корпус")], answer: 1 },
      { kind: "listen", word: "күй", options: ["күй", "кү", "қой"], answer: 0 },
      { kind: "choice", q: s("Құрманғазы кім болған?", "Who was Kurmangazy?", "Кем был Курмангазы?"), options: [s("Күйші", "A küy composer", "Композитор-кюйши"), s("Хан", "A khan", "Хан"), s("Сәулетші", "An architect", "Архитектор")], answer: 0 },
    ],
  },
  {
    slug: "kiiz-uy",
    title: s("Киіз үйдің бөліктері", "Parts of the yurt", "Части юрты"),
    intro: s(
      "Киіз үйді шаңырақтан есікке дейін атап шығайық.",
      "Let's name the yurt from its crown to its door.",
      "Назовём юрту от шанырака до двери.",
    ),
    artifact: "kiiz-uy",
    glyph: "kiiz-uy",
    xp: 40,
    culture: s(
      "Үйге кірген қонақ табалдырықты баспайды — бұл үйге құрмет белгісі.",
      "A guest entering never steps on the threshold — a sign of respect for the home.",
      "Входя, гость не наступает на порог — это знак уважения к дому.",
    ),
    words: [
      { id: "shanyrak", word: "шаңырақ", meaning: s("шаңырақ", "crown of the yurt", "венец юрты") },
      { id: "uyk", word: "уық", meaning: s("уық", "roof pole", "купольная жердь") },
      { id: "kerege", word: "кереге", meaning: s("кереге", "lattice wall", "решётчатая стена") },
      { id: "esik", word: "есік", meaning: s("есік", "door", "дверь") },
      { id: "tor", word: "төр", meaning: s("төр", "place of honour", "почётное место") },
    ],
    exercises: [
      { kind: "match", pairs: ["shanyrak", "uyk", "kerege", "esik", "tor"] },
      { kind: "choice", q: s("Құрметті қонақ қайда отырады?", "Where does an honoured guest sit?", "Где сидит почётный гость?"), options: [s("Есік алдында", "By the door", "У двери"), s("Төрде", "At the tör", "На төр"), s("Сыртта", "Outside", "Снаружи")], answer: 1 },
      { kind: "listen", word: "кереге", options: ["кереге", "керек", "кеңес"], answer: 0 },
      { kind: "choice", q: s("Түтін қайдан шығады?", "Where does smoke leave the yurt?", "Откуда выходит дым?"), options: [s("Шаңырақтан", "Through the shanyrak", "Через шанырак"), s("Есіктен", "Through the door", "Через дверь"), s("Керегеден", "Through the kerege", "Через кереге")], answer: 0 },
    ],
  },
  {
    slug: "tuster",
    title: s("Түстер мен ою", "Colours and ornament", "Цвета и орнамент"),
    intro: s(
      "Оюдағы түстердің атауы мен мағынасын үйренейік.",
      "Learn the names and meanings of colours in ornament.",
      "Узнаем названия и значения цветов в орнаменте.",
    ),
    artifact: "ornament",
    glyph: "ornament",
    xp: 35,
    culture: s(
      "Көк түс — Мемлекеттік туымыздың түсі, ол бейбіт аспанды білдіреді.",
      "Sky blue is the colour of the State Flag and stands for a peaceful sky.",
      "Голубой — цвет Государственного флага, символ мирного неба.",
    ),
    words: [
      { id: "kok", word: "көк", meaning: s("көк", "blue", "синий") },
      { id: "kyzyl", word: "қызыл", meaning: s("қызыл", "red", "красный") },
      { id: "ak", word: "ақ", meaning: s("ақ", "white", "белый") },
      { id: "sary", word: "сары", meaning: s("сары", "yellow", "жёлтый") },
      { id: "kara", word: "қара", meaning: s("қара", "black", "чёрный") },
    ],
    exercises: [
      { kind: "match", pairs: ["kok", "kyzyl", "ak", "sary", "kara"] },
      { kind: "choice", q: s("Оюда қызыл түс нені білдіреді?", "What does red mean in ornament?", "Что означает красный цвет?"), options: [s("От пен күнді", "Fire and sun", "Огонь и солнце"), s("Суды", "Water", "Воду"), s("Түнді", "Night", "Ночь")], answer: 0 },
      { kind: "listen", word: "көк", options: ["көк", "кек", "күк"], answer: 0 },
      { kind: "choice", q: s("Ақ түс нені білдіреді?", "What does white stand for?", "Что символизирует белый?"), options: [s("Ақиқат пен қуанышты", "Truth and joy", "Истину и радость"), s("Қайғыны", "Grief", "Скорбь"), s("Жерді", "Earth", "Землю")], answer: 0 },
    ],
  },
  {
    slug: "salem",
    title: s("Сәлемдесу", "Greetings", "Приветствия"),
    intro: s(
      "Мұражайға кірген қонақпен қалай амандасамыз?",
      "How do we greet a guest who enters the museum?",
      "Как поприветствовать гостя музея?",
    ),
    glyph: "kiiz-uy",
    xp: 30,
    culture: s(
      "Жасы кіші адам үлкенге бірінші сәлем береді.",
      "The younger person greets the elder first.",
      "Младший первым приветствует старшего.",
    ),
    words: [
      { id: "salemetsiz-be", word: "сәлеметсіз бе", meaning: s("сәлеметсіз бе", "hello (polite)", "здравствуйте") },
      { id: "salem", word: "сәлем", meaning: s("сәлем", "hi", "привет") },
      { id: "rakhmet", word: "рақмет", meaning: s("рақмет", "thank you", "спасибо") },
      { id: "sau-bolynyz", word: "сау болыңыз", meaning: s("сау болыңыз", "goodbye (polite)", "до свидания") },
      { id: "ia", word: "иә", meaning: s("иә", "yes", "да") },
    ],
    exercises: [
      { kind: "match", pairs: ["salemetsiz-be", "salem", "rakhmet", "sau-bolynyz", "ia"] },
      { kind: "choice", q: s("Үлкен кісімен қалай амандасасыз?", "How do you greet an elder?", "Как поздороваться со старшим?"), options: [s("Сәлем", "Сәлем", "Сәлем"), s("Сәлеметсіз бе", "Сәлеметсіз бе", "Сәлеметсіз бе"), s("Сау бол", "Сау бол", "Сау бол")], answer: 1 },
      { kind: "listen", word: "рақмет", options: ["рақмет", "рахат", "құрмет"], answer: 0 },
    ],
  },
  {
    slug: "sandar",
    title: s("Сандар", "Numbers", "Числа"),
    intro: s(
      "Бірден беске дейін санап, асықпен ойнайық.",
      "Count from one to five and play with asyks.",
      "Посчитаем от одного до пяти и сыграем в асыки.",
    ),
    artifact: "asyk",
    glyph: "asyk",
    xp: 30,
    culture: s(
      "Асық ойынында балалар санауды ерте үйренген.",
      "Children learned to count early through asyk games.",
      "В игре в асыки дети рано учились считать.",
    ),
    words: [
      { id: "bir", word: "бір", meaning: s("бір", "one", "один") },
      { id: "eki", word: "екі", meaning: s("екі", "two", "два") },
      { id: "ush", word: "үш", meaning: s("үш", "three", "три") },
      { id: "tort", word: "төрт", meaning: s("төрт", "four", "четыре") },
      { id: "bes", word: "бес", meaning: s("бес", "five", "пять") },
    ],
    exercises: [
      { kind: "match", pairs: ["bir", "eki", "ush", "tort", "bes"] },
      { kind: "choice", q: s("Асықтың неше қыры бар?", "How many sides does an asyk have?", "Сколько сторон у асыка?"), options: [s("Үш", "Three (үш)", "Три (үш)"), s("Төрт", "Four (төрт)", "Четыре (төрт)"), s("Бес", "Five (бес)", "Пять (бес)")], answer: 1 },
      { kind: "listen", word: "екі", options: ["екі", "ешкі", "ет"], answer: 0 },
    ],
  },
];

export const lessonBySlug = (slug: string) => lessons.find((l) => l.slug === slug);
