"use client";

import { BookmarkCheck, BookmarkPlus, Volume2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { useKazakhVoice } from "@/lib/speech";
import type { VocabItem } from "@/data/types";

export function WordList({ words, source, tone = "paper" }: { words: VocabItem[]; source: string; tone?: "paper" | "dark" }) {
  const { t, tr, lang } = useI18n();
  const { vocab } = useProgress();
  const speak = useKazakhVoice();
  const dark = tone === "dark";
  return (
    <div>
      <ul className={`divide-y ${dark ? "divide-ivory/10" : "divide-forest/10"}`}>
        {words.map((w) => {
          const has = vocab.some((v) => v.id === w.id);
          return (
            <li key={w.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p lang="kk" className="font-serif text-[1.35rem] leading-tight">
                  {w.word}
                </p>
                {lang !== "kk" && <p className={`text-sm ${dark ? "text-ivory/55" : "text-forest/60"}`}>{tr(w.meaning)}</p>}
              </div>
              <button
                type="button"
                onClick={() => speak?.(w.word)}
                disabled={!speak}
                title={speak ? t("common.listen") : t("common.noAudio")}
                aria-label={`${t("common.listen")}: ${w.word}`}
                className={`grid h-10 w-10 place-items-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${dark ? "border-ivory/15 hover:border-gold" : "border-forest/15 hover:border-forest"}`}
              >
                <Volume2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => (has ? progress.removeWord(w.id) : progress.addWord({ id: w.id, word: w.word, meaning: w.meaning, source }))}
                aria-pressed={has}
                aria-label={`${has ? t("common.wordAdded") : t("common.addWord")}: ${w.word}`}
                className={`flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors ${
                  has ? (dark ? "border-gold bg-gold text-museum" : "border-forest bg-forest text-ivory") : dark ? "border-ivory/15 hover:border-gold" : "border-forest/15 hover:border-forest"
                }`}
              >
                {has ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                <span className="hidden sm:inline">{has ? t("common.wordAdded") : t("common.addWord")}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {!speak && <p className={`mt-3 text-xs ${dark ? "text-ivory/45" : "text-forest/50"}`}>{t("common.noAudio")}</p>}
    </div>
  );
}
