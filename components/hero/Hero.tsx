"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Move3d, Sparkles, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n, type L } from "@/lib/i18n";
import { artifactBySlug, categories, heroSlugs } from "@/data/artifacts";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { useInView, useMedia, useReducedMotion, useWebGL } from "@/hooks";
import type { HeroAnim } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const heroArtifacts = heroSlugs.map((s) => artifactBySlug(s)!);
const heroNames: Record<string, L> = {
  "golden-man": { kk: "Алтын адамның бас киімі", en: "Golden Man's headdress", ru: "Головной убор Золотого человека" },
};

const TITLE_LINES: Record<string, string[]> = {
  kk: ["Өз тамырыңды", "таны."],
  en: ["Explore. Learn.", "Belong."],
  ru: ["Познай", "свои корни."],
};

export function Hero() {
  const { t, tr, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const canvasWrap = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const lock = useRef(false);
  const reduced = useReducedMotion();
  const compact = !useMedia("(min-width: 1024px)", true);
  const webgl = useWebGL();
  const inView = useInView(root, "0px", true);

  const [active, setActive] = useState(0);
  const [pending, setPending] = useState(0);
  const [inspect, setInspect] = useState(false);
  const [cinema, setCinema] = useState(false);

  const anim = useRef<HeroAnim>({ shown: 0, spin: 0, shrink: 1, spread: 1, reseed: 0, theme: 0, inspect: false, reduced: false });
  useEffect(() => {
    anim.current.reduced = reduced;
    anim.current.inspect = inspect;
  }, [reduced, inspect]);

  // Entrance: artifact fades in (0.3s delay, 1.5s), headline lines rise from masks, UI staggers in.
  useGSAP(
    () => {
      if (reduced) return;
      const tl = gsap.timeline();
      tl.fromTo(canvasWrap.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.5, delay: 0.3, ease: "power2.out" }, 0);
      tl.from("[data-hero-line] > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12 }, 0.15);
      tl.from("[data-hero-fade]", { opacity: 0, y: 16, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.55);
    },
    { scope: root, dependencies: [reduced] },
  );

  const go = useCallback(
    (next: number) => {
      if (lock.current) return;
      const n = (next + heroArtifacts.length) % heroArtifacts.length;
      if (n === anim.current.shown) return;
      lock.current = true; // 1. lock duplicate transitions
      setPending(n);
      const pal = heroArtifacts[n].palette;
      const a = anim.current;
      const el = root.current!;
      const copy = Array.from(el.querySelectorAll<HTMLElement>("[data-copy]"));

      if (reduced) {
        gsap.to(el, { "--bg-inner": pal.inner, "--bg-mid": pal.mid, "--bg-outer": pal.outer, duration: 0.4 });
        a.shown = n;
        a.theme = n;
        setActive(n);
        lock.current = false;
        return;
      }

      const turn = cinema ? Math.PI * 2 : Math.PI; // reference: 360° then 720°; museum mode is half
      const blur = cinema ? 15 : 5;
      const fx = { blur: 0 };
      const tl = gsap.timeline({
        onUpdate: () => {
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${tl.progress()})`;
        },
        onComplete: () => {
          a.spin = 0;
          lock.current = false; // 10. unlock after the whole choreography
          if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
        },
      });
      // 2. synchronized colour transition
      tl.to(el, { "--bg-inner": pal.inner, "--bg-mid": pal.mid, "--bg-outer": pal.outer, duration: 1.5, ease: "power2.inOut" }, 0);
      // 3. rotate current artifact (+ conceal with blur and shrink)
      tl.to(a, { spin: turn, shrink: 0.35, duration: 0.6, ease: "power2.in" }, 0);
      tl.to(fx, { blur, duration: 0.6, ease: "power2.in", onUpdate: () => void (canvasWrap.current!.style.filter = `blur(${fx.blur}px)`) }, 0);
      // 4. decor implodes to the centre
      tl.to(a, { spread: 0, duration: 0.5, ease: "power2.in" }, 0);
      tl.to(copy, { yPercent: 110, opacity: 0, duration: 0.45, ease: "power2.in", stagger: 0.03 }, 0);
      // 5–6. at the peak: swap to the preloaded artifact
      tl.call(
        () => {
          a.shown = n;
          a.theme = n;
          a.reseed += 1;
          setActive(n);
        },
        undefined,
        0.6,
      );
      // 7. decor explodes outward into a new composition (after a 0.3s hidden interval)
      tl.to(a, { spread: 1, duration: 0.9, ease: "back.out(1.5)" }, 0.8);
      // 8. reveal new copy
      tl.to(copy, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.05 }, 0.75);
      // 9. settle the new artifact
      tl.to(a, { spin: turn * 2, shrink: 1, duration: 1.5, ease: "back.out(0.7)" }, 0.6);
      tl.to(fx, { blur: 0, duration: 1.5, ease: "back.out(0.7)", onUpdate: () => void (canvasWrap.current!.style.filter = fx.blur > 0.05 ? `blur(${Math.max(0, fx.blur)}px)` : "none") }, 0.6);
    },
    [cinema, reduced],
  );

  const current = heroArtifacts[active];
  const nameOf = (i: number) => tr(heroNames[heroArtifacts[i].slug] ?? heroArtifacts[i].name);
  const catOf = (i: number) => tr(categories.find((c) => c.id === heroArtifacts[i].category)?.name);
  const lines = TITLE_LINES[lang] ?? TITLE_LINES.kk;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(anim.current.shown + 1);
    if (e.key === "ArrowLeft") go(anim.current.shown - 1);
  };

  return (
    <section
      ref={root}
      aria-label="MURA"
      className="felt relative isolate h-[100svh] min-h-[640px] overflow-hidden text-ivory"
      style={
        {
          "--bg-inner": heroArtifacts[0].palette.inner,
          "--bg-mid": heroArtifacts[0].palette.mid,
          "--bg-outer": heroArtifacts[0].palette.outer,
          background: "radial-gradient(120% 90% at 55% 45%, var(--bg-inner) 0%, var(--bg-mid) 48%, var(--bg-outer) 100%)",
        } as React.CSSProperties
      }
    >
      {/* exhibition title behind the artifact */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[9%] -z-10 select-none overflow-hidden text-center lg:bottom-[6%]">
        <span data-copy className="font-serif font-narrow block whitespace-nowrap text-[22vw] leading-none text-ivory/[0.05] lg:text-[15vw]">
          {nameOf(active)}
        </span>
      </div>

      {/* WebGL scene */}
      <div ref={canvasWrap} className="absolute inset-0 z-0" style={{ opacity: reduced ? 1 : 0 }}>
        {webgl === false ? (
          <div className="flex h-full items-center justify-center">
            <ArtifactGlyph slug={current.slug} className="h-[52vh] text-gold" />
          </div>
        ) : webgl ? (
          <HeroScene models={heroArtifacts.map((a) => a.model)} anim={anim} active={inView} inspect={inspect} compact={compact} />
        ) : null}
      </div>

      {/* legibility veil on small screens */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-museum/70 via-transparent to-museum/80 lg:bg-gradient-to-r lg:from-museum/55 lg:via-transparent lg:to-museum/40" />

      <div className={`gutter pointer-events-none relative z-10 mx-auto grid h-full max-w-[1600px] grid-cols-1 grid-rows-[1fr_auto] pt-[calc(var(--nav-h)+1.5rem)] pb-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)_20rem] lg:pt-[calc(var(--nav-h)+2rem)]`}>
        {/* left column */}
        <div className={`flex flex-col justify-start lg:justify-center ${inspect ? "opacity-0 lg:opacity-20" : ""} transition-opacity duration-500`}>
          <p data-hero-fade className="mb-5 text-[0.6875rem] font-semibold tracking-[0.28em] text-gold-bright">
            {t("hero.label")}
          </p>
          <h1 className="font-serif font-narrow text-[clamp(3rem,1.2rem+5.4vw,7rem)] font-light leading-[0.9] tracking-[-0.02em]">
            {lines.map((l) => (
              <span key={l} data-hero-line className="mask-line">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-6 max-w-[26rem] text-[0.95rem] leading-relaxed text-ivory/75 lg:text-[1.05rem]">
            {t("hero.text")}
          </p>
          <div data-hero-fade className="pointer-events-auto mt-8 flex flex-wrap gap-3">
            <Link href="/explore" className="btn btn-gold">
              {t("hero.cta")}
            </Link>
            <Link href="/museum" className="btn btn-line">
              {t("hero.cta2")}
            </Link>
          </div>
        </div>

        <div className="hidden lg:block" />

        {/* right column: artifact selector */}
        <div data-hero-fade className="pointer-events-auto hidden flex-col justify-center lg:flex" onKeyDown={onKey}>
          <div className="glass rounded-[var(--radius-lg)] p-3">
            <ul className="flex flex-col gap-1" aria-label={t("hero.exhibit")}>
              {heroArtifacts.map((a, i) => {
                const on = i === pending;
                return (
                  <li key={a.slug}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-pressed={on}
                      className={`group flex w-full items-center gap-3 rounded-[var(--radius-md)] p-2 text-left transition-colors duration-300 ${on ? "bg-ivory/[0.08]" : "hover:bg-ivory/[0.04]"}`}
                    >
                      <span className={`grid h-16 w-14 shrink-0 place-items-center rounded-[10px] border transition-colors duration-300 ${on ? "border-gold/70 bg-museum/50 text-gold-bright" : "border-ivory/10 text-ivory/50 group-hover:text-ivory/80"}`}>
                        <ArtifactGlyph slug={a.slug} className="h-12" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.6875rem] text-ivory/45">{catOf(i)}</span>
                        <span className={`block font-serif text-[1.05rem] leading-tight ${on ? "text-ivory" : "text-ivory/70"}`}>{nameOf(i)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-ivory/10 px-2 pt-3">
              <div className="overflow-hidden">
                <p data-copy className="text-[0.875rem] leading-relaxed text-ivory/70">
                  {tr(current.summary)}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="overflow-hidden">
                  <Link data-copy href={`/museum/${current.slug}`} className="link-underline inline-block text-[0.875rem] font-semibold text-gold-bright">
                    {t("hero.openExhibit")}
                  </Link>
                </div>
                <div className="flex gap-1">
                  <button type="button" onClick={() => go(anim.current.shown - 1)} aria-label={t("hero.prev")} className="grid h-9 w-9 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold-bright">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => go(anim.current.shown + 1)} aria-label={t("hero.next")} className="grid h-9 w-9 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold-bright">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* bottom exhibition bar */}
        <div data-hero-fade className="pointer-events-auto col-span-full mt-4 flex flex-col gap-3">
          {/* mobile selector */}
          <div className="flex items-center gap-2 lg:hidden" onKeyDown={onKey}>
            <button type="button" onClick={() => go(anim.current.shown - 1)} aria-label={t("hero.prev")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/20">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="no-scrollbar flex flex-1 justify-center gap-2 overflow-x-auto">
              {heroArtifacts.map((a, i) => (
                <button
                  key={a.slug}
                  type="button"
                  onClick={() => go(i)}
                  aria-pressed={i === pending}
                  aria-label={nameOf(i)}
                  className={`glass grid h-14 w-12 shrink-0 place-items-center rounded-[10px] transition-colors ${i === pending ? "!border-gold/80 text-gold-bright" : "text-ivory/55"}`}
                >
                  <ArtifactGlyph slug={a.slug} className="h-10" />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(anim.current.shown + 1)} aria-label={t("hero.next")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/20">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-ivory/10 pt-3 text-[0.8125rem] text-ivory/60">
            <div className="flex min-w-0 items-baseline gap-3">
              <span className="font-serif text-[1.35rem] text-ivory tabular-nums">
                {String(active + 1).padStart(2, "0")}
                <span className="text-ivory/35"> / {String(heroArtifacts.length).padStart(2, "0")}</span>
              </span>
              <span className="truncate overflow-hidden">
                <span data-copy className="inline-block">
                  {nameOf(active)} <span className="text-ivory/35">— {tr(current.period)}</span>
                </span>
              </span>
            </div>

            <div className="hidden flex-1 items-center gap-3 px-6 md:flex" aria-hidden>
              <div className="relative h-px flex-1 bg-ivory/15">
                <div className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-700" style={{ width: `${((active + 1) / heroArtifacts.length) * 100}%` }} />
                <div ref={progressRef} className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-gold-bright/60" />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {webgl && (
                <button
                  type="button"
                  onClick={() => setInspect((v) => !v)}
                  aria-pressed={inspect}
                  className={`flex h-9 items-center gap-2 rounded-full border px-3 text-[0.75rem] font-semibold transition-colors ${inspect ? "border-gold bg-gold text-museum" : "border-ivory/20 hover:border-gold hover:text-gold-bright"}`}
                >
                  {inspect ? <X className="h-3.5 w-3.5" /> : <Move3d className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{inspect ? t("hero.inspectOff") : t("hero.inspect")}</span>
                </button>
              )}
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setCinema((v) => !v)}
                  aria-pressed={cinema}
                  title={t("hero.cinema")}
                  className={`hidden h-9 items-center gap-2 rounded-full border px-3 text-[0.75rem] font-semibold transition-colors md:flex ${cinema ? "border-gold text-gold-bright" : "border-ivory/20 text-ivory/60 hover:text-ivory"}`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {t("hero.cinema")}
                </button>
              )}
              <a href="#tamyr" className="ml-2 hidden items-center gap-2 text-ivory/60 hover:text-ivory lg:flex">
                <span className="relative block h-8 w-px overflow-hidden bg-ivory/15">
                  <span className="scroll-cue absolute inset-0 bg-gold" />
                </span>
                {t("hero.scroll")}
              </a>
            </div>
          </div>
        </div>
      </div>

      {inspect && (
        <p className="pointer-events-none absolute left-1/2 top-[calc(var(--nav-h)+1rem)] z-30 -translate-x-1/2 rounded-full bg-museum/70 px-4 py-2 text-[0.8125rem] text-ivory/80 backdrop-blur">
          {t("hero.inspectHint")}
        </p>
      )}
    </section>
  );
}
