"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { artifacts, categories } from "@/data/artifacts";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { useReducedMotion } from "@/hooks";

/** Horizontal gallery: pinned scroll-driven on desktop, native swipe with snap on touch/mobile. */
export function MuseumGallery() {
  const { t, tr } = useI18n();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [reduced] },
  );

  return (
    <section ref={section} aria-labelledby="gallery-title" className="relative overflow-hidden bg-museum text-ivory">
      <div className="flex min-h-svh flex-col justify-center py-24 lg:pb-8 lg:pt-[calc(var(--nav-h)+2rem)]">
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-[var(--space-gutter)] lg:w-max lg:snap-none lg:gap-8 lg:overflow-visible"
          tabIndex={0}
          aria-label={t("home.museum.title")}
        >
          <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-end pb-4 sm:w-[24rem] lg:w-[30rem] lg:pr-10">
            <h2 id="gallery-title" className="font-serif font-narrow text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
              {t("home.museum.title")}
            </h2>
            <p className="mt-6 max-w-sm text-ivory/65">{t("home.museum.sub")}</p>
            <Link href="/museum" className="btn btn-line mt-8 w-fit">
              {t("home.museum.all")}
            </Link>
          </div>
          {artifacts.map((a, i) => (
            <Link
              key={a.slug}
              href={`/museum/${a.slug}`}
              className="group relative flex w-[78vw] shrink-0 snap-start flex-col sm:w-[22rem] lg:w-[min(22rem,46vh)]"
              style={{ marginTop: i % 2 ? "3rem" : 0 }}
            >
              <div
                className="felt relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[var(--radius-sm)] transition-transform duration-700 ease-[var(--ease-museum)] group-hover:-translate-y-1"
                style={{ background: `radial-gradient(90% 80% at 50% 40%, ${a.palette.inner}, ${a.palette.mid} 60%, ${a.palette.outer})` }}
              >
                <ArtifactGlyph slug={a.slug} className="h-[70%] transition-transform duration-700 ease-[var(--ease-museum)] group-hover:scale-[1.04]" style={{ color: a.palette.accent }} />
                <span className="absolute left-4 top-4 font-serif text-sm text-ivory/50 tabular-nums">№ {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl">{tr(a.name)}</h3>
                <span className="shrink-0 text-xs text-ivory/45">{tr(categories.find((c) => c.id === a.category)?.name)}</span>
              </div>
              <p className="mt-1 text-sm text-ivory/55">{tr(a.summary)}</p>
            </Link>
          ))}
          <div className="w-4 shrink-0 lg:w-[10vw]" aria-hidden />
        </div>
      </div>
    </section>
  );
}
