import type { L, Lang } from "@/lib/i18n";
import { artifacts } from "@/data/artifacts";
import { eras } from "@/data/history";
import { yurtObjects } from "@/data/yurt";
import { lessons } from "@/data/lessons";
import { motifs } from "@/data/ornaments";
import { people } from "@/data/people";

/**
 * Local, verified knowledge base for AI Жолсерік. Every answer is a passage
 * from MURA's own curated content — nothing is generated in offline mode.
 */
export type Doc = { id: string; title: L; body: L; href: string; kind: "artifact" | "history" | "yurt" | "lesson" | "ornament" | "person" };

export const docs: Doc[] = [
  ...artifacts.flatMap((a) => {
    const join = (...xs: L[]): L => ({ kk: xs.map((x) => x.kk).join(" "), en: xs.map((x) => x.en).join(" "), ru: xs.map((x) => x.ru).join(" ") });
    return [
      { id: `${a.slug}-about`, title: a.name, body: join(a.summary, a.description), href: `/museum/${a.slug}`, kind: "artifact" as const },
      { id: `${a.slug}-history`, title: a.name, body: a.history, href: `/museum/${a.slug}`, kind: "artifact" as const },
      ...a.quiz.map((q, i) => ({
        id: `${a.slug}-q${i}`,
        title: a.name,
        body: { kk: `${q.q.kk} ${q.options[q.answer].kk}.`, en: `${q.q.en} ${q.options[q.answer].en}.`, ru: `${q.q.ru} ${q.options[q.answer].ru}.` },
        href: `/museum/${a.slug}`,
        kind: "artifact" as const,
      })),
    ];
  }),
  ...eras.map((e) => ({
    id: `era-${e.id}`,
    title: { kk: `${e.title.kk} (${e.date.kk})`, en: `${e.title.en} (${e.date.en})`, ru: `${e.title.ru} (${e.date.ru})` },
    body: e.text,
    href: `/history#${e.id}`,
    kind: "history" as const,
  })),
  ...yurtObjects.map((o) => ({
    id: `yurt-${o.id}`,
    title: { kk: o.word, en: `${o.word} — ${o.meaning.en}`, ru: `${o.word} — ${o.meaning.ru}` },
    body: o.text,
    href: "/explore/yurt",
    kind: "yurt" as const,
  })),
  ...lessons.map((l) => ({
    id: `lesson-${l.slug}`,
    title: l.title,
    body: {
      kk: `${l.culture.kk} ${l.words.map((w) => w.word).join(", ")}.`,
      en: `${l.culture.en} ${l.words.map((w) => `${w.word} — ${w.meaning.en}`).join("; ")}.`,
      ru: `${l.culture.ru} ${l.words.map((w) => `${w.word} — ${w.meaning.ru}`).join("; ")}.`,
    },
    href: `/learn/${l.slug}`,
    kind: "lesson" as const,
  })),
  ...motifs.map((m) => ({ id: `motif-${m.id}`, title: m.name, body: m.meaning, href: "/workshop", kind: "ornament" as const })),
  ...people.flatMap((p) => {
    const title: L = { kk: `${p.name.kk} (${p.years.kk})`, en: `${p.name.en} (${p.years.en})`, ru: `${p.name.ru} (${p.years.ru})` };
    const join = (...xs: L[]): L => ({ kk: xs.map((x) => x.kk).join(" "), en: xs.map((x) => x.en).join(" "), ru: xs.map((x) => x.ru).join(" ") });
    return [
      { id: `person-${p.slug}`, title, body: join(p.role, p.summary, p.bio[0]), href: `/people/${p.slug}`, kind: "person" as const },
      { id: `person-${p.slug}-2`, title, body: join(...p.bio.slice(1), ...p.facts), href: `/people/${p.slug}`, kind: "person" as const },
    ];
  }),
];

const STOP = new Set(
  "және мен бен пен не неше қандай қалай кім қай қайда қашан деген дегеніміз бұл ол бар ма ме ба бе па пе the a an of is are was what who how many when where which does do did to in on and for about что как кто где когда какой какая какие это сколько ли у в на и о об про".split(" "),
);

export function tokenize(s: string) {
  return (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => w.length > 1 && !STOP.has(w));
}

// Kazakh/Russian are agglutinative/inflected: compare on a short stem.
const stem = (w: string) => (w.length > 5 ? w.slice(0, Math.max(4, Math.ceil(w.length * 0.7))) : w);

type Index = { doc: Doc; title: Set<string>; body: Set<string> };
let index: Index[] | null = null;
function getIndex() {
  if (index) return index;
  index = docs.map((doc) => ({
    doc,
    title: new Set((["kk", "en", "ru"] as Lang[]).flatMap((l) => tokenize(doc.title[l]).map(stem))),
    body: new Set((["kk", "en", "ru"] as Lang[]).flatMap((l) => tokenize(doc.body[l]).map(stem))),
  }));
  return index;
}

export type Hit = { doc: Doc; score: number; snippet: string };

function prefixLen(a: string, b: string) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}
/** Fuzzy stem match tolerant of Kazakh suffixes and final consonant alternation (ішек → ішегі). */
function hasStem(set: Set<string>, q: string) {
  if (set.has(q)) return true;
  if (q.length < 3) return false;
  for (const t of set) {
    if (t.length < 3) continue;
    const need = Math.max(3, Math.min(t.length, q.length) - 1);
    if (prefixLen(t, q) >= need) return true;
  }
  return false;
}

export function search(query: string, lang: Lang, limit = 3): Hit[] {
  const q = [...new Set(tokenize(query).map(stem))];
  if (!q.length) return [];
  const hits = getIndex()
    .map(({ doc, title, body }) => {
      let score = 0;
      for (const t of q) {
        if (hasStem(title, t)) score += 3;
        if (hasStem(body, t)) score += 1;
      }
      // prefer quiz-style facts for direct questions
      if (/-q\d$/.test(doc.id)) score += 0.3;
      return { doc, score };
    })
    .filter((h) => h.score >= Math.max(1, q.length * 0.6))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  return hits.map(({ doc, score }) => ({ doc, score, snippet: bestSentence(doc.body[lang], q) }));
}

function bestSentence(text: string, q: string[]) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  let best = sentences[0];
  let bestScore = -1;
  for (const s of sentences) {
    const toks = new Set(tokenize(s).map(stem));
    const sc = q.filter((t) => hasStem(toks, t)).length;
    if (sc > bestScore) {
      best = s;
      bestScore = sc;
    }
  }
  return best;
}

export const suggestions: Record<Lang, string[]> = {
  kk: ["Домбыраның неше ішегі бар?", "Алтын адам қайдан табылды?", "Шаңырақ нені білдіреді?", "Қазақ хандығы қашан құрылды?"],
  en: ["How many strings does a dombra have?", "Where was the Golden Man found?", "What does the shanyrak symbolise?", "When was the Kazakh Khanate founded?"],
  ru: ["Сколько струн у домбры?", "Где нашли Золотого человека?", "Что символизирует шанырак?", "Когда основано Казахское ханство?"],
};
