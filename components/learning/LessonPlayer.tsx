"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, RotateCcw, Volume2, X } from "lucide-react";
import { useI18n, type L, type Lang } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { useKazakhVoice } from "@/lib/speech";
import { lessonBySlug, type Exercise, type Lesson } from "@/data/lessons";
import type { VocabItem } from "@/data/types";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { WordList } from "./WordList";

/* Visual meanings: colours become swatches, numbers become dots (word–image matching). */
const SWATCH: Record<string, string> = { kok: "#2E7FB8", kyzyl: "#A8322A", ak: "#F5F1E8", sary: "#E0B43C", kara: "#101512" };
const COUNT: Record<string, number> = { bir: 1, eki: 2, ush: 3, tort: 4, bes: 5 };

function Visual({ id, meaning, lang }: { id: string; meaning: L; lang: Lang }) {
  if (SWATCH[id]) return <span className="block h-10 w-16 rounded-md border border-forest/20" style={{ background: SWATCH[id] }} aria-label={meaning.en} />;
  if (COUNT[id])
    return (
      <span className="flex gap-1" aria-label={meaning.en}>
        {Array.from({ length: COUNT[id] }, (_, i) => (
          <span key={i} className="h-3.5 w-3.5 rounded-full bg-bronze" />
        ))}
      </span>
    );
  return <span>{lang === "kk" ? meaning.en : meaning[lang]}</span>;
}

