"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, Check, Clock, Flame, Landmark, RotateCcw, Shuffle, Trophy, UsersRound, Volume2, VolumeX, X, Type } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { buildRound, TOPICS, type GameQ, type Topic } from "@/lib/gameQuestions";
import { sfx, stopAll } from "@/lib/instruments";
import { PageHeader } from "@/components/ui/PageHeader";
import { HornMark } from "@/components/art/Ornament";
import type { UIKey } from "@/data/ui";

const ROUND = 10;
const LIMIT = 20; // seconds per question
const TOPIC_ICON: Record<Topic, React.ComponentType<{ className?: string }>> = {
  mix: Shuffle,
  museum: Landmark,
  history: BookOpen,
  people: UsersRound,
  words: Type,
};
const multiplier = (streak: number) => (streak >= 5 ? 2 : streak >= 3 ? 1.5 : 1);

type Phase = "menu" | "play" | "done";
type Answer = { picked: number | null; gained: number };

export function QuizGame() {
  const { t, tr } = useI18n();
  const best = useProgress().game ?? {};
  const [phase, setPhase] = useState<Phase>("menu");
  const [topic, setTopic] = useState<Topic>("mix");
  const [qs, setQs] = useState<GameQ[]>([]);
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [left, setLeft] = useState(LIMIT);
  const [sound, setSound] = useState(true);
  const [result, setResult] = useState<{ gain: number; isBest: boolean; prev: number } | null>(null);
  const started = useRef(0);
  const locked = useRef(false);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const q = qs[i];

  useEffect(() => () => stopAll(), []);

  const start = (tp: Topic = topic) => {
    setTopic(tp);
    setQs(buildRound(tp, ROUND));
    setI(0);
    setAnswer(null);
    setPoints(0);
    setStreak(0);
    setCorrect(0);
    setLeft(LIMIT);
    setResult(null);
    started.current = Date.now();
    locked.current = false;
    setPhase("play");
    window.scrollTo({ top: 0 });
  };

  const choose = useCallback(
    (k: number | null) => {
      if (!q || answer || locked.current) return;
      locked.current = true;
      const secs = Math.max(0, LIMIT - (Date.now() - started.current) / 1000);
      if (k === q.answer) {
        const st = streak + 1;
        const gained = Math.round((100 + Math.floor(secs) * 5) * multiplier(st));
        setStreak(st);
        setCorrect((c) => c + 1);
        setPoints((p) => p + gained);
        setAnswer({ picked: k, gained });
        if (sound) sfx.correct();
      } else {
        setStreak(0);
        setAnswer({ picked: k, gained: 0 });
        if (sound) sfx.wrong();
      }
      window.setTimeout(() => nextBtn.current?.focus(), 30);
    },
    [q, answer, streak, sound],
  );

  // countdown
  useEffect(() => {
    if (phase !== "play" || answer) return;
    const id = window.setInterval(() => {
      const remain = LIMIT - (Date.now() - started.current) / 1000;
      if (remain <= 0) {
        setLeft(0);
        choose(null);
      } else setLeft(Math.ceil(remain));
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, answer, choose]);

  const next = () => {
    if (i + 1 < qs.length) {
      setI(i + 1);
      setAnswer(null);
      setLeft(LIMIT);
      started.current = Date.now();
      locked.current = false;
    } else {
      const r = progress.recordGame(topic, points, correct);
      setResult(r);
      setPhase("done");
      if (sound && r.isBest) sfx.fanfare();
    }
  };

  // keyboard: 1–4 answer, Enter continues
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const n = Number(e.key);
      if (!answer && n >= 1 && n <= (q?.options.length ?? 0)) choose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, answer, q, choose]);

  const topicName = (tp: Topic) => t(`game.t.${tp}` as UIKey);

  const SoundToggle = (
    <button
      type="button"
      onClick={() => setSound((v) => !v)}
      aria-pressed={sound}
      className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 hover:border-gold hover:text-ivory"
    >
      {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      <span className="sr-only">{t("game.sound")}</span>
    </button>
  );

  /* ── menu ── */
  if (phase === "menu")
    return (
      <div className="felt relative min-h-svh bg-forest text-ivory">
        <PageHeader title={t("game.title")} sub={t("game.sub")} />
        <div className="gutter mx-auto max-w-[1600px] pb-32">
          <h2 className="mb-5 text-sm font-semibold text-ivory/60">{t("game.topic")}</h2>
          <div role="radiogroup" aria-label={t("game.topic")} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOPICS.map((tp) => {
              const Icon = TOPIC_ICON[tp];
              const on = topic === tp;
              return (
                <button
                  key={tp}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setTopic(tp)}
                  onDoubleClick={() => start(tp)}
                  className={`flex flex-col items-start gap-6 rounded-[var(--radius-md)] border p-6 text-left transition-colors ${on ? "border-gold bg-gold/10" : "border-ivory/15 hover:border-ivory/40"}`}
                >
                  <Icon className={`h-7 w-7 ${on ? "text-gold-bright" : "text-ivory/60"}`} />
                  <span>
                    <span className="font-serif block text-2xl">{topicName(tp)}</span>
                    <span className="mt-1 block text-xs text-ivory/50 tabular-nums">
                      {t("game.best")}: {best[tp] ?? 0} {t("game.points")}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => start()} className="btn btn-gold">
              {t("game.start")}
            </button>
            {SoundToggle}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ivory/55">{t("game.rules")}</p>
        </div>
      </div>
    );

  /* ── results ── */
  if (phase === "done")
    return (
      <div className="felt relative grid min-h-svh place-items-center bg-forest px-6 pb-20 pt-[calc(var(--nav-h)+3rem)] text-ivory">
        <div className="pop-in w-full max-w-xl text-center">
          <HornMark className="mx-auto h-10 w-10 text-gold" />
          <p className="mt-6 text-sm text-ivory/60">
            {t("game.finish")} · {topicName(topic)}
          </p>
          <p className="font-serif mt-3 text-[clamp(4rem,2.5rem+6vw,8rem)] font-light leading-none tabular-nums text-gold-bright">{points}</p>
          <p className="mt-2 text-ivory/70">{t("game.points")}</p>
          <p className="mt-6 text-lg tabular-nums">
            {correct} / {qs.length} {t("game.correctOf")}
          </p>
          {result?.isBest && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-museum">
              <Trophy className="h-4 w-4" />
              {t("game.newBest")}
            </p>
          )}
          {!result?.isBest && (
            <p className="mt-4 text-sm text-ivory/55 tabular-nums">
              {t("game.best")}: {Math.max(result?.prev ?? 0, points)} {t("game.points")}
            </p>
          )}
          {!!result?.gain && <p className="mt-2 text-sm text-gold-bright">+{result.gain} XP</p>}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => start()} className="btn btn-gold">
              <RotateCcw className="h-4 w-4" />
              {t("game.again")}
            </button>
            <button type="button" onClick={() => setPhase("menu")} className="btn btn-line">
              {t("game.change")}
            </button>
          </div>
        </div>
      </div>
    );

  /* ── playing ── */
  const mult = multiplier(streak);
  return (
    <div className="felt relative min-h-svh bg-forest text-ivory">
      <div className="gutter mx-auto max-w-4xl pb-24 pt-[calc(var(--nav-h)+2.5rem)]">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <span className="text-ivory/60 tabular-nums">
            {topicName(topic)} · {i + 1} / {qs.length}
          </span>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 tabular-nums ${streak >= 3 ? "bg-gold text-museum" : "border border-ivory/15 text-ivory/70"}`} title={t("game.streak")}>
              <Flame className="h-4 w-4" />
              {streak}
              {mult > 1 && <b>×{mult}</b>}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 px-3 py-1.5 tabular-nums">
              <Trophy className="h-4 w-4 text-gold" />
              {points}
            </span>
            {SoundToggle}
          </div>
        </div>

        {/* progress dots */}
        <ol className="mt-6 flex gap-1.5" aria-hidden>
          {qs.map((_, k) => (
            <li key={k} className={`h-1 flex-1 rounded-full ${k < i ? "bg-gold" : k === i ? "bg-ivory/70" : "bg-ivory/15"}`} />
          ))}
        </ol>

        {/* timer */}
        <div className="mt-8 flex items-center gap-3">
          <Clock className={`h-4 w-4 ${left <= 5 && !answer ? "text-madder" : "text-ivory/50"}`} />
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-ivory/10">
            <div
              key={`${i}`}
              className={`absolute inset-0 origin-left rounded-full ${left <= 5 ? "bg-[#d9735f]" : "bg-gold"}`}
              style={{ animation: `game-timer ${LIMIT}s linear forwards`, animationPlayState: answer ? "paused" : "running" }}
            />
          </div>
          <span className="w-8 text-right text-sm tabular-nums text-ivory/70" aria-label={t("game.time")}>
            {left}
          </span>
        </div>

        <h1 key={q.id} className="font-serif pop-in mt-10 text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-light leading-snug" id="game-q">
          {tr(q.q)}
        </h1>

        <div role="radiogroup" aria-labelledby="game-q" className="mt-8 grid gap-3 sm:grid-cols-2">
          {q.options.map((o, k) => {
            const state = !answer ? "idle" : k === q.answer ? "right" : k === answer.picked ? "wrong" : "dim";
            return (
              <button
                key={`${q.id}-${k}`}
                type="button"
                role="radio"
                aria-checked={answer?.picked === k}
                disabled={!!answer}
                onClick={() => choose(k)}
                className={`flex min-h-16 items-center gap-4 rounded-[var(--radius-md)] border px-5 py-3 text-left text-[1rem] transition-[background-color,border-color,opacity,transform] duration-300 ${
                  state === "right"
                    ? "border-emerald bg-emerald text-ivory"
                    : state === "wrong"
                      ? "border-madder bg-madder text-ivory"
                      : state === "dim"
                        ? "border-ivory/10 opacity-40"
                        : "border-ivory/15 bg-ivory/[0.03] hover:-translate-y-0.5 hover:border-gold"
                }`}
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${state === "idle" ? "bg-ivory/10 text-ivory/70" : "bg-ivory/20"}`}>
                  {state === "right" ? <Check className="h-4 w-4" /> : state === "wrong" ? <X className="h-4 w-4" /> : k + 1}
                </span>
                <span className="flex-1">{tr(o)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 min-h-28" aria-live="polite">
          {answer && (
            <div className="pop-in flex flex-wrap items-start justify-between gap-6 rounded-[var(--radius-md)] border border-ivory/10 bg-museum/40 p-5">
              <div className="max-w-xl">
                <p className="font-semibold">
                  {answer.picked === q.answer
                    ? `${t("common.correct")} +${answer.gained}`
                    : `${answer.picked === null ? t("game.timeout") : t("common.wrong")} ${tr(q.options[q.answer])}`}
                </p>
                {q.explain && <p className="mt-1 text-sm leading-relaxed text-ivory/60">{tr(q.explain)}</p>}
              </div>
              <button ref={nextBtn} type="button" onClick={next} className="btn btn-gold shrink-0">
                {i + 1 < qs.length ? t("common.next") : t("game.finish")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
