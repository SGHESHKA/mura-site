"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Search, Shuffle } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { eras } from "@/data/history";
import { artifactBySlug } from "@/data/artifacts";
import { motifs } from "@/data/ornaments";
import { Quiz } from "@/components/learning/Quiz";
import { WordList } from "@/components/learning/WordList";
import { OrnamentArt, DEFAULT_ORNAMENT } from "@/components/workshop/OrnamentArt";
import { HornBand, HornMark } from "@/components/art/Ornament";
import { search, suggestions, type Hit } from "@/lib/knowledge";
import { useReducedMotion } from "@/hooks";
import { MaskedWords } from "./Roots";

/* ── Section 4: timeline preview ─────────────────────────── */
export function HistoryPreview() {
  const { t, tr } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const picks = ["saka", "khanate", "abai", "alash", "independence"].map((id) => eras.find((e) => e.id === id)!);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-era]").forEach((row) => {
        gsap.from(row.querySelectorAll("[data-era-in]"), {
          yPercent: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section ref={ref} aria-labelledby="hist-title" className="paper relative py-28 md:py-36">
      <div className="gutter mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 id="hist-title" className="font-serif font-narrow max-w-3xl text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
            {t("home.history.title")}
          </h2>
          <Link href="/history" className="btn btn-line">
            {t("home.history.cta")}
          </Link>
        </div>
        <ol className="border-t border-forest/15">
          {picks.map((e) => (
            <li key={e.id} data-era className="grid gap-4 border-b border-forest/15 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] md:items-baseline md:gap-10">
              <div className="overflow-hidden">
                <p data-era-in className="font-serif font-narrow text-[clamp(2.2rem,1.4rem+2.6vw,4.25rem)] font-light leading-none text-emerald">
                  {tr(e.date)}
                </p>
              </div>
              <div className="overflow-hidden">
                <div data-era-in>
                  <h3 className="font-serif text-2xl">{tr(e.title)}</h3>
                  <p className="mt-2 max-w-xl text-[0.975rem] leading-relaxed text-forest/70">{tr(e.text)}</p>
                </div>
              </div>
              {e.artifact ? (
                <Link data-era-in href={`/museum/${e.artifact}`} className="link-underline w-fit text-sm font-semibold">
                  {tr(artifactBySlug(e.artifact)?.name)}
                </Link>
              ) : (
                <span />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Section 5: exhibit → word → quiz ─────────────────────── */
const PARTS = [{ id: "shanak" }, { id: "ishek" }, { id: "perne" }];
export function LearnPreview() {
  const { t } = useI18n();
  const dombra = artifactBySlug("dombra")!;
  const [focus, setFocus] = useState<string | null>(null);
  const labels: Record<string, [number, number]> = { shanak: [150, 186], ishek: [130, 128], perne: [130, 66], dombyra: [40, 30] };

  return (
    <section aria-labelledby="learn-title" className="paper relative border-t border-forest/10 py-28 md:py-36">
      <div className="gutter mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 id="learn-title" className="font-serif font-narrow text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
            {t("home.learn.title")}
          </h2>
          <p className="mt-6 max-w-md text-forest/70">{t("home.learn.sub")}</p>
          {/* annotated exhibit drawing */}
          <div className="relative mt-10 max-w-sm">
            <svg viewBox="0 0 200 240" className="w-full text-forest" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
              <path d="M100 228C70 228 58 200 60 178C62 150 84 130 95 112H105C116 130 138 150 140 178C142 200 130 228 100 228Z" className={focus === "shanak" ? "fill-gold/40" : ""} />
              <path d="M95 112V34M105 112V34M94 34L96 10H104L106 34" />
              {[40, 50, 59, 67, 74, 81, 87, 93, 98, 103].map((y) => (
                <path key={y} d={`M95 ${y}H105`} strokeWidth={focus === "perne" ? 3 : 1.4} className={focus === "perne" ? "text-gold" : ""} stroke="currentColor" />
              ))}
              <path d="M98.4 212V12M101.6 212V12" strokeWidth={focus === "ishek" ? 2.6 : 1} className={focus === "ishek" ? "text-gold" : ""} stroke="currentColor" />
              {Object.entries(labels).map(([id, [x, y]]) =>
                id === "dombyra" ? null : <path key={id} d={`M${x - 26} ${y - 4}L${x - 8} ${y - 4}`} opacity={focus === id ? 1 : 0.3} />,
              )}
            </svg>
            {PARTS.map((p) => (
              <button
                type="button"
                key={p.id}
                lang="kk"
                aria-pressed={focus === p.id}
                onClick={() => setFocus((f) => (f === p.id ? null : p.id))}
                onMouseEnter={() => setFocus(p.id)}
                onMouseLeave={() => setFocus(null)}
                className={`font-serif absolute -translate-y-1/2 rounded-full px-3 py-1 text-base transition-colors ${focus === p.id ? "bg-forest text-ivory" : "bg-ivory-dim text-forest hover:bg-forest/10"}`}
                style={{ left: `${(labels[p.id][0] / 200) * 100}%`, top: `${((labels[p.id][1] - 4) / 240) * 100}%` }}
              >
                {dombra.vocab.find((v) => v.id === p.id)?.word}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-forest/60">{t("common.vocab")}</h3>
            <WordList words={dombra.vocab} source="dombra" />
          </div>
          <div className="rounded-[var(--radius-lg)] bg-ivory-dim p-6 md:p-8">
            <h3 className="mb-6 text-sm font-semibold text-forest/60">{t("common.quiz")}</h3>
            <Quiz id="home-dombra" questions={dombra.quiz} />
          </div>
          <Link href="/learn" className="btn btn-forest w-fit md:col-span-2">
            {t("home.learn.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Section 6: workshop preview ──────────────────────────── */
export function WorkshopPreview() {
  const { t, tr } = useI18n();
  const [i, setI] = useState(0);
  const palettes = [
    { fg: "#C29A5B", bg: "#10251E", accent: "#A8322A" },
    { fg: "#F5F1E8", bg: "#6B2620", accent: "#E0B43C" },
    { fg: "#2B211A", bg: "#F5F1E8", accent: "#2E7FB8" },
  ];
  const m = motifs[i % motifs.length];
  const s = { ...DEFAULT_ORNAMENT, motif: m.id, ...palettes[i % palettes.length], symmetry: [4, 6, 8][i % 3] };

  return (
    <section aria-labelledby="ws-title" className="felt relative overflow-hidden bg-museum py-28 text-ivory md:py-36">
      <div className="gutter mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <div className="order-2 lg:order-1">
          <button
            type="button"
            onClick={() => setI((v) => v + 1)}
            className="group relative mx-auto block aspect-square w-full max-w-[34rem] overflow-hidden rounded-[var(--radius-sm)] shadow-[var(--shadow-museum)]"
            aria-label={`${t("workshop.random")}: ${tr(m.name)}`}
          >
            <OrnamentArt s={s} size={600} className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-museum)] group-hover:rotate-[8deg] group-hover:scale-[1.04]" />
            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-museum/80 px-4 py-2 text-sm backdrop-blur">
              <Shuffle className="h-4 w-4" />
              {tr(m.name)}
            </span>
          </button>
        </div>
        <div className="order-1 lg:order-2">
          <h2 id="ws-title" className="font-serif font-narrow text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
            {t("home.workshop.title")}
          </h2>
          <p className="mt-6 max-w-md text-ivory/65">{t("home.workshop.sub")}</p>
          <p className="mt-6 max-w-md border-l border-gold/50 pl-4 text-sm text-ivory/55">
            <span className="font-serif text-lg text-ivory">{tr(m.name)}</span> — {tr(m.meaning)}
          </p>
          <Link href="/workshop" className="btn btn-gold mt-10">
            {t("home.workshop.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Section 7: guide preview ──────────────────────────────── */
export function GuidePreview() {
  const { t, tr, lang } = useI18n();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const ask = (text: string) => {
    setQ(text);
    setHits(search(text, lang, 1));
  };
  return (
    <section aria-labelledby="guide-title" className="felt relative bg-emerald py-28 text-ivory md:py-36">
      <div className="gutter mx-auto max-w-[1100px]">
        <div className="flex items-center gap-3 text-sm text-gold-bright">
          <HornMark className="h-5 w-5" />
          {t("nav.guide")}
        </div>
        <h2 id="guide-title" className="font-serif font-narrow mt-6 text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
          {t("home.guide.title")}
        </h2>
        <p className="mt-4 max-w-xl text-ivory/70">{t("home.guide.sub")}</p>
        <form
          className="mt-10 flex items-center gap-2 rounded-full border border-ivory/20 bg-museum/40 p-1.5 pl-5 focus-within:border-gold"
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          <Search className="h-5 w-5 shrink-0 text-ivory/50" />
          <label htmlFor="home-guide" className="sr-only">
            {t("guide.placeholder")}
          </label>
          <input id="home-guide" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("guide.placeholder")} className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none placeholder:text-ivory/40" />
          <button type="submit" className="btn btn-gold">
            {t("guide.send")}
          </button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions[lang].slice(0, 3).map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-ivory/15 px-3 py-1.5 text-sm text-ivory/75 hover:border-gold hover:text-ivory">
              {s}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-8 min-h-[7rem]">
          {hits &&
            (hits.length ? (
              <div className="pop-in rounded-[var(--radius-md)] border border-ivory/10 bg-museum/40 p-6">
                <p className="text-xs text-gold-bright">
                  {t("guide.found")}: {tr(hits[0].doc.title)}
                </p>
                <p className="font-serif mt-2 text-xl leading-snug">{hits[0].snippet}</p>
                <Link href={hits[0].doc.href} className="link-underline mt-3 inline-block text-sm font-semibold text-gold-bright">
                  {t("guide.readMore")}
                </Link>
              </div>
            ) : (
              <p className="pop-in text-ivory/70">{t("guide.none")}</p>
            ))}
        </div>
        <p className="mt-6 text-xs text-ivory/45">{t("guide.offline")}</p>
      </div>
    </section>
  );
}

/* ── Section 8: closing ──────────────────────────────────── */
export function FinalCta() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-word]", { yPercent: 105, duration: 1.2, ease: "power4.out", stagger: 0.06, scrollTrigger: { trigger: ref.current, start: "top 70%" } });
      gsap.fromTo("[data-final-band]", { xPercent: -10 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref, dependencies: [reduced, t] },
  );
  return (
    <section ref={ref} aria-labelledby="final-title" className="felt relative overflow-hidden bg-forest py-32 text-ivory md:py-44">
      <div data-final-band aria-hidden className="absolute inset-x-0 top-10 w-[120%]">
        <HornBand count={48} className="h-10 w-full text-gold/20" />
      </div>
      <div className="gutter relative mx-auto max-w-[1600px] text-center">
        <h2 id="final-title" className="font-serif font-narrow text-[clamp(3.4rem,1.6rem+7vw,10rem)] font-light leading-[0.92] tracking-[-0.02em]">
          <MaskedWords text={t("home.final.title")} />
        </h2>
        <p className="mx-auto mt-8 max-w-md text-ivory/65">{t("home.final.sub")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/museum" className="btn btn-gold">
            {t("hero.cta2")}
          </Link>
          <Link href="/learn" className="btn btn-line">
            {t("nav.learn")}
          </Link>
        </div>
      </div>
    </section>
  );
}
