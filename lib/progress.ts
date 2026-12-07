"use client";

import { useSyncExternalStore } from "react";
import type { L } from "@/lib/i18n";

/** Local-first progress store (guest mode). Persists to localStorage. */
export type VocabEntry = { id: string; word: string; meaning: L; source: string; added: number };
export type Result = { score: number; total: number; at: number };
export type SavedDesign = { id: string; svg: string; at: number };

export type Progress = {
  version: 1;
  xp: number;
  saved: string[];
  vocab: VocabEntry[];
  lessons: Record<string, Result>;
  quizzes: Record<string, Result>;
  yurtFound: string[];
  designs: SavedDesign[];
  guideQuestions: number;
  /** best quiz-game score per topic */
  game: Record<string, number>;
};

const KEY = "tamyr.progress.v1";
const EMPTY: Progress = {
  version: 1,
  xp: 0,
  saved: [],
  vocab: [],
  lessons: {},
  quizzes: {},
  yurtFound: [],
  designs: [],
  guideQuestions: 0,
  game: {},
};

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  if (cache) return cache;
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function commit(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

export const progress = {
  addXp(n: number) {
    const p = load();
    commit({ ...p, xp: p.xp + n });
  },
  toggleSaved(slug: string) {
    const p = load();
    const has = p.saved.includes(slug);
    commit({ ...p, saved: has ? p.saved.filter((s) => s !== slug) : [...p.saved, slug], xp: has ? p.xp : p.xp + 5 });
  },
  addWord(entry: Omit<VocabEntry, "added">) {
    const p = load();
    if (p.vocab.some((v) => v.id === entry.id)) return;
    commit({ ...p, vocab: [...p.vocab, { ...entry, added: Date.now() }], xp: p.xp + 2 });
  },
  removeWord(id: string) {
    const p = load();
    commit({ ...p, vocab: p.vocab.filter((v) => v.id !== id) });
  },
  /** Record a quiz; XP granted only for improvement over the best previous score. */
  recordQuiz(id: string, score: number, total: number) {
    const p = load();
    const prev = p.quizzes[id]?.score ?? 0;
    const gain = Math.max(0, score - prev) * 10;
    const best = Math.max(prev, score);
    commit({ ...p, quizzes: { ...p.quizzes, [id]: { score: best, total, at: Date.now() } }, xp: p.xp + gain });
    return gain;
  },
  completeLesson(id: string, score: number, total: number, xp: number) {
    const p = load();
    const first = !p.lessons[id];
    const prevBest = p.lessons[id]?.score ?? 0;
    const gain = first ? xp : Math.max(0, score - prevBest) * 5;
    commit({
      ...p,
      lessons: { ...p.lessons, [id]: { score: Math.max(prevBest, score), total, at: Date.now() } },
      xp: p.xp + gain,
    });
    return gain;
  },
  findYurtObject(id: string, total: number) {
    const p = load();
    if (p.yurtFound.includes(id)) return false;
    const found = [...p.yurtFound, id];
    const bonus = found.length === total ? 50 : 0;
    commit({ ...p, yurtFound: found, xp: p.xp + 5 + bonus });
    return true;
  },
  saveDesign(svg: string) {
    const p = load();
    const designs = [{ id: crypto.randomUUID(), svg, at: Date.now() }, ...p.designs].slice(0, 6);
    commit({ ...p, designs, xp: p.xp + (p.designs.length === 0 ? 20 : 5) });
  },
  askedGuide() {
    const p = load();
    commit({ ...p, guideQuestions: p.guideQuestions + 1, xp: p.guideQuestions < 5 ? p.xp + 2 : p.xp });
  },
  /** Records a quiz-game round. XP: 2 per correct answer, +15 for a new personal best. */
  recordGame(topic: string, points: number, correct: number) {
    const p = load();
    const prev = p.game?.[topic] ?? 0;
    const isBest = points > prev;
    const gain = correct * 2 + (isBest && points > 0 ? 15 : 0);
    commit({ ...p, game: { ...(p.game ?? {}), [topic]: Math.max(prev, points) }, xp: p.xp + gain });
    return { gain, isBest: isBest && points > 0, prev };
  },
  reset() {
    commit(EMPTY);
  },
};

export function levelFor(xp: number) {
  // gentle curve: 100, 250, 450, 700 ...
  let level = 1;
  let need = 100;
  let floor = 0;
  while (xp >= floor + need) {
    floor += need;
    level += 1;
    need += 50;
  }
  return { level, into: xp - floor, need };
}
