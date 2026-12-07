import type { L } from "@/lib/i18n";

export type ModelKey =
  | "dombra"
  | "yurt"
  | "shanyrak"
  | "kobyz"
  | "saukele"
  | "kamshy"
  | "asyk"
  | "golden"
  | "jewelry"
  | "ornament";

export type CategoryId = "music" | "dwelling" | "dress" | "archaeology" | "games" | "art";

export type Hotspot = { id: string; position: [number, number, number]; title: L; text: L };
export type VocabItem = { id: string; word: string; meaning: L; note?: L };
export type QuizQuestion = { q: L; options: L[]; answer: number; explain?: L };
export type Source = { title: string; url?: string };

export type Palette = { inner: string; mid: string; outer: string; accent: string };

export type Artifact = {
  slug: string;
  model: ModelKey;
  name: L;
  category: CategoryId;
  period: L;
  material: L;
  summary: L;
  description: L;
  history: L;
  hotspots: Hotspot[];
  vocab: VocabItem[];
  quiz: QuizQuestion[];
  related: string[];
  sources: Source[];
  palette: Palette;
};
