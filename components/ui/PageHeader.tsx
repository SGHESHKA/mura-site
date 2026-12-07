"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks";
import { HornMark } from "@/components/art/Ornament";

/** Editorial page opening: oversized title revealed from a mask, short standfirst. */
export function PageHeader({ title, sub, tone = "dark", children }: { title: string; sub?: string; tone?: "dark" | "paper"; children?: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-ph-line]", { yPercent: 110, duration: 1.1, ease: "power4.out", delay: 0.05 });
      gsap.from("[data-ph-fade]", { opacity: 0, y: 14, duration: 0.9, ease: "power3.out", delay: 0.35, stagger: 0.08 });
    },
    { scope: ref, dependencies: [reduced, title] },
  );
  return (
    <header ref={ref} className="gutter mx-auto max-w-[1600px] pb-14 pt-[calc(var(--nav-h)+4.5rem)] md:pb-20 md:pt-[calc(var(--nav-h)+7rem)]">
      <HornMark data-ph-fade className={`mb-6 h-7 w-7 ${tone === "dark" ? "text-gold" : "text-bronze"}`} />
      <h1 className="font-serif font-narrow max-w-5xl text-[clamp(3rem,1.6rem+5vw,7.5rem)] font-light leading-[0.92] tracking-[-0.02em]">
        <span className="mask-line">
          <span data-ph-line>{title}</span>
        </span>
      </h1>
      {sub && (
        <p data-ph-fade className={`mt-6 max-w-2xl text-[1.0625rem] leading-relaxed ${tone === "dark" ? "text-ivory/65" : "text-forest/70"}`}>
          {sub}
        </p>
      )}
      {children && <div data-ph-fade>{children}</div>}
    </header>
  );
}
