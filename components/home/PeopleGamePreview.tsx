"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { people } from "@/data/people";
import { Portrait } from "@/components/people/Portrait";
import { HornBand } from "@/components/art/Ornament";

const PICKS = ["al-farabi", "abai", "kurmangazy", "shokan-ualikhanov", "kanysh-satbayev", "manshuk-mametova"];

/* ── Great figures: a row of portraits ─────────────────────── */
export function PeoplePreview() {
  const { t, tr } = useI18n();
  const picks = PICKS.map((s) => people.find((p) => p.slug === s)!);
  return (
    <section aria-labelledby="people-title" className="paper relative border-t border-forest/10 py-28 md:py-36">
      <div className="gutter mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="people-title" className="font-serif font-narrow max-w-3xl text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
              {t("home.people.title")}
            </h2>
            <p className="mt-6 max-w-xl text-forest/70">{t("home.people.sub")}</p>
          </div>
          <Link href="/people" className="btn btn-line">
            {t("people.all")}
          </Link>
        </div>
        <ul className="no-scrollbar -mx-[var(--space-gutter)] flex snap-x gap-5 overflow-x-auto px-[var(--space-gutter)] pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
          {picks.map((p, i) => (
            <li key={p.slug} className="w-[62vw] shrink-0 snap-start sm:w-[16rem] lg:w-auto" style={{ marginTop: i % 2 ? "2.5rem" : 0 }}>
              <Link href={`/people/${p.slug}`} className="group block">
                <Portrait person={p} className="transition-transform duration-700 ease-[var(--ease-museum)] group-hover:-translate-y-1" />
                <p className="font-serif mt-4 text-xl leading-tight group-hover:text-emerald">{tr(p.name)}</p>
                <p className="mt-1 text-xs text-forest/55">{tr(p.years)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Quiz game call to action ──────────────────────────────── */
export function GamePreview() {
  const { t } = useI18n();
  return (
    <section aria-labelledby="game-cta-title" className="felt relative overflow-hidden bg-forest text-ivory">
      <HornBand count={40} className="h-6 w-full text-gold/25" />
      <div className="gutter mx-auto grid max-w-[1600px] gap-10 py-24 md:grid-cols-[1fr_auto] md:items-center md:py-28">
        <div>
          <Trophy className="mb-6 h-8 w-8 text-gold" />
          <h2 id="game-cta-title" className="font-serif font-narrow text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
            {t("home.game.title")}
          </h2>
          <p className="mt-6 max-w-xl text-ivory/70">{t("home.game.sub")}</p>
        </div>
        <Link href="/game" className="btn btn-gold w-fit">
          {t("game.start")}
        </Link>
      </div>
    </section>
  );
}
