"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { yurtObjects } from "@/data/yurt";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";

export function ExploreIndex() {
  const { t } = useI18n();
  const { yurtFound } = useProgress();
  return (
    <div className="bg-museum text-ivory">
      <PageHeader title={t("explore.title")} sub={t("explore.sub")} />
      <div className="gutter mx-auto max-w-[1600px] pb-32">
        <Link href="/explore/yurt" className="group grid overflow-hidden rounded-[var(--radius-sm)] lg:grid-cols-[1.3fr_1fr]">
          <div className="felt relative grid min-h-[22rem] place-items-center overflow-hidden" style={{ background: "radial-gradient(80% 90% at 50% 70%, #8a5a2e, #3a2516 55%, #120c08)" }}>
            <ArtifactGlyph slug="kiiz-uy" className="h-[72%] text-gold-bright transition-transform duration-[1.2s] ease-[var(--ease-museum)] group-hover:scale-[1.08]" />
            <div aria-hidden className="absolute bottom-[14%] left-1/2 h-24 w-14 -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,176,90,.6),transparent)] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
          </div>
          <div className="flex flex-col justify-between gap-10 bg-felt p-8 md:p-12">
            <div>
              <p className="text-sm text-gold-bright">3D</p>
              <h2 className="font-serif font-narrow mt-3 text-[clamp(2.4rem,1.6rem+2.4vw,4.25rem)] font-light leading-none">{t("explore.yurt")}</h2>
              <p className="mt-5 max-w-md text-ivory/70">{t("explore.yurtDesc")}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-ivory/55 tabular-nums">
                {t("yurt.found")}: {yurtFound.length}/{yurtObjects.length}
              </span>
              <span className="btn btn-gold">{t("home.yurt.cta")}</span>
            </div>
          </div>
        </Link>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            { title: t("explore.steppe"), desc: t("explore.steppeDesc"), slug: "kamshy" },
            { title: t("explore.kurgan"), desc: t("explore.kurganDesc"), slug: "golden-man" },
          ].map((s) => (
            <li key={s.title} className="flex gap-6 rounded-[var(--radius-sm)] border border-ivory/10 p-6">
              <ArtifactGlyph slug={s.slug} className="h-28 w-24 shrink-0 text-ivory/25" />
              <div>
                <span className="inline-block rounded-full border border-ivory/20 px-3 py-1 text-xs text-ivory/60">{t("explore.soon")}</span>
                <h2 className="font-serif mt-3 text-2xl text-ivory/80">{s.title}</h2>
                <p className="mt-2 text-sm text-ivory/50">{s.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
