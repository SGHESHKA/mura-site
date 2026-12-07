"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import type * as THREE from "three";
import { ArrowLeft, Check, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { yurtObjects } from "@/data/yurt";
import { WordList } from "@/components/learning/WordList";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { useInView, useWebGL } from "@/hooks";

const YurtInteriorScene = dynamic(() => import("./YurtInteriorScene"), { ssr: false });

export function YurtExplorer() {
  const { t, tr } = useI18n();
  const { yurtFound } = useProgress();
  const [selected, setSelected] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, "0px", true);
  const webgl = useWebGL();
  const obj = yurtObjects.find((o) => o.id === selected);
  const done = yurtFound.length >= yurtObjects.length;
  const anchors = useRef(new Map<string, THREE.Object3D>());
  const overlay = useRef<HTMLDivElement>(null);

  const select = (id: string) => {
    setSelected(id);
    progress.findYurtObject(id, yurtObjects.length);
  };

  return (
    <div className="bg-museum pt-[calc(var(--nav-h)+1.25rem)] text-ivory">
      <div className="gutter mx-auto grid max-w-[1600px] gap-5 pb-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div ref={stage} className="relative h-[68svh] min-h-[440px] overflow-hidden rounded-[var(--radius-sm)] lg:h-[calc(100svh-var(--nav-h)-3.5rem)]">
          {webgl === false ? (
            <div className="grid h-full place-items-center bg-felt p-6 text-center">
              <ArtifactGlyph slug="kiiz-uy" className="h-1/2 text-gold" />
              <p className="max-w-sm text-sm text-ivory/60">{t("common.no3d")}</p>
            </div>
          ) : webgl ? (
            <YurtInteriorScene selected={selected} active={visible} anchors={anchors} overlay={overlay} />
          ) : null}
          {webgl && (
            <div ref={overlay} className="pointer-events-none absolute inset-0 overflow-hidden">
              {yurtObjects.map((o) => {
                const isFound = yurtFound.includes(o.id);
                const on = selected === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    data-marker={o.id}
                    onClick={() => select(o.id)}
                    aria-pressed={on}
                    aria-label={isFound ? o.word : t("yurt.select")}
                    style={{ visibility: "hidden" }}
                    className="pointer-events-auto absolute left-0 top-0 flex items-center"
                  >
                    <span className={`relative grid h-9 w-9 place-items-center rounded-full border-2 transition-transform ${on ? "scale-110 border-ivory bg-gold" : isFound ? "border-gold bg-museum/70" : "border-gold-bright bg-gold/30"}`}>
                      {!isFound && !on && <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:2.2s]" />}
                      <span className={`h-2.5 w-2.5 rounded-full ${on ? "bg-museum" : "bg-gold-bright"}`} />
                    </span>
                    {(isFound || on) && (
                      <span lang="kk" className="absolute left-11 whitespace-nowrap rounded-full bg-museum/85 px-2.5 py-1 font-serif text-sm text-ivory">
                        {o.word}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
          <p className="pointer-events-none absolute inset-x-3 bottom-3 mx-auto w-fit rounded-full bg-museum/70 px-4 py-2 text-center text-xs text-ivory/70 backdrop-blur">{t("yurt.hint")}</p>
          <Link href="/explore" className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-museum/70 px-3 py-2 text-xs text-ivory/80 backdrop-blur hover:text-ivory">
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("explore.title")}
          </Link>
        </div>

        <aside className="flex flex-col gap-5">
          <div className="rounded-[var(--radius-md)] border border-ivory/10 p-5">
            <div className="flex items-center justify-between">
              <h1 className="font-serif text-2xl">{t("explore.yurt")}</h1>
              <span className="font-serif text-xl tabular-nums text-gold-bright">
                {yurtFound.length}/{yurtObjects.length}
              </span>
            </div>
            <p className="mt-2 text-sm text-ivory/60">{t("yurt.challengeText")}</p>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-ivory/10" role="progressbar" aria-valuemin={0} aria-valuemax={yurtObjects.length} aria-valuenow={yurtFound.length} aria-label={t("yurt.challenge")}>
              <div className="h-full bg-gold transition-[width] duration-700" style={{ width: `${(yurtFound.length / yurtObjects.length) * 100}%` }} />
            </div>
            {done && (
              <p className="pop-in mt-4 flex items-center gap-2 text-sm text-gold-bright">
                <Trophy className="h-4 w-4" />
                {t("yurt.complete")}
              </p>
            )}
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {yurtObjects.map((o) => {
                const f = yurtFound.includes(o.id);
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => select(o.id)}
                      aria-pressed={selected === o.id}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-serif text-sm transition-colors ${selected === o.id ? "border-gold bg-gold text-museum" : f ? "border-gold/40 text-ivory" : "border-ivory/15 text-ivory/45 hover:text-ivory"}`}
                    >
                      {f && <Check className="h-3 w-3" />}
                      <span lang="kk">{f || selected === o.id ? o.word : "?"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex-1 rounded-[var(--radius-md)] bg-ivory p-5 text-forest" aria-live="polite">
            {obj ? (
              <div key={obj.id} className="pop-in">
                <p className="text-xs text-forest/55">{t("yurt.found")}</p>
                <p lang="kk" className="font-serif mt-1 text-4xl">
                  {obj.word}
                </p>
                <p className="text-sm text-forest/65">{tr(obj.meaning)}</p>
                <p className="mt-4 leading-relaxed text-forest/85">{tr(obj.text)}</p>
                <div className="mt-4">
                  <WordList words={[{ id: obj.id, word: obj.word, meaning: obj.meaning }]} source="yurt" />
                </div>
              </div>
            ) : (
              <p className="font-serif text-xl leading-snug text-forest/70">{t("yurt.select")}</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
