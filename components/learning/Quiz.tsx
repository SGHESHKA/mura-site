"use client";

import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import type { QuizQuestion } from "@/data/types";

/** Short multiple-choice quiz. Records the best score and awards XP for improvement. */
export function Quiz({ id, questions, tone = "paper" }: { id: string; questions: QuizQuestion[]; tone?: "paper" | "dark" }) {
  const { t, tr } = useI18n();
  const best = useProgress().quizzes[id];
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState<null | { gain: number }>(null);
  const q = questions[i];
  const dark = tone === "dark";

  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i + 1 < questions.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      const gain = progress.recordQuiz(id, score, questions.length);
      setDone({ gain });
    }
  };
  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(null);
  };

  const muted = dark ? "text-ivory/55" : "text-forest/60";
  const optionBase = dark ? "border-ivory/15 hover:border-gold/70" : "border-forest/15 hover:border-forest/50 bg-white/40";

  if (done)
    return (
      <div className="pop-in" aria-live="polite">
        <p className={`text-sm ${muted}`}>{t("common.score")}</p>
        <p className="font-serif mt-1 text-5xl font-light">
          {score}
          <span className={muted}> / {questions.length}</span>
        </p>
        <p className="mt-3 text-sm">{done.gain > 0 ? `+${done.gain} XP` : best ? `${t("common.score")}: ${best.score}/${best.total}` : ""}</p>
        <button type="button" onClick={restart} className="btn btn-line mt-5">
          <RotateCcw className="h-4 w-4" />
          {t("common.retry")}
        </button>
      </div>
    );

  return (
    <div>
      <div className={`mb-4 flex items-center justify-between text-xs ${muted}`}>
        <span className="tabular-nums">
          {i + 1} / {questions.length}
        </span>
        {best && (
          <span>
            {t("common.score")}: {best.score}/{best.total}
          </span>
        )}
      </div>
      <p className="font-serif text-[1.5rem] leading-snug" id={`${id}-q`}>
        {tr(q.q)}
      </p>
      <div role="radiogroup" aria-labelledby={`${id}-q`} className="mt-5 grid gap-2">
        {q.options.map((o, k) => {
          const state = picked === null ? "idle" : k === q.answer ? "right" : k === picked ? "wrong" : "dim";
          return (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={picked === k}
              disabled={picked !== null}
              onClick={() => choose(k)}
              className={`flex min-h-12 items-center justify-between rounded-[var(--radius-md)] border px-4 text-left text-[0.95rem] transition-colors ${
                state === "right"
                  ? "border-emerald bg-emerald text-ivory"
                  : state === "wrong"
                    ? "border-madder bg-madder text-ivory"
                    : state === "dim"
                      ? `${optionBase} opacity-50`
                      : optionBase
              }`}
            >
              {tr(o)}
              {state === "right" && <Check className="h-4 w-4" />}
              {state === "wrong" && <X className="h-4 w-4" />}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex min-h-12 items-center justify-between gap-4" aria-live="polite">
        {picked !== null && (
          <>
            <p className="pop-in text-sm">
              {picked === q.answer ? t("common.correct") : `${t("common.wrong")} ${tr(q.options[q.answer])}`}
              {q.explain && <span className={`block ${muted}`}>{tr(q.explain)}</span>}
            </p>
            <button type="button" onClick={next} className={`btn ${dark ? "btn-gold" : "btn-forest"} shrink-0`}>
              {t("common.next")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
