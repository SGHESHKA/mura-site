"use client";

import { useRef, useState } from "react";
import { Download, Save, Shuffle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { progress, useProgress } from "@/lib/progress";
import { motifs, swatches } from "@/data/ornaments";
import { PageHeader } from "@/components/ui/PageHeader";
import { OrnamentArt, DEFAULT_ORNAMENT, type OrnamentSettings } from "./OrnamentArt";

function Swatches({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  const { tr } = useI18n();
  return (
    <fieldset>
      <legend className="mb-2 text-xs text-ivory/55">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {swatches.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.hex)}
            aria-pressed={value.toLowerCase() === s.hex.toLowerCase()}
            aria-label={tr(s.name)}
            title={tr(s.name)}
            className={`h-8 w-8 rounded-full border-2 transition-transform ${value.toLowerCase() === s.hex.toLowerCase() ? "scale-110 border-gold-bright" : "border-ivory/15 hover:scale-105"}`}
            style={{ background: s.hex }}
          />
        ))}
      </div>
    </fieldset>
  );
}

function Range({ label, value, min, max, step, onChange, suffix = "" }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; suffix?: string }) {
  const id = `r-${label}`;
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-ivory/55">
        <label htmlFor={id}>{label}</label>
        <span className="tabular-nums">
          {value}
          {suffix}
        </span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[#C29A5B]" />
    </div>
  );
}

