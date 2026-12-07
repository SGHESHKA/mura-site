"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { fields, people, personBySlug } from "@/data/people";
import { Quiz } from "@/components/learning/Quiz";
import { Portrait } from "./Portrait";

export function PersonDetail({ slug }: { slug: string }) {
  const { t, tr } = useI18n();
  const p = personBySlug(slug)!;
  const i = people.findIndex((x) => x.slug === slug);
  const prev = people[(i - 1 + people.length) % people.length];
  const next = people[(i + 1) % people.length];

  return (
    <article className="bg-museum text-ivory">
      <section className="gutter mx-auto grid max-w-[1600px] gap-10 pb-16 pt-[calc(var(--nav-h)+2.5rem)] md:grid-cols-[minmax(0,22rem)_1fr] md:items-end lg:gap-16">
        <Portrait person={p} className="mx-auto w-full max-w-[22rem]" />
        <div className="md:pb-4">
          <Link href="/people" className="mb-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory">
            <ArrowLeft className="h-4 w-4" />
            {t("people.title")}
          </Link>
          <p className="text-sm text-gold-bright">{tr(p.role)}</p>
          <h1 className="font-serif font-narrow mt-3 text-[clamp(2.8rem,1.6rem+4vw,6.5rem)] font-light leading-[0.95]">{tr(p.name)}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/75">{tr(p.summary)}</p>
          <dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-ivory/10 pt-5 text-sm">
            <dt className="text-ivory/45">{t("people.years")}</dt>
            <dd>{tr(p.years)}</dd>
            <dt className="text-ivory/45">{t("people.field")}</dt>
            <dd>{tr(fields.find((f) => f.id === p.field)?.name)}</dd>
          </dl>
        </div>
      </section>

      <section className="paper py-20 md:py-28">
        <div className="gutter mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl">{t("people.bio")}</h2>
            {p.bio.map((para, k) => (
              <p key={k} className={k === 0 ? "font-serif mt-5 text-[1.3rem] leading-[1.65] text-forest/90" : "mt-6 text-[1.0625rem] leading-[1.75] text-forest/80"}>
                {tr(para)}
              </p>
            ))}

            <h2 className="font-serif mt-14 text-3xl">{t("people.legacy")}</h2>
            <p className="mt-5 text-[1.0625rem] leading-[1.75] text-forest/80">{tr(p.legacy)}</p>

            <h2 className="font-serif mt-14 text-3xl">{t("common.sources")}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {p.sources.map((src) => (
                <li key={src.title}>
                  {src.url ? (
                    <a href={src.url} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-1.5">
                      {src.title}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-forest/75">{src.title}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-xs text-forest/45">{t("people.portraitNote")}</p>
          </div>

          <aside className="space-y-12">
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-forest/60">
                <Sparkles className="h-4 w-4 text-bronze" />
                {t("people.facts")}
              </h2>
              <ul className="space-y-4">
                {p.facts.map((f) => (
                  <li key={f.en} className="border-l-2 border-gold pl-4 leading-relaxed text-forest/80">
                    {tr(f)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-ivory-dim p-6">
              <h2 className="mb-5 text-sm font-semibold text-forest/60">{t("common.quiz")}</h2>
              <Quiz key={p.slug} id={`person-${p.slug}`} questions={p.quiz} />
            </div>
            <Link href="/game" className="btn btn-forest w-full">
              {t("game.title")}
            </Link>
          </aside>
        </div>
      </section>

      <nav aria-label={t("people.title")} className="gutter mx-auto grid max-w-[1600px] gap-4 py-16 sm:grid-cols-2">
        <Link href={`/people/${prev.slug}`} className="group flex items-center gap-4 rounded-[var(--radius-md)] border border-ivory/10 p-5 hover:border-gold">
          <ArrowLeft className="h-5 w-5 shrink-0 text-gold" />
          <span>
            <span className="block text-xs text-ivory/45">{t("people.prev")}</span>
            <span className="font-serif text-xl group-hover:text-gold-bright">{tr(prev.name)}</span>
          </span>
        </Link>
        <Link href={`/people/${next.slug}`} className="group flex items-center justify-end gap-4 rounded-[var(--radius-md)] border border-ivory/10 p-5 text-right hover:border-gold">
          <span>
            <span className="block text-xs text-ivory/45">{t("people.next")}</span>
            <span className="font-serif text-xl group-hover:text-gold-bright">{tr(next.name)}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-gold" />
        </Link>
      </nav>
    </article>
  );
}
