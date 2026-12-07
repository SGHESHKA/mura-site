"use client";

import Link from "next/link";
import { useState } from "react";
import { Bookmark } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { artifacts, categories } from "@/data/artifacts";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { PageHeader } from "@/components/ui/PageHeader";
import type { CategoryId } from "@/data/types";

export function Collection() {
  const { t, tr } = useI18n();
  const { saved } = useProgress();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const list = cat === "all" ? artifacts : artifacts.filter((a) => a.category === cat);

  return (
    <div className="bg-museum text-ivory">
      <PageHeader title={t("museum.title")} sub={t("museum.sub")} />
      <div className="gutter mx-auto max-w-[1600px] pb-32">
        <div role="group" aria-label={t("museum.filter")} className="no-scrollbar -mx-1 mb-14 flex gap-1 overflow-x-auto px-1 py-1">
          {[{ id: "all" as const, name: { kk: t("common.all"), en: t("common.all"), ru: t("common.all") } }, ...categories].map((c) => {
            const n = c.id === "all" ? artifacts.length : artifacts.filter((a) => a.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${cat === c.id ? "border-gold bg-gold text-museum" : "border-ivory/15 text-ivory/70 hover:border-ivory/40 hover:text-ivory"}`}
              >
                {tr(c.name)} <span className="opacity-60 tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>

        {list.length === 0 ? (
          <p className="text-ivory/60">{t("museum.empty")}</p>
        ) : (
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <li key={a.slug} className={`pop-in ${i % 3 === 1 ? "lg:translate-y-20" : ""} ${i % 2 === 1 ? "sm:max-lg:translate-y-12" : ""}`} style={{ animationDelay: `${i * 40}ms` }}>
                <Link href={`/museum/${a.slug}`} className="group block">
                  <div
                    className="felt relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[var(--radius-sm)]"
                    style={{ background: `radial-gradient(90% 80% at 50% 40%, ${a.palette.inner}, ${a.palette.mid} 60%, ${a.palette.outer})` }}
                  >
                    <ArtifactGlyph slug={a.slug} className="h-[66%] transition-transform duration-700 ease-[var(--ease-museum)] group-hover:scale-105" style={{ color: a.palette.accent }} />
                    <span className="absolute left-4 top-4 font-serif text-sm text-ivory/50">№ {String(artifacts.indexOf(a) + 1).padStart(2, "0")}</span>
                    {saved.includes(a.slug) && (
                      <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-gold text-museum" title={t("common.saved")}>
                        <Bookmark className="h-4 w-4 fill-current" />
                      </span>
                    )}
                    <span className="absolute bottom-4 left-4 rounded-full bg-museum/60 px-3 py-1 text-[0.6875rem] text-ivory/70 backdrop-blur">3D · {t("common.reconstruction")}</span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-[1.75rem] leading-tight transition-colors group-hover:text-gold-bright">{tr(a.name)}</h2>
                    <span className="shrink-0 text-xs text-ivory/45">{tr(categories.find((c) => c.id === a.category)?.name)}</span>
                  </div>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/60">{tr(a.summary)}</p>
                  <p className="mt-2 text-xs text-ivory/40">{tr(a.period)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
