"use client";

import Link from "next/link";
import { Check, Trash2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { lessons } from "@/data/lessons";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";

export function LearnIndex() {
  const { t, tr, lang } = useI18n();
  const p = useProgress();
  return (
    <div className="paper">
      <PageHeader title={t("learn.title")} sub={t("learn.sub")} tone="paper" />
      <div className="gutter mx-auto grid max-w-[1600px] gap-16 pb-32 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <ol className="border-t border-forest/15">
          {lessons.map((l, i) => {
            const done = p.lessons[l.slug];
            return (
              <li key={l.slug} className="border-b border-forest/15">
                <Link href={`/learn/${l.slug}`} className="group grid grid-cols-[auto_1fr] items-center gap-5 py-7 md:grid-cols-[3rem_6rem_1fr_auto] md:gap-8">
                  <span className="hidden font-serif text-lg text-forest/40 tabular-nums md:block">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid h-24 w-20 place-items-center rounded-[var(--radius-sm)] bg-forest text-gold transition-transform duration-500 group-hover:-rotate-3">
                    <ArtifactGlyph slug={l.glyph} className="h-20" />
                  </span>
                  <span>
                    <span className="font-serif block text-[1.9rem] leading-tight group-hover:text-emerald">{tr(l.title)}</span>
                    <span className="mt-1 block max-w-lg text-forest/65">{tr(l.intro)}</span>
                    <span className="mt-2 block text-xs text-forest/50">
                      {l.words.length} {t("learn.words")} · +{l.xp} XP
                    </span>
                  </span>
                  <span className="col-span-2 md:col-span-1">
                    {done ? (
                      <span className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2 text-sm text-ivory">
                        <Check className="h-4 w-4" />
                        {t("learn.done")} · {done.score}/{done.total}
                      </span>
                    ) : (
                      <span className="btn btn-forest">{t("learn.start")}</span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[var(--radius-lg)] bg-forest p-6 text-ivory">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-2xl">{t("learn.myWords")}</h2>
              <span className="text-sm text-ivory/55 tabular-nums">{p.vocab.length}</span>
            </div>
            {p.vocab.length === 0 ? (
              <p className="mt-4 text-sm text-ivory/60">{t("learn.myWordsEmpty")}</p>
            ) : (
              <ul className="mt-4 max-h-[22rem] divide-y divide-ivory/10 overflow-y-auto pr-1">
                {p.vocab.map((v) => (
                  <li key={v.id} className="flex items-center gap-3 py-2.5">
                    <span className="min-w-0 flex-1">
                      <span lang="kk" className="font-serif block text-lg leading-tight">
                        {v.word}
                      </span>
                      <span className="block text-xs text-ivory/50">{lang === "kk" ? v.meaning.en : tr(v.meaning)}</span>
                    </span>
                    <button type="button" onClick={() => progress.removeWord(v.id)} aria-label={`${t("profile.reset")}: ${v.word}`} className="grid h-8 w-8 place-items-center rounded-full text-ivory/40 hover:bg-ivory/10 hover:text-ivory">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {p.vocab.length >= 3 && (
              <Link href="/learn/review" className="btn btn-gold mt-6 w-full">
                {t("learn.reviewSet")}
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
