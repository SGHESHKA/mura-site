"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { HornMark } from "@/components/art/Ornament";
import { useReducedMotion } from "@/hooks";

/** Splits text into masked words for a staggered reveal. */
export function MaskedWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={`${w}${i}`} className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]">
          <span data-word className="inline-block">
            {w}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}

export function Roots() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-word]", {
        yPercent: 105,
        duration: 1,
        ease: "power4.out",
        stagger: 0.035,
        scrollTrigger: { trigger: "[data-roots-title]", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: () => Number(el.dataset.speed) * 120 },
          { y: () => Number(el.dataset.speed) * -120, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      gsap.from("[data-roots-p]", { opacity: 0, y: 24, duration: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: "[data-roots-p]", start: "top 85%" } });
    },
    { scope: ref, dependencies: [reduced, t] },
  );

  return (
    <section id="tamyr" ref={ref} className="felt relative overflow-hidden bg-forest py-28 text-ivory md:py-40">
      <div className="gutter mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <p className="mb-8 flex items-center gap-3 text-sm text-gold-bright">
            <HornMark className="h-5 w-5" />
            {t("home.roots.kicker")}
          </p>
          <h2 data-roots-title className="font-serif font-narrow text-[clamp(2.5rem,1.2rem+4.4vw,6rem)] font-light leading-[1] tracking-[-0.015em]">
            <MaskedWords text={t("home.roots.title")} />
          </h2>
          <div className="mt-12 grid max-w-2xl gap-6 text-[1.0625rem] leading-relaxed text-ivory/70 md:grid-cols-2">
            <p data-roots-p>{t("home.roots.p1")}</p>
            <p data-roots-p>{t("home.roots.p2")}</p>
          </div>
        </div>

        {/* layered plates */}
        <div aria-hidden className="relative mx-auto aspect-[4/5] w-full max-w-[30rem]">
          <div data-speed="0.35" className="absolute inset-[8%_14%_14%_0] rounded-[var(--radius-sm)] bg-madder shadow-[var(--shadow-museum)]">
            <svg viewBox="0 0 100 100" className="h-full w-full p-6 text-gold/70" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              {[0, 90, 180, 270].map((r) => (
                <g key={r} transform={`rotate(${r} 50 50) translate(50 50) scale(.36) translate(-50 -90)`}>
                  <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" strokeWidth="3.5" />
                </g>
              ))}
              <rect x="4" y="4" width="92" height="92" />
            </svg>
          </div>
          <div data-speed="-0.25" className="felt absolute inset-[24%_0_0_30%] grid place-items-center rounded-[var(--radius-sm)] border border-gold/20 bg-museum shadow-[var(--shadow-museum)]">
            <ArtifactGlyph slug="dombra" className="h-[78%] text-gold-bright" />
          </div>
          <div data-speed="0.6" className="absolute bottom-[6%] left-[6%] rounded-full bg-ivory px-4 py-2 font-serif text-lg text-forest shadow-[var(--shadow-lift)]">
            күй
          </div>
          <div data-speed="-0.5" className="absolute right-[4%] top-[14%] rounded-full border border-ivory/30 bg-forest/80 px-4 py-2 font-serif text-lg backdrop-blur">
            шаңырақ
          </div>
        </div>
      </div>
    </section>
  );
}
