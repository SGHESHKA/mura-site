"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { fields, people, type FieldId } from "@/data/people";
import { PageHeader } from "@/components/ui/PageHeader";
import { Portrait } from "./Portrait";

export function PeopleIndex() {
  const { t, tr } = useI18n();
  const [field, setField] = useState<FieldId | "all">("all");
  const list = field === "all" ? people : people.filter((p) => p.field === field);
  const chips: { id: FieldId | "all"; label: string }[] = [{ id: "all", label: t("common.all") }, ...fields.map((f) => ({ id: f.id, label: tr(f.name) }))];

  return (
    <div className="paper min-h-svh">
      <PageHeader title={t("people.title")} sub={t("people.sub")} tone="paper" />
      <div className="gutter mx-auto max-w-[1600px] pb-32">
        <div role="group" aria-label={t("people.filter")} className="mb-12 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={field === c.id}
              onClick={() => setField(c.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${field === c.id ? "border-forest bg-forest text-ivory" : "border-forest/20 hover:border-forest"}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.slug} className="pop-in" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
              <Link href={`/people/${p.slug}`} className="group block">
                <Portrait person={p} className="transition-transform duration-700 ease-[var(--ease-museum)] group-hover:-translate-y-1" />
                <p className="mt-5 text-xs font-semibold tracking-wide text-bronze">{tr(fields.find((f) => f.id === p.field)?.name)} · {tr(p.years)}</p>
                <h2 className="font-serif mt-2 text-[1.75rem] leading-tight group-hover:text-emerald">{tr(p.name)}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-forest/70">{tr(p.summary)}</p>
                <span className="link-underline mt-3 inline-block text-sm font-semibold">{t("people.read")}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-20 max-w-2xl text-sm text-forest/50">{t("people.portraitNote")}</p>
      </div>
    </div>
  );
}