export function Workshop() {
  const { t, tr } = useI18n();
  const { designs } = useProgress();
  const [s, setS] = useState<OrnamentSettings>(DEFAULT_ORNAMENT);
  const [flash, setFlash] = useState("");
  const svg = useRef<SVGSVGElement>(null);
  const set = <K extends keyof OrnamentSettings>(k: K, v: OrnamentSettings[K]) => setS((p) => ({ ...p, [k]: v }));
  const motif = motifs.find((m) => m.id === s.motif)!;

  const serialize = () => new XMLSerializer().serializeToString(svg.current!);
  const download = (href: string, name: string) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    a.click();
  };
  const exportSvg = () => {
    const url = URL.createObjectURL(new Blob([serialize()], { type: "image/svg+xml" }));
    download(url, `mura-oyu-${s.motif}.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const exportPng = () => {
    const img = new Image();
    const url = URL.createObjectURL(new Blob([serialize()], { type: "image/svg+xml" }));
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 1600;
      c.getContext("2d")!.drawImage(img, 0, 0, 1600, 1600);
      URL.revokeObjectURL(url);
      c.toBlob((b) => {
        if (!b) return;
        const u = URL.createObjectURL(b);
        download(u, `mura-oyu-${s.motif}.png`);
        setTimeout(() => URL.revokeObjectURL(u), 1000);
      }, "image/png");
    };
    img.src = url;
  };
  const save = () => {
    progress.saveDesign(serialize());
    setFlash(t("workshop.saved"));
    setTimeout(() => setFlash(""), 1600);
  };
  const random = () => {
    const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
    const fg = pick(swatches).hex;
    let bg = pick(swatches).hex;
    while (bg === fg) bg = pick(swatches).hex;
    setS({
      ...s,
      motif: pick(motifs).id,
      fg,
      bg,
      accent: pick(swatches.filter((x) => x.hex !== bg)).hex,
      symmetry: pick([1, 2, 4, 6, 8]),
      rotation: pick([0, 15, 30, 45]),
      layout: pick(["single", "tile", "border"] as const),
      repeat: pick([2, 3, 4]),
    });
  };

  return (
    <div className="bg-museum text-ivory">
      <PageHeader title={t("workshop.title")} sub={t("workshop.sub")} />
      <div className="gutter mx-auto grid max-w-[1600px] gap-8 pb-24 lg:grid-cols-[22rem_minmax(0,1fr)]">
        {/* controls */}
        <div className="order-2 flex flex-col gap-7 rounded-[var(--radius-md)] border border-ivory/10 p-5 lg:order-1">
          <fieldset>
            <legend className="mb-2 text-xs text-ivory/55">{t("workshop.motif")}</legend>
            <div className="grid grid-cols-3 gap-1.5">
              {motifs.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => set("motif", m.id)}
                  aria-pressed={s.motif === m.id}
                  className={`flex flex-col items-center gap-1 rounded-[var(--radius-sm)] border p-2 text-[0.6875rem] transition-colors ${s.motif === m.id ? "border-gold bg-gold/10 text-ivory" : "border-ivory/10 text-ivory/60 hover:border-ivory/30"}`}
                >
                  <svg viewBox="0 0 100 100" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" aria-hidden>
                    {m.paths.map((p, i) => (
                      <path key={i} d={p.d} transform={p.r ? `rotate(${p.r} 50 50)` : undefined} />
                    ))}
                  </svg>
                  {tr(m.name)}
                </button>
              ))}
            </div>
          </fieldset>
          <Swatches label={t("workshop.fg")} value={s.fg} onChange={(v) => set("fg", v)} />
          <Swatches label={t("workshop.bg")} value={s.bg} onChange={(v) => set("bg", v)} />
          <Swatches label={`${t("workshop.colors")} 2`} value={s.accent} onChange={(v) => set("accent", v)} />
          <fieldset>
            <legend className="mb-2 text-xs text-ivory/55">{t("workshop.layout")}</legend>
            <div className="grid grid-cols-3 gap-1 rounded-full border border-ivory/10 p-1">
              {(["single", "tile", "border"] as const).map((l) => (
                <button key={l} type="button" onClick={() => set("layout", l)} aria-pressed={s.layout === l} className={`rounded-full py-2 text-xs font-semibold transition-colors ${s.layout === l ? "bg-ivory text-museum" : "text-ivory/60 hover:text-ivory"}`}>
                  {t(`workshop.${l}` as const)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-xs text-ivory/55">{t("workshop.symmetry")}</legend>
            <div className="grid grid-cols-5 gap-1">
              {[1, 2, 4, 6, 8].map((n) => (
                <button key={n} type="button" onClick={() => set("symmetry", n)} aria-pressed={s.symmetry === n} className={`rounded-[var(--radius-sm)] border py-2 text-sm tabular-nums ${s.symmetry === n ? "border-gold bg-gold text-museum" : "border-ivory/10 text-ivory/70 hover:border-ivory/30"}`}>
                  ×{n}
                </button>
              ))}
            </div>
          </fieldset>
          <Range label={t("workshop.rotation")} value={s.rotation} min={0} max={180} step={5} onChange={(v) => set("rotation", v)} suffix="°" />
          <Range label={t("workshop.scale")} value={s.scale} min={0.4} max={1.2} step={0.05} onChange={(v) => set("scale", Number(v.toFixed(2)))} />
          {s.layout === "tile" && <Range label={t("workshop.repeat")} value={s.repeat} min={2} max={6} step={1} onChange={(v) => set("repeat", v)} />}
          <button type="button" onClick={random} className="btn btn-line">
            <Shuffle className="h-4 w-4" />
            {t("workshop.random")}
          </button>
        </div>

        {/* preview */}
        <div className="order-1 lg:order-2">
          <div className="mx-auto w-full max-w-[44rem]">
            <div className="overflow-hidden rounded-[var(--radius-sm)] shadow-[var(--shadow-museum)]">
              <OrnamentArt ref={svg} s={s} className="h-auto w-full" title={`MURA — ${tr(motif.name)}`} />
            </div>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <p className="max-w-sm text-sm text-ivory/60">
                <span className="font-serif text-xl text-ivory">{tr(motif.name)}</span>
                <span className="block">
                  {t("workshop.meaning")}: {tr(motif.meaning)}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={save} className="btn btn-line">
                  <Save className="h-4 w-4" />
                  {flash || t("common.save")}
                </button>
                <button type="button" onClick={exportSvg} className="btn btn-line">
                  <Download className="h-4 w-4" />
                  SVG
                </button>
                <button type="button" onClick={exportPng} className="btn btn-gold">
                  <Download className="h-4 w-4" />
                  PNG
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {designs.length > 0 && (
        <section className="gutter mx-auto max-w-[1600px] pb-16">
          <h2 className="font-serif mb-5 text-2xl">{t("profile.designs")}</h2>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {designs.map((d) => (
              <li key={d.id} className="aspect-square overflow-hidden rounded-[var(--radius-sm)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/svg+xml;utf8,${encodeURIComponent(d.svg)}`} alt="" className="h-full w-full" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="gutter mx-auto max-w-[1600px] border-t border-ivory/10 pb-28 pt-14">
        <h2 className="font-serif text-2xl">{t("workshop.future")}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {(["workshop.f1", "workshop.f2", "workshop.f3"] as const).map((k) => (
            <li key={k} className="rounded-[var(--radius-sm)] border border-dashed border-ivory/15 p-5">
              <span className="text-xs text-ivory/45">{t("explore.soon")}</span>
              <p className="font-serif mt-2 text-xl text-ivory/75">{t(k)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
