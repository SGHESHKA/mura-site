import type { L } from "@/lib/i18n";
import type { QuizQuestion } from "@/data/types";
import { artifacts } from "@/data/artifacts";
import { eras } from "@/data/history";
import { people } from "@/data/people";

/** Question bank for the quiz game, built from MURA's own verified content. */
export type Topic = "mix" | "museum" | "history" | "people" | "words";
export const TOPICS: Topic[] = ["mix", "museum", "history", "people", "words"];
export type GameQ = QuizQuestion & { id: string; tag: Exclude<Topic, "mix"> };

const s = (kk: string, en: string, ru: string): L => ({ kk, en, ru });

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Builds a question from a correct answer and a pool of candidates; picks 3 distinct distractors. */
function mcq(id: string, tag: GameQ["tag"], q: L, correct: L, pool: L[], explain?: L): GameQ {
  const wrong = shuffle(pool.filter((p) => p.en !== correct.en && p.kk !== correct.kk))
    .filter((p, i, arr) => arr.findIndex((x) => x.en === p.en) === i)
    .slice(0, 3);
  const options = shuffle([correct, ...wrong]);
  return { id, tag, q, options, answer: options.indexOf(correct), explain };
}

/** Re-shuffles the options of an authored question, keeping track of the answer. */
function reshuffle(id: string, tag: GameQ["tag"], qq: QuizQuestion): GameQ {
  const correct = qq.options[qq.answer];
  const options = shuffle(qq.options);
  return { ...qq, id, tag, options, answer: options.indexOf(correct) };
}

function museum(): GameQ[] {
  const names = artifacts.map((a) => a.name);
  return [
    ...artifacts.flatMap((a) => a.quiz.map((qq, i) => reshuffle(`m-${a.slug}-${i}`, "museum", qq))),
    ...artifacts.map((a) =>
      mcq(
        `m-${a.slug}-what`,
        "museum",
        s(`Қай экспонат туралы айтылған: «${a.summary.kk}»`, `Which exhibit is this: “${a.summary.en}”`, `О каком экспонате речь: «${a.summary.ru}»`),
        a.name,
        names,
      ),
    ),
  ];
}

function history(): GameQ[] {
  const dates = eras.map((e) => e.date);
  const titles = eras.map((e) => e.title);
  return eras.flatMap((e) => [
    mcq(`h-${e.id}-when`, "history", s(`«${e.title.kk}» — қай кезең?`, `When: “${e.title.en}”?`, `Когда: «${e.title.ru}»?`), e.date, dates, e.text),
    mcq(`h-${e.id}-what`, "history", s(`${e.date.kk} — не болды?`, `${e.date.en} — what happened?`, `${e.date.ru} — что произошло?`), e.title, titles, e.text),
  ]);
}

function persons(): GameQ[] {
  const names = people.map((p) => p.name);
  return [
    ...people.flatMap((p) => p.quiz.map((qq, i) => reshuffle(`p-${p.slug}-${i}`, "people", qq))),
    ...people.map((p) =>
      mcq(`p-${p.slug}-who`, "people", s(`Бұл кім? ${p.summary.kk}`, `Who is this? ${p.summary.en}`, `Кто это? ${p.summary.ru}`), p.name, names, p.role),
    ),
    ...people.map((p) =>
      mcq(`p-${p.slug}-years`, "people", s(`Кімнің өмір жылдары: ${p.years.kk}?`, `Whose life spanned ${p.years.en}?`, `Чьи годы жизни: ${p.years.ru}?`), p.name, names),
    ),
  ];
}

function words(): GameQ[] {
  const names = artifacts.map((a) => a.name);
  return artifacts.flatMap((a) => [
    ...a.vocab.map((v) =>
      mcq(
        `w-${a.slug}-${v.id}`,
        "words",
        s(`«${v.word}» сөзі қай экспонатқа қатысты?`, `Which exhibit is the word “${v.word}” connected to?`, `К какому экспонату относится слово «${v.word}»?`),
        a.name,
        names,
        s(`${v.word} — ${v.meaning.kk}`, `${v.word} — ${v.meaning.en}`, `${v.word} — ${v.meaning.ru}`),
      ),
    ),
    ...a.hotspots.map((h) =>
      mcq(
        `w-${a.slug}-hs-${h.id}`,
        "words",
        s(`«${h.title.kk}» — қай экспонаттың бөлігі не белгісі?`, `“${h.title.en}” is a part or mark of which exhibit?`, `«${h.title.ru}» — часть или знак какого экспоната?`),
        a.name,
        names,
        h.text,
      ),
    ),
  ]);
}

export function buildRound(topic: Topic, n = 10): GameQ[] {
  const banks = { museum: museum(), history: history(), people: persons(), words: words() };
  if (topic !== "mix") return shuffle(banks[topic]).slice(0, n);
  // mixed: balance the topics, then shuffle
  const per = Math.ceil(n / 4);
  return shuffle((Object.values(banks) as GameQ[][]).flatMap((b) => shuffle(b).slice(0, per))).slice(0, n);
}
