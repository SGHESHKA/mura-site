"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { eras, type Era } from "@/data/history";
import { artifactBySlug } from "@/data/artifacts";
import { personBySlug } from "@/data/people";
import { PageHeader } from "@/components/ui/PageHeader";
import { useReducedMotion } from "@/hooks";

function Motif({ kind }: { kind: Era["motif"] }) {
  const d: Record<Era["motif"], React.ReactNode> = {
    horn: <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" />,
    sun: (
      <>
        <circle cx="50" cy="50" r="16" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M50 8V24" transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </>
    ),
    wave: <path d="M6 60C20 40 30 40 44 60S68 80 82 60S94 40 98 46M6 76C20 56 30 56 44 76S68 96 82 76" />,
    star: <path d="M50 8L58 42L92 50L58 58L50 92L42 58L8 50L42 42Z" />,
    arrow: <path d="M50 94V10M50 10L38 26M50 10L62 26M50 80L40 92M50 80L60 92" />,
    book: <path d="M10 24C26 18 40 20 50 28C60 20 74 18 90 24V82C74 76 60 78 50 86C40 78 26 76 10 82ZM50 28V86" />,
    flag: <path d="M20 92V10M20 14H86L74 34L86 54H20" />,
  };
  return (
    <svg viewBox="0 0 100 100" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {d[kind]}
    </svg>
  );
}

/** Horizontal pan of the steppe background for each era (percent of its width). */
const BG_PAN = [0, -4, 3, -2.5, 4, -3, 2];

export function Timeline() {
  const { t, tr } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const bgScroll = useRef<HTMLDivElement>(null);
  const bgMouse = useRef<HTMLDivElement>(null);
  const bgShift = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      // background: fades in from a slight zoom
      gsap.fromTo(bgShift.current, { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" });

      // scroll parallax: the steppe rises and slowly zooms as the page scrolls
      gsap.to(bgScroll.current, {
        yPercent: -10,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: true },
      });

      // pointer parallax: the steppe drifts against the cursor
      const el = ref.current!;
      const xTo = gsap.quickTo(bgMouse.current, "x", { duration: 1.2, ease: "power3.out" });
      const yTo = gsap.quickTo(bgMouse.current, "y", { duration: 1.2, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        xTo(-(e.clientX / window.innerWidth - 0.5) * 36);
        yTo(-(e.clientY / window.innerHeight - 0.5) * 24);
      };
      el.addEventListener("pointermove", onMove);

      gsap.fromTo("[data-spine]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-list]", start: "top 70%", end: "bottom 70%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-era]").forEach((era, i) => {
        gsap.from(era.querySelectorAll("[data-in]"), { opacity: 0, y: 40, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: era, start: "top 82%" } });
        // each era moves the landscape: it pans and briefly softens, like a camera moving across the steppe
        const pan = () => {
          gsap.to(bgShift.current, { xPercent: BG_PAN[i % BG_PAN.length], duration: 1.8, ease: "power2.inOut", overwrite: "auto" });
          gsap.fromTo(bgShift.current, { filter: "blur(3px) brightness(0.85)" }, { filter: "blur(0px) brightness(1)", duration: 1.4, ease: "power2.out" });
        };
        ScrollTrigger.create({ trigger: era, start: "top 55%", end: "bottom 55%", onEnter: pan, onEnterBack: pan });
      });
      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className="relative isolate bg-museum text-ivory [clip-path:inset(0)]">
      {/* steppe landscape, fixed behind the page: scroll layer → pointer layer → era pan layer → slow drift */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div ref={bgScroll} className="absolute inset-0">
          <div ref={bgMouse} className="absolute inset-[-8%]">
            <div ref={bgShift} className="absolute inset-0" style={{ opacity: reduced ? 1 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative full-bleed background */}
              <img src="/hero/steppe.jpg" alt="" decoding="async" className="bg-drift h-full w-full object-cover" style={{ objectPosition: "60% 55%" }} />
            </div>
          </div>
        </div>
        {/* darkening so the text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-museum/30 via-museum/55 to-museum/75" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 30%, rgba(8,6,5,.65) 100%)" }} />
      </div>

      <PageHeader title={t("history.title")} sub={t("history.sub")}>
        <p className="mt-4 max-w-2xl text-sm text-ivory/55">{t("history.note")}</p>
      </PageHeader>
      <ol data-list className="gutter relative mx-auto max-w-[1600px] pb-32">
        <span data-spine aria-hidden className="absolute bottom-32 left-[calc(var(--space-gutter)+1.75rem)] top-0 w-px origin-top bg-gold/45 md:left-[calc(var(--space-gutter)+38%)]" />
        {eras.map((e) => (
          <li key={e.id} id={e.id} data-era className="relative grid scroll-mt-28 gap-6 py-12 pl-16 md:grid-cols-[38%_1fr] md:gap-16 md:pl-0">
            <div className="md:pr-16 md:text-right">
              <p data-in className="font-serif font-narrow text-[clamp(2.4rem,1.4rem+3vw,5rem)] font-light leading-none text-gold-bright [text-shadow:0_2px_24px_rgba(0,0,0,.6)]">
                {tr(e.date)}
              </p>
            </div>
            <span aria-hidden className="absolute left-[1.25rem] top-14 grid h-8 w-8 -translate-x-[0.25rem] place-items-center rounded-full border border-gold/60 bg-museum md:left-[38%] md:-translate-x-1/2">
              <span className="h-2 w-2 rounded-full bg-gold" />
            </span>
            <div className="max-w-2xl rounded-[var(--radius-md)] bg-museum/35 p-5 backdrop-blur-[2px] md:-ml-1 md:pl-6">
              <div data-in className="text-gold">
                <Motif kind={e.motif} />
              </div>
              <h2 data-in className="font-serif mt-4 text-3xl md:text-4xl">
                {tr(e.title)}
              </h2>
              <p data-in className="mt-4 text-[1.0625rem] leading-relaxed text-ivory/80">
                {tr(e.text)}
              </p>
              <div className="flex flex-wrap gap-3">
                {e.artifact && (
                  <Link data-in href={`/museum/${e.artifact}`} className="btn btn-line mt-6">
                    {tr(artifactBySlug(e.artifact)?.name)}
                  </Link>
                )}
                {e.person && (
                  <Link data-in href={`/people/${e.person}`} className="btn btn-gold mt-6">
                    {tr(personBySlug(e.person)?.name)}
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
