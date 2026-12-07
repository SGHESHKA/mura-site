"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, BookmarkCheck, ExternalLink, Info } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { artifactBySlug, categories } from "@/data/artifacts";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { Quiz } from "@/components/learning/Quiz";
import { WordList } from "@/components/learning/WordList";
import { ArtifactViewer } from "./ArtifactViewer";
import { InstrumentPlayButton, useStopOnUnmount } from "@/components/sound/InstrumentSounds";
import type { InstrumentId } from "@/lib/instruments";

const SOUNDS: Record<string, InstrumentId> = { dombra: "dombra", kobyz: "kobyz" };

export function ArtifactDetail({ slug }: { slug: string }) {
  const { t, tr } = useI18n();
  const a = artifactBySlug(slug)!;
  const { saved } = useProgress();
  const isSaved = saved.includes(a.slug);
  const related = a.related.map(artifactBySlug).filter(Boolean);
  const sound = SOUNDS[a.slug];
  useStopOnUnmount();

  return (
    <article className="bg-museum text-ivory">
      {/* exhibit stage */}
      <section className="gutter mx-auto grid max-w-[1600px] gap-8 pb-16 pt-[calc(var(--nav-h)+2.5rem)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
        <ArtifactViewer artifact={a} className="h-[62svh] min-h-[420px] lg:h-[78svh]" />
        <div className="lg:pb-4">
          <Link href="/museum" className="mb-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory">
            <ArrowLeft className="h-4 w-4" />
            {t("museum.title")}
          </Link>
          <p className="text-sm text-gold-bright">{tr(categories.find((c) => c.id === a.category)?.name)}</p>
          <h1 className="font-serif font-narrow mt-3 text-[clamp(3rem,1.8rem+4vw,6.5rem)] font-light leading-[0.92]">{tr(a.name)}</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory/75">{tr(a.summary)}</p>
          <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-ivory/10 pt-5 text-sm">
            <dt className="text-ivory/45">{t("common.period")}</dt>
            <dd>{tr(a.period)}</dd>
            <dt className="text-ivory/45">{t("common.material")}</dt>
            <dd>{tr(a.material)}</dd>
          </dl>
          <button
            type="button"
            onClick={() => progress.toggleSaved(a.slug)}
            aria-pressed={isSaved}
            className={`btn mt-8 ${isSaved ? "btn-gold" : "btn-line"}`}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {isSaved ? t("common.saved") : t("common.save")}
          </button>
          {sound && (
            <div className="mt-3">
              <InstrumentPlayButton id={sound} className="btn btn-line" />
              <p className="mt-2 max-w-md text-xs text-ivory/40">{t("sound.short")}</p>
            </div>
          )}
        </div>
      </section>

      {/* reading: ivory paper */}
      <section className="paper py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div className="max-w-3xl">
            <div className="mb-12 flex gap-3 rounded-[var(--radius-md)] border border-bronze/30 bg-ivory-dim p-4 text-sm text-forest/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
              <p>{t("common.reconstructionNote")}</p>
            </div>
            <h2 className="font-serif text-3xl">{t("common.about")}</h2>
            <p className="font-serif mt-5 text-[1.3rem] leading-[1.65] text-forest/90">{tr(a.description)}</p>
            <h2 className="font-serif mt-14 text-3xl">{t("common.history")}</h2>
            <p className="mt-5 text-[1.0625rem] leading-[1.75] text-forest/80">{tr(a.history)}</p>

            <h2 className="font-serif mt-14 text-3xl">{t("common.sources")}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {a.sources.map((s) => (
                <li key={s.title}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-1.5">
                      {s.title}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-forest/75">{s.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-12">
            <div>
              <h2 className="mb-2 text-sm font-semibold text-forest/60">{t("common.vocab")}</h2>
              <WordList words={a.vocab} source={a.slug} />
            </div>
            <div className="rounded-[var(--radius-lg)] bg-ivory-dim p-6">
              <h2 className="mb-5 text-sm font-semibold text-forest/60">{t("common.quiz")}</h2>
              <Quiz id={`artifact-${a.slug}`} questions={a.quiz} />
            </div>
          </aside>
        </div>
      </section>

      {/* related */}
      <section className="gutter mx-auto max-w-[1600px] py-20">
        <h2 className="font-serif mb-8 text-3xl">{t("common.related")}</h2>
        <ul className="no-scrollbar -mx-[var(--space-gutter)] flex snap-x gap-5 overflow-x-auto px-[var(--space-gutter)]">
          {related.map((r) => (
            <li key={r!.slug} className="w-[70vw] shrink-0 snap-start sm:w-[18rem]">
              <Link href={`/museum/${r!.slug}`} className="group block">
                <div className="felt grid aspect-[4/3] place-items-center rounded-[var(--radius-sm)]" style={{ background: `radial-gradient(90% 80% at 50% 40%, ${r!.palette.inner}, ${r!.palette.outer})` }}>
                  <ArtifactGlyph slug={r!.slug} className="h-[70%] transition-transform duration-700 group-hover:scale-105" style={{ color: r!.palette.accent }} />
                </div>
                <p className="font-serif mt-3 text-xl group-hover:text-gold-bright">{tr(r!.name)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
