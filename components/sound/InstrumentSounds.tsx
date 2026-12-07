"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { Play, Square } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { instruments, instrumentById } from "@/data/instruments";
import { nowPlaying, pluckString, stopAll, subscribePlaying, toggleInstrument, type InstrumentId } from "@/lib/instruments";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";

export function usePlaying() {
  return useSyncExternalStore(subscribePlaying, nowPlaying, () => null);
}

/** Animated level bars shown while an instrument plays. */
function Bars({ on }: { on: boolean }) {
  return (
    <span aria-hidden className="flex h-4 items-end gap-[3px]">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-current ${on ? "sound-bar" : ""}`}
          style={{ height: on ? undefined : "30%", animationDelay: `${i * 0.13}s` }}
        />
      ))}
    </span>
  );
}

/** Play / stop button for one instrument. */
export function InstrumentPlayButton({ id, className = "btn btn-line" }: { id: InstrumentId; className?: string }) {
  const { t, tr } = useI18n();
  const playing = usePlaying() === id;
  const info = instrumentById(id);
  return (
    <button
      type="button"
      onClick={() => toggleInstrument(id)}
      aria-pressed={playing}
      aria-label={`${playing ? t("sound.stop") : t("common.listen")}: ${tr(info?.name)}`}
      className={className}
    >
      {playing ? <Square className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
      {playing ? t("sound.stop") : t("common.listen")}
      <Bars on={playing} />
    </button>
  );
}

/** Stop any sound when the component that started it leaves the page. */
export function useStopOnUnmount() {
  useEffect(() => () => stopAll(), []);
}

/* ── Home section: the instrument sound board ─────────────── */
export function InstrumentSounds() {
  const { t, tr } = useI18n();
  const playing = usePlaying();
  useStopOnUnmount();

  return (
    <section id="sounds" aria-labelledby="sounds-title" className="felt relative overflow-hidden bg-museum py-28 text-ivory md:py-36">
      <div className="gutter mx-auto max-w-[1600px]">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end">
          <h2 id="sounds-title" className="font-serif font-narrow max-w-3xl text-[clamp(2.6rem,1.4rem+3.6vw,5.5rem)] font-light leading-[0.95]">
            {t("sound.title")}
          </h2>
          <div>
            <p className="text-ivory/70">{t("sound.sub")}</p>
            <p className="mt-3 text-xs leading-relaxed text-ivory/45">{t("sound.note")}</p>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {instruments.map((ins) => {
            const on = playing === ins.id;
            return (
              <li key={ins.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => toggleInstrument(ins.id)}
                  aria-pressed={on}
                  aria-label={`${on ? t("sound.stop") : t("common.listen")}: ${tr(ins.name)}`}
                  className={`group relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[var(--radius-sm)] outline-offset-4 transition-transform duration-700 ease-[var(--ease-museum)] hover:-translate-y-1 ${on ? "ring-2 ring-gold" : ""}`}
                  style={{ background: `radial-gradient(90% 80% at 50% 40%, ${ins.color.bg}, #0b0807)` }}
                >
                  <ArtifactGlyph
                    slug={ins.id}
                    className={`h-[68%] transition-transform duration-700 ease-[var(--ease-museum)] group-hover:scale-[1.04] ${on ? "sound-wobble" : ""}`}
                    style={{ color: ins.color.accent }}
                  />
                  <span
                    className={`absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full transition-colors ${on ? "bg-gold text-museum" : "bg-ivory/10 text-ivory group-hover:bg-gold group-hover:text-museum"}`}
                  >
                    {on ? <Square className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                  </span>
                  <span className="absolute left-4 top-4 text-gold-bright">
                    <Bars on={on} />
                  </span>
                </button>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl">{tr(ins.name)}</h3>
                  <span className="shrink-0 text-xs text-ivory/45">{tr(ins.kind)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">{tr(ins.text)}</p>
                {ins.id === "dombra" && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs text-ivory/45">{t("sound.strings")}</p>
                    <div className="flex gap-2">
                      {([0, 1] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => pluckString(st)}
                          className="flex-1 rounded-full border border-ivory/20 px-3 py-2 text-xs font-semibold transition-colors hover:border-gold hover:text-gold-bright active:scale-95"
                        >
                          {st ? t("sound.high") : t("sound.low")}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {ins.artifact && (
                  <Link href={`/museum/${ins.artifact}`} className="link-underline mt-4 w-fit text-sm font-semibold text-gold-bright">
                    {t("hero.openExhibit")}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