const shuffle = <T,>(xs: T[], seed: number) => {
  const a = [...xs];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function MatchEx({ words, onDone }: { words: VocabItem[]; onDone: (ok: boolean) => void }) {
  const { t, lang } = useI18n();
  const right = useMemo(() => shuffle(words, words.length * 7 + 3), [words]);
  const [pick, setPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const [errors, setErrors] = useState(0);

  const tryMatch = (id: string) => {
    if (!pick) return;
    if (pick === id) {
      const m = [...matched, id];
      setMatched(m);
      setPick(null);
      if (m.length === words.length) setTimeout(() => onDone(errors <= 1), 500);
    } else {
      setMiss(id);
      setErrors((e) => e + 1);
      setTimeout(() => setMiss(null), 500);
    }
  };
  return (
    <div>
      <p className="mb-6 text-forest/65">{t("learn.matchHint")}</p>
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <div className="grid gap-2">
          {words.map((w) => (
            <button
              key={w.id}
              type="button"
              lang="kk"
              disabled={matched.includes(w.id)}
              aria-pressed={pick === w.id}
              onClick={() => setPick(w.id)}
              className={`font-serif min-h-14 rounded-[var(--radius-md)] border px-4 text-left text-xl transition-colors ${matched.includes(w.id) ? "border-emerald/30 bg-emerald/10 text-forest/40" : pick === w.id ? "border-forest bg-forest text-ivory" : "border-forest/15 bg-white/50 hover:border-forest/50"}`}
            >
              {w.word}
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {right.map((w) => (
            <button
              key={w.id}
              type="button"
              disabled={matched.includes(w.id) || !pick}
              onClick={() => tryMatch(w.id)}
              className={`flex min-h-14 items-center rounded-[var(--radius-md)] border px-4 text-left transition-colors disabled:cursor-default ${matched.includes(w.id) ? "border-emerald/30 bg-emerald/10 opacity-50" : miss === w.id ? "border-madder bg-madder/15" : "border-forest/15 bg-white/50 hover:border-forest/50"}`}
            >
              <Visual id={w.id} meaning={w.meaning} lang={lang} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChoiceEx({ ex, onDone }: { ex: Extract<Exercise, { kind: "choice" }>; onDone: (ok: boolean) => void }) {
  const { t, tr } = useI18n();
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div>
      <p className="font-serif text-[clamp(1.6rem,1.2rem+1vw,2.2rem)] leading-snug">{tr(ex.q)}</p>
      <div className="mt-6 grid gap-2">
        {ex.options.map((o, k) => (
          <button
            key={k}
            type="button"
            disabled={picked !== null}
            onClick={() => setPicked(k)}
            className={`flex min-h-14 items-center justify-between rounded-[var(--radius-md)] border px-5 text-left text-lg transition-colors ${picked === null ? "border-forest/15 bg-white/50 hover:border-forest/50" : k === ex.answer ? "border-emerald bg-emerald text-ivory" : k === picked ? "border-madder bg-madder text-ivory" : "border-forest/10 opacity-50"}`}
          >
            {tr(o)}
            {picked !== null && k === ex.answer && <Check className="h-5 w-5" />}
            {picked === k && k !== ex.answer && <X className="h-5 w-5" />}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="pop-in mt-5 flex flex-wrap items-center justify-between gap-4" aria-live="polite">
          <p>
            {picked === ex.answer ? t("common.correct") : `${t("common.wrong")} ${tr(ex.options[ex.answer])}`}
            {ex.explain && <span className="block text-sm text-forest/60">{tr(ex.explain)}</span>}
          </p>
          <button type="button" onClick={() => onDone(picked === ex.answer)} className="btn btn-forest">
            {t("common.next")}
          </button>
        </div>
      )}
    </div>
  );
}

function ListenEx({ ex, words, onDone }: { ex: Extract<Exercise, { kind: "listen" }>; words: VocabItem[]; onDone: (ok: boolean) => void }) {
  const { t, tr } = useI18n();
  const speak = useKazakhVoice();
  const [picked, setPicked] = useState<number | null>(null);
  const target = words.find((w) => w.word === ex.word);
  return (
    <div>
      {speak ? (
        <button type="button" onClick={() => speak(ex.word)} className="btn btn-forest">
          <Volume2 className="h-5 w-5" />
          {t("common.listen")}
        </button>
      ) : (
        <div className="rounded-[var(--radius-md)] border border-bronze/30 bg-ivory-dim p-4 text-sm text-forest/75">
          <p>{t("learn.listeningNo")}</p>
          {target && <p className="font-serif mt-3 text-2xl text-forest">{tr(target.meaning) === target.word ? target.meaning.en : tr(target.meaning)}</p>}
        </div>
      )}
      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        {ex.options.map((o, k) => (
          <button
            key={o}
            type="button"
            lang="kk"
            disabled={picked !== null}
            onClick={() => setPicked(k)}
            className={`font-serif min-h-16 rounded-[var(--radius-md)] border text-2xl transition-colors ${picked === null ? "border-forest/15 bg-white/50 hover:border-forest/50" : k === ex.answer ? "border-emerald bg-emerald text-ivory" : k === picked ? "border-madder bg-madder text-ivory" : "border-forest/10 opacity-50"}`}
          >
            {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="pop-in mt-5 flex items-center justify-between gap-4" aria-live="polite">
          <p>{picked === ex.answer ? t("common.correct") : `${t("common.wrong")} ${ex.options[ex.answer]}`}</p>
          <button type="button" onClick={() => onDone(picked === ex.answer)} className="btn btn-forest">
            {t("common.next")}
          </button>
        </div>
      )}
    </div>
  );
}

function Flashcards({ words, onDone }: { words: VocabItem[]; onDone: () => void }) {
  const { t, tr, lang } = useI18n();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const w = words[i];
  return (
    <div>
      <button
        type="button"
        onClick={() => setFlip((f) => !f)}
        className="relative mx-auto block aspect-[3/2] w-full max-w-lg [perspective:1200px]"
        aria-label={t("learn.flip")}
      >
        <span className={`absolute inset-0 transition-transform duration-700 ease-[var(--ease-museum)] [transform-style:preserve-3d] ${flip ? "[transform:rotateY(180deg)]" : ""}`}>
          <span className="felt absolute inset-0 grid place-items-center rounded-[var(--radius-lg)] bg-forest text-ivory [backface-visibility:hidden]">
            <span lang="kk" className="font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)]">
              {w.word}
            </span>
            <span className="absolute bottom-4 text-xs text-ivory/50">{t("learn.flip")}</span>
          </span>
          <span className="absolute inset-0 grid place-items-center rounded-[var(--radius-lg)] bg-gold p-6 text-museum [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-center">
              <span className="font-serif block text-3xl">{lang === "kk" ? w.meaning.en : tr(w.meaning)}</span>
              {lang !== "en" && <span className="mt-2 block text-sm opacity-70">{w.meaning.en}</span>}
            </span>
          </span>
        </span>
      </button>
      <div className="mx-auto mt-6 flex max-w-lg items-center justify-between">
        <button type="button" disabled={i === 0} onClick={() => (setI(i - 1), setFlip(false))} className="btn btn-line disabled:opacity-30">
          {t("common.back")}
        </button>
        <span className="text-sm tabular-nums text-forest/60">
          {i + 1} / {words.length}
        </span>
        {i + 1 < words.length ? (
          <button type="button" onClick={() => (setI(i + 1), setFlip(false))} className="btn btn-forest">
            {t("common.next")}
          </button>
        ) : (
          <button type="button" onClick={onDone} className="btn btn-forest">
            {t("common.next")}
          </button>
        )}
      </div>
    </div>
  );
}

type Stage = { kind: "intro" } | { kind: "cards" } | { kind: "ex"; i: number } | { kind: "done"; gain: number };

export function LessonPlayer({ slug }: { slug: string }) {
  const { t, tr } = useI18n();
  const p = useProgress();
  const lesson: Lesson | null = useMemo(() => {
    if (slug !== "review") return lessonBySlug(slug) ?? null;
    if (p.vocab.length < 3) return null;
    const words = shuffle(p.vocab, p.vocab.length).slice(0, 6).map((v) => ({ id: v.id, word: v.word, meaning: v.meaning }));
    return {
      slug: "review",
      title: { kk: "Сөздігімді қайталау", en: "Review my words", ru: "Повторение моих слов" },
      intro: { kk: "Сақталған сөздеріңізді қайталаңыз.", en: "Practise the words you saved.", ru: "Повторите сохранённые слова." },
      glyph: "ornament",
      xp: 20,
      culture: { kk: "Қайталау — білім анасы.", en: "A Kazakh proverb: repetition is the mother of learning.", ru: "Казахская пословица: повторение — мать учения." },
      words,
      exercises: [{ kind: "match", pairs: words.map((w) => w.id) }],
    };
  }, [slug, p.vocab]);

  const [stage, setStage] = useState<Stage>({ kind: "intro" });
  const [score, setScore] = useState(0);

  if (!lesson)
    return (
      <div className="paper min-h-svh pt-40">
        <div className="gutter mx-auto max-w-2xl">
          <p className="font-serif text-3xl">{t("learn.myWordsEmpty")}</p>
          <Link href="/learn" className="btn btn-forest mt-8">
            {t("learn.title")}
          </Link>
        </div>
      </div>
    );

  const total = lesson.exercises.length;
  const step = stage.kind === "intro" ? 0 : stage.kind === "cards" ? 1 : stage.kind === "ex" ? 2 + stage.i : total + 2;
  const answer = (ok: boolean) => {
    const s = score + (ok ? 1 : 0);
    setScore(s);
    if (stage.kind === "ex" && stage.i + 1 < total) setStage({ kind: "ex", i: stage.i + 1 });
    else setStage({ kind: "done", gain: progress.completeLesson(lesson.slug, s, total, lesson.xp) });
  };
  const ex = stage.kind === "ex" ? lesson.exercises[stage.i] : null;
  const exTitle = ex ? (ex.kind === "match" ? t("learn.match") : ex.kind === "choice" ? t("learn.choice") : t("learn.listening")) : "";

  return (
    <div className="paper min-h-svh pb-24 pt-[calc(var(--nav-h)+2.5rem)]">
      <div className="gutter mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-forest/60 hover:text-forest">
            <ArrowLeft className="h-4 w-4" />
            {t("learn.title")}
          </Link>
          <span className="text-sm text-forest/50">+{lesson.xp} XP</span>
        </div>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-forest/10" role="progressbar" aria-valuemin={0} aria-valuemax={total + 2} aria-valuenow={step}>
          <div className="h-full bg-emerald transition-[width] duration-700" style={{ width: `${(step / (total + 2)) * 100}%` }} />
        </div>

        <h1 className="font-serif font-narrow mt-10 text-[clamp(2.6rem,1.6rem+3vw,5rem)] font-light leading-none">{tr(lesson.title)}</h1>

        <div className="mt-10">
          {stage.kind === "intro" && (
            <div className="pop-in grid gap-10 md:grid-cols-[1fr_14rem]">
              <div>
                <p className="text-lg text-forest/75">{tr(lesson.intro)}</p>
                <WordList words={lesson.words} source={`lesson-${lesson.slug}`} />
                <button type="button" onClick={() => setStage({ kind: "cards" })} className="btn btn-forest mt-8">
                  {t("learn.flashcards")}
                </button>
              </div>
              <div>
                <div className="grid aspect-[4/5] place-items-center rounded-[var(--radius-sm)] bg-forest text-gold">
                  <ArtifactGlyph slug={lesson.glyph} className="h-4/5" />
                </div>
                <p className="mt-4 border-l-2 border-gold pl-3 text-sm leading-relaxed text-forest/70">{tr(lesson.culture)}</p>
                {lesson.artifact && (
                  <Link href={`/museum/${lesson.artifact}`} className="link-underline mt-3 inline-block text-sm font-semibold">
                    {t("hero.openExhibit")}
                  </Link>
                )}
              </div>
            </div>
          )}
          {stage.kind === "cards" && (
            <div className="pop-in">
              <h2 className="mb-6 text-sm font-semibold text-forest/60">{t("learn.flashcards")}</h2>
              <Flashcards words={lesson.words} onDone={() => setStage({ kind: "ex", i: 0 })} />
            </div>
          )}
          {ex && stage.kind === "ex" && (
            <div key={stage.i} className="pop-in">
              <h2 className="mb-6 text-sm font-semibold text-forest/60">
                {exTitle} · {stage.i + 1}/{total}
              </h2>
              {ex.kind === "match" && <MatchEx words={ex.pairs.map((id) => lesson.words.find((w) => w.id === id)!).filter(Boolean)} onDone={answer} />}
              {ex.kind === "choice" && <ChoiceEx ex={ex} onDone={answer} />}
              {ex.kind === "listen" && <ListenEx ex={ex} words={lesson.words} onDone={answer} />}
            </div>
          )}
          {stage.kind === "done" && (
            <div className="pop-in rounded-[var(--radius-lg)] bg-forest p-8 text-ivory md:p-12">
              <p className="text-sm text-gold-bright">{t("learn.complete")}</p>
              <p className="font-serif mt-3 text-6xl font-light">
                {score}
                <span className="text-ivory/40"> / {total}</span>
              </p>
              <p className="mt-4 text-ivory/70">
                {t("learn.earned")}: <span className="text-gold-bright">+{stage.gain} XP</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => (setScore(0), setStage({ kind: "intro" }))} className="btn btn-line !border-ivory/30 !text-ivory">
                  <RotateCcw className="h-4 w-4" />
                  {t("common.retry")}
                </button>
                <Link href="/learn" className="btn btn-gold">
                  {t("learn.title")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
