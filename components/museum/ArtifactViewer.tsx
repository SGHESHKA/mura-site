"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { Anchor, MarkerTracker } from "@/components/three/Markers";
import { Suspense, useEffect, useRef, useState } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, Minus, Plus, RotateCcw } from "lucide-react";
import { MODELS, FRAMING } from "@/components/three/models";
import { Studio } from "@/components/three/Studio";
import { ArtifactGlyph } from "@/components/art/ArtifactGlyph";
import { useI18n } from "@/lib/i18n";
import { useInView, useReducedMotion, useWebGL } from "@/hooks";
import type { Artifact } from "@/data/types";

function HotspotButtons({ a, active, onPick }: { a: Artifact; active: string | null; onPick: (id: string) => void }) {
  const { tr } = useI18n();
  return (
    <>
      {a.hotspots.map((h) => (
        <button
          key={h.id}
          type="button"
          data-marker={h.id}
          onClick={() => onPick(h.id)}
          aria-pressed={active === h.id}
          aria-label={tr(h.title)}
          style={{ visibility: "hidden" }}
          className="group pointer-events-auto absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full"
        >
          <span className={`absolute inset-0 rounded-full ${active === h.id ? "bg-gold" : "animate-ping bg-gold/40 [animation-duration:2.4s]"}`} />
          <span className={`relative h-3 w-3 rounded-full border-2 border-museum ${active === h.id ? "bg-museum" : "bg-gold-bright"}`} />
          <span className="pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-museum/85 px-2.5 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {tr(h.title)}
          </span>
        </button>
      ))}
    </>
  );
}

function Zoom({ zoomRef }: { zoomRef: React.RefObject<((f: number) => void) | null> }) {
  const { camera, controls } = useThree();
  useEffect(() => {
    zoomRef.current = (f: number) => {
      const c = controls as unknown as OrbitControlsImpl | null;
      const d = camera.position.length() * f;
      if (c && (d < c.minDistance || d > c.maxDistance)) return;
      camera.position.multiplyScalar(f);
      c?.update();
    };
  }, [camera, controls, zoomRef]);
  return null;
}

export function ArtifactViewer({ artifact, className = "" }: { artifact: Artifact; className?: string }) {
  const { t, tr } = useI18n();
  const wrap = useRef<HTMLDivElement>(null);
  const controls = useRef<OrbitControlsImpl>(null);
  const zoom = useRef<((f: number) => void) | null>(null);
  const anchors = useRef(new Map<string, THREE.Object3D>());
  const overlay = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const visible = useInView(wrap, "0px", true);
  const M = MODELS[artifact.model];
  const f = FRAMING[artifact.model];
  const hs = artifact.hotspots.find((h) => h.id === active);

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  const toggleFull = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await wrap.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <div
      ref={wrap}
      className={`felt relative overflow-hidden ${full ? "" : "rounded-[var(--radius-sm)]"} ${className}`}
      style={{ background: `radial-gradient(90% 80% at 50% 42%, ${artifact.palette.inner}, ${artifact.palette.mid} 58%, ${artifact.palette.outer})` }}
    >
      {webgl === false ? (
        <div className="grid h-full place-items-center p-8 text-center">
          <ArtifactGlyph slug={artifact.slug} className="h-[60%]" style={{ color: artifact.palette.accent }} />
          <p className="max-w-sm text-sm text-ivory/60">{t("common.no3d")}</p>
        </div>
      ) : webgl ? (
        <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 0.4, 7.4], fov: 32 }} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <Studio />
            <group scale={f.scale} rotation={f.rotation}>
              <M>
                {artifact.hotspots.map((h) => (
                  <Anchor key={h.id} id={h.id} position={h.position} anchors={anchors} />
                ))}
              </M>
            </group>
            <ContactShadows position={[0, -2.2, 0]} opacity={0.45} scale={10} blur={2.6} far={4} color="#000" />
          </Suspense>
          <OrbitControls
            ref={controls}
            makeDefault
            enablePan={false}
            enableDamping
            minDistance={3.5}
            maxDistance={14}
            autoRotate={!reduced && !active}
            autoRotateSpeed={0.6}
          />
          <Zoom zoomRef={zoom} />
          <MarkerTracker anchors={anchors} overlay={overlay} />
        </Canvas>
      ) : (
        <div className="grid h-full place-items-center text-sm text-ivory/50">{t("common.loading3d")}</div>
      )}

      {webgl && (
        <div ref={overlay} className="pointer-events-none absolute inset-0 overflow-hidden">
          <HotspotButtons a={artifact} active={active} onPick={(id) => setActive((v) => (v === id ? null : id))} />
        </div>
      )}

      {/* reconstruction label */}
      <p className="pointer-events-none absolute left-4 top-4 rounded-full border border-ivory/15 bg-museum/60 px-3 py-1.5 text-[0.6875rem] text-ivory/75 backdrop-blur">
        {t("common.reconstruction")}
      </p>

      {/* controls */}
      {webgl && (
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button type="button" onClick={toggleFull} title={full ? t("common.exitFullscreen") : t("common.fullscreen")} aria-label={full ? t("common.exitFullscreen") : t("common.fullscreen")} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 bg-museum/60 text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold-bright">
            {full ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => zoom.current?.(0.85)} title="Zoom in" aria-label="Zoom in" className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 bg-museum/60 text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold-bright">
            <Plus className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => zoom.current?.(1.18)} title="Zoom out" aria-label="Zoom out" className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 bg-museum/60 text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold-bright">
            <Minus className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => { controls.current?.reset(); setActive(null); }} title={t("common.reset")} aria-label={t("common.reset")} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 bg-museum/60 text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold-bright">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* hotspot caption */}
      <div aria-live="polite" className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center">
        {hs ? (
          <div key={hs.id} className="pop-in pointer-events-auto max-w-md rounded-[var(--radius-md)] border border-gold/30 bg-museum/85 p-4 text-ivory backdrop-blur">
            <p className="font-serif text-xl text-gold-bright">{tr(hs.title)}</p>
            <p className="mt-1 text-sm text-ivory/75">{tr(hs.text)}</p>
          </div>
        ) : (
          webgl && <p className="rounded-full bg-museum/60 px-3 py-1.5 text-xs text-ivory/60 backdrop-blur">{t("common.hotspots")}</p>
        )}
      </div>
    </div>
  );
}
