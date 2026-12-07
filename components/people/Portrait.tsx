"use client";

import { useEffect, useRef, useState } from "react";
import type { Person } from "@/data/people";
import { HornMark } from "@/components/art/Ornament";

/**
 * Arched portrait frame. Looks for a photo at `person.photo` or, by default,
 * /people/<slug>.jpg in /public. While the photo loads — or if there is none —
 * an ornamental medallion with the person's initials is shown.
 */
export function Portrait({ person, className = "" }: { person: Person; className?: string; sizes?: string; priority?: boolean }) {
  const { tone, mono, slug } = person;
  const src = person.photo ?? `/people/${slug}.jpg`;
  const img = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // the load event can fire before hydration; check the element once mounted
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <div
      className={`felt relative isolate aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-sm)] ${className}`}
      style={{ background: `radial-gradient(90% 75% at 50% 38%, ${tone.bg}, #0b0807)` }}
    >
      {!loaded && (
        <>
          <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full" aria-hidden>
            <g fill="none" stroke={tone.accent} strokeLinecap="round">
              <path d="M28 238V104C28 62 60 30 100 30C140 30 172 62 172 104V238" strokeWidth="1.2" opacity=".55" />
              <path d="M40 238V106C40 71 67 42 100 42C133 42 160 71 160 106V238" strokeWidth=".8" opacity=".3" />
              {Array.from({ length: 12 }, (_, i) => (
                <g key={i} transform={`rotate(${i * 30} 100 118) translate(100 58) scale(0.16) translate(-50 -60)`} opacity=".7">
                  <path d="M50 92L50 60C50 40 40 28 27 30C14 32 12 50 23 55C32 58 38 48 31 42M50 60C50 40 60 28 73 30C86 32 88 50 77 55C68 58 62 48 69 42" strokeWidth="5" />
                </g>
              ))}
              <circle cx="100" cy="118" r="44" strokeWidth="1" opacity=".6" />
            </g>
            <text
              x="100"
              y="118"
              textAnchor="middle"
              dominantBaseline="central"
              fill={tone.accent}
              style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: mono.length > 1 ? 34 : 46, fontWeight: 300, letterSpacing: mono.length > 1 ? 2 : 0 }}
            >
              {mono}
            </text>
          </svg>
          <HornMark className="absolute bottom-5 left-1/2 h-6 w-6 -translate-x-1/2" style={{ color: tone.accent, opacity: 0.6 }} />
        </>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- optional local file; may not exist */}
      <img
        ref={img}
        src={src}
        alt={person.name.kk}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
