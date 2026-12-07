"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { useInView, useReducedMotion, useWebGL } from "@/hooks";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";

const YurtApproachScene = dynamic(() => import("./YurtApproachScene"), { ssr: false });

/** Pinned storytelling: the camera walks toward the yurt door as you scroll. */
export function YurtEntry() {
  const { t } = useI18n();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const near = useInView(section, "200px");

  useGSAP(
    () => {
      if (reduced) {
        progress.current = 0.6;
        return;
      }
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.5,
          onUpdate: (st) => void (progress.current = st.progress),
        },
      });
      steps.forEach((s, i) => {
        tl.fromTo(s, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, i * 1.1);
        if (i < steps.length - 1) tl.to(s, { opacity: 0, y: -40, duration: 0.5 }, i * 1.1 + 0.85);
      });
      tl.fromTo("[data-door-glow]", { opacity: 0 }, { opacity: 1, duration: 0.8 }, steps.length * 1.1 - 0.6);
      tl.fromTo("[data-yurt-cta]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, steps.length * 1.1 - 0.3);
    },
    { scope: section, dependencies: [reduced] },
  );

  return (
    <section ref={section} aria-labelledby="yurt-title" className="relative h-svh min-h-[600px] overflow-hidden text-ivory" style={{ background: "linear-gradient(180deg,#151d27 0%,#3a2a24 52%,#2a1c12 100%)" }}>
      <div className="absolute inset-0">
        {webgl ? near || reduced ? <YurtApproachScene progress={progress} active={near} /> : null : webgl === false ? (
          <div className="grid h-full place-items-center">
            <ArtifactGlyph slug="kiiz-uy" className="h-[60%] text-gold" />
          </div>
        ) : null}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120d0a]/80 via-[#120d0a]/30 to-transparent" />
      <div data-door-glow aria-hidden className="pointer-events-none absolute inset-0 opacity-0" style={{ background: "radial-gradient(40% 50% at 50% 60%, rgba(255,176,90,.45), rgba(42,28,18,.85) 70%)" }} />

      <div className="gutter relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between py-28">
        <h2 id="yurt-title" className="font-serif font-narrow text-[clamp(2.6rem,1.4rem+4vw,6rem)] font-light leading-none">
          {t("home.yurt.title")}
        </h2>
        <div className="relative min-h-[9rem] max-w-xl">
          {(["home.yurt.s1", "home.yurt.s2", "home.yurt.s3"] as const).map((k, i) => (
            <p key={k} data-step className={`font-serif text-[clamp(1.4rem,1rem+1.2vw,2.2rem)] leading-snug ${reduced ? "mb-4" : "absolute inset-x-0 bottom-0"} ${!reduced && i > 0 ? "opacity-0" : ""}`}>
              {t(k)}
            </p>
          ))}
        </div>
        <div data-yurt-cta className={reduced ? "" : "opacity-0"}>
          <Link href="/explore/yurt" className="btn btn-gold">
            {t("home.yurt.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
