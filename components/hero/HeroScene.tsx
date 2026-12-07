"use client";
/* React Three Fiber scenes mutate three.js objects every frame and seed random
   layouts once; the React Compiler purity/immutability rules do not apply here. */
/* eslint-disable react-hooks/purity, react-hooks/immutability */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { MODELS, FRAMING } from "@/components/three/models";
import { Studio } from "@/components/three/Studio";
import { gold, motifCurves } from "@/components/three/materials";
import { motifs } from "@/data/ornaments";
import type { ModelKey } from "@/data/types";

/** Mutable animation state shared between the DOM timeline (GSAP) and the render loop. */
export type HeroAnim = {
  shown: number; // index of the visible artifact
  spin: number; // radians added to the artifact's Y rotation
  shrink: number; // 1 = full size, used to conceal the swap at the transition peak
  spread: number; // 1 = decor in place, 0 = imploded to centre
  reseed: number; // incremented to pick new decor home positions
  theme: number; // decor colour theme index
  inspect: boolean;
  reduced: boolean;
};

// Reference constants from the motion spec (pixels / degrees at 60 Hz)
const LERP_POINTER = 0.05;
const ORBIT_X_DEG = 40;
const ORBIT_Y_DEG = 20;
const PARALLAX = { fg: 60, mid: -30, far: -15 } as const;
const REPEL_RADIUS = 400;
const REPEL_MAX = 80;
const REPEL_LERP = 0.1;
const IDLE_FLOAT = 15;
const IDLE_ROT_DEG = 6;
const FLOAT_DURS = [5, 7, 6, 8, 5.5, 6.5, 9, 11, 10];
const ARTIFACT_FLOAT_PX = 20;
const ARTIFACT_FLOAT_DUR = 6;
const CAM_DIST = 11.5;

const damp = (k: number, dt: number) => 1 - Math.pow(1 - k, dt * 60);

type Pointer = { x: number; y: number; px: number; py: number; active: boolean };

const THEMES = [
  { metal: "#d9a74e", accent: "#d8c49a" }, // dombra: gold + bone
  { metal: "#c08f58", accent: "#efe6d2" }, // yurt: wood bronze + ivory felt
  { metal: "#dcdcd4", accent: "#c2412d" }, // saukele: silver + coral
  { metal: "#eab95a", accent: "#b07a3a" }, // golden man: bright gold + bronze
];

type DecorKind = "horn" | "disc" | "bead" | "diamond";
type Decor = { layer: keyof typeof PARALLAX; kind: DecorKind; base: THREE.Vector3; size: number };

// Composition keeps the left text column and the right selector mostly clear.
const DECOR: Decor[] = [
  // far background
  { layer: "far", kind: "horn", base: new THREE.Vector3(-3.6, 2.4, -4), size: 2.2 },
  { layer: "far", kind: "horn", base: new THREE.Vector3(4.6, -2.3, -4.5), size: 2.6 },
  { layer: "far", kind: "diamond", base: new THREE.Vector3(2.6, 3.0, -4), size: 0.5 },
  { layer: "far", kind: "diamond", base: new THREE.Vector3(-5.2, -2.8, -4), size: 0.4 },
  // mid
  { layer: "mid", kind: "disc", base: new THREE.Vector3(-1.9, 1.6, -1.2), size: 0.3 },
  { layer: "mid", kind: "horn", base: new THREE.Vector3(2.1, 1.9, -1.4), size: 0.9 },
  { layer: "mid", kind: "bead", base: new THREE.Vector3(1.7, -1.2, -1), size: 0.14 },
  { layer: "mid", kind: "disc", base: new THREE.Vector3(-1.6, -1.9, -1.3), size: 0.22 },
  { layer: "mid", kind: "diamond", base: new THREE.Vector3(2.9, 0.2, -1.6), size: 0.22 },
  // foreground
  { layer: "fg", kind: "bead", base: new THREE.Vector3(-1.4, -0.9, 2.2), size: 0.1 },
  { layer: "fg", kind: "disc", base: new THREE.Vector3(1.5, 0.9, 2.4), size: 0.16 },
  { layer: "fg", kind: "horn", base: new THREE.Vector3(1.2, -1.9, 2.0), size: 0.5 },
  { layer: "fg", kind: "bead", base: new THREE.Vector3(-0.8, 1.9, 2.6), size: 0.08 },
];

function usePointer() {
  const p = useRef<Pointer>({ x: 0, y: 0, px: -9999, py: -9999, active: false });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      p.current.x = e.clientX / window.innerWidth - 0.5;
      p.current.y = e.clientY / window.innerHeight - 0.5;
      p.current.px = e.clientX;
      p.current.py = e.clientY;
      p.current.active = true;
    };
    const leave = () => {
      p.current.px = p.current.py = -9999;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);
  return p;
}

function GoldDust({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, speeds, sprite } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      speeds[i] = 0.08 + Math.random() * 0.22;
    }
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,236,190,1)");
    g.addColorStop(0.35, "rgba(232,190,110,0.55)");
    g.addColorStop(1, "rgba(232,190,110,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const sprite = new THREE.CanvasTexture(c);
    return { positions, speeds, sprite };
  }, [count]);

  useFrame((state, dt) => {
    if (reduced || !ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      arr[i * 3] += Math.sin(t * 0.3 + i) * 0.0015;
      if (arr[i * 3 + 1] > 4.8) arr[i * 3 + 1] = -4.8;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} size={0.09} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.75} />
    </points>
  );
}

function Decorations({ anim, pointer, compact }: { anim: React.RefObject<HeroAnim>; pointer: React.RefObject<Pointer>; compact: boolean }) {
  const { camera, size } = useThree();
  const refs = useRef<(THREE.Object3D | null)[]>([]);
  const state = useRef(
    DECOR.map(() => ({ rx: 0, ry: 0, angle: Math.random() * Math.PI * 2, homeX: 0, homeY: 0 })),
  );
  const seed = useRef(-1);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const smooth = useRef({ x: 0, y: 0 });

  const geos = useMemo(() => {
    const horn = motifCurves(motifs[0].paths, 40).map((c) => new THREE.TubeGeometry(c, 40, 0.035, 6, false));
    return {
      horn,
      disc: new THREE.CylinderGeometry(1, 1, 0.12, 6),
      bead: new THREE.IcosahedronGeometry(1, 2),
      diamond: new THREE.OctahedronGeometry(1, 0),
    };
  }, []);
  const themeColors = useMemo(() => THEMES.map((t) => ({ metal: new THREE.Color(t.metal), accent: new THREE.Color(t.accent) })), []);
  const mats = useMemo(() => {
    const metal = gold();
    metal.roughness = 0.32;
    metal.metalness = 0.85;
    metal.emissive = new THREE.Color("#3a2408");
    metal.transparent = true;
    const accent = new THREE.MeshStandardMaterial({ color: THEMES[0].accent, roughness: 0.6, metalness: 0.2, emissive: new THREE.Color("#1a120a"), transparent: true });
    return { metal, accent };
  }, []);

  useFrame((s, dt) => {
    const a = anim.current;
    const p = pointer.current;
    const k = damp(LERP_POINTER, dt);
    smooth.current.x += (p.x - smooth.current.x) * k;
    smooth.current.y += (p.y - smooth.current.y) * k;

    // theme
    const th = themeColors[a.theme % themeColors.length];
    mats.metal.color.lerp(th.metal, damp(0.08, dt));
    mats.accent.color.lerp(th.accent, damp(0.08, dt));
    mats.metal.opacity = mats.accent.opacity = Math.min(1, Math.max(0, a.spread));

    if (seed.current !== a.reseed) {
      seed.current = a.reseed;
      state.current.forEach((st) => {
        // New random composition offsets (reference: ±100px)
        st.homeX = a.reseed === 0 ? 0 : (Math.random() - 0.5) * 200;
        st.homeY = a.reseed === 0 ? 0 : (Math.random() - 0.5) * 200;
      });
    }

    const t = s.clock.elapsedTime;
    const camDist = camera.position.length();
    const fov = ((camera as THREE.PerspectiveCamera).fov * Math.PI) / 180;

    DECOR.forEach((d, i) => {
      const obj = refs.current[i];
      if (!obj) return;
      const st = state.current[i];
      const depth = Math.max(1, camDist - d.base.z);
      const wpp = (2 * Math.tan(fov / 2) * depth) / size.height; // world units per pixel at this depth
      const scaleX = compact ? 0.8 : 1;

      // Base position in world before effects
      const bx = d.base.x * scaleX;
      const by = d.base.y;

      // Pointer repulsion in screen space (no DOM layout reads)
      let targetRx = 0;
      let targetRy = 0;
      let speedMult = 1;
      if (!a.inspect && a.spread > 0.98) {
        tmp.set(bx + (st.homeX + st.rx) * wpp, by - (st.homeY + st.ry) * wpp, d.base.z).project(camera);
        const sx = (tmp.x * 0.5 + 0.5) * size.width;
        const sy = (-tmp.y * 0.5 + 0.5) * size.height;
        const dx = p.px - sx;
        const dy = p.py - sy;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL_RADIUS && dist > 0.0001) {
          const force = (REPEL_RADIUS - dist) / REPEL_RADIUS;
          targetRx = (dx / dist) * force * -REPEL_MAX;
          targetRy = (dy / dist) * force * -REPEL_MAX;
          speedMult = 1 + force * 5;
        }
      }
      const kr = damp(REPEL_LERP, dt);
      st.rx += (targetRx - st.rx) * kr;
      st.ry += (targetRy - st.ry) * kr;
      if (!a.reduced) st.angle += ((0.2 * Math.PI) / 180) * speedMult * dt * 60;

      const dur = FLOAT_DURS[i % FLOAT_DURS.length];
      const phase = (t + i * 0.7) * ((Math.PI * 2) / dur);
      const floatY = a.reduced ? 0 : Math.sin(phase) * IDLE_FLOAT;
      const floatAngle = a.reduced ? 0 : ((Math.cos(phase) * IDLE_ROT_DEG) * Math.PI) / 180;

      const par = PARALLAX[d.layer];
      const offX = (st.homeX + st.rx + smooth.current.x * par) * wpp;
      const offY = -(st.homeY + st.ry + floatY + smooth.current.y * par) * wpp;

      const spread = a.spread;
      obj.position.set((bx + offX) * spread, (by + offY) * spread, d.base.z);
      obj.rotation.set(st.angle * 0.6, st.angle + floatAngle, floatAngle);
      const sc = (compact ? (d.layer === "fg" ? 0 : 0.55) : 1) * d.size * (0.1 + 0.9 * Math.max(0, spread));
      obj.scale.setScalar(sc);
    });
  });

  return (
    <group>
      {DECOR.map((d, i) => (
        <group key={i} ref={(el) => void (refs.current[i] = el)}>
          {d.kind === "horn" ? (
            geos.horn.map((g, k) => <mesh key={k} geometry={g} material={mats.metal} />)
          ) : (
            <mesh geometry={geos[d.kind]} material={d.kind === "diamond" ? mats.accent : mats.metal} />
          )}
        </group>
      ))}
    </group>
  );
}

function Artifacts({ models, anim, compact }: { models: ModelKey[]; anim: React.RefObject<HeroAnim>; compact: boolean }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const root = useRef<THREE.Group>(null);
  const frame = useRef(0);
  const { size, camera } = useThree();

  useFrame((s) => {
    const a = anim.current;
    frame.current++;
    // Render every model for the first frames (hidden by the entrance fade) to warm up shaders.
    groups.current.forEach((g, i) => {
      if (g) g.visible = frame.current < 3 || i === a.shown;
    });
    if (!root.current) return;
    const t = s.clock.elapsedTime;
    const fov = ((camera as THREE.PerspectiveCamera).fov * Math.PI) / 180;
    const wpp = (2 * Math.tan(fov / 2) * CAM_DIST) / size.height;
    const float = a.reduced ? 0 : Math.sin((t * Math.PI * 2) / ARTIFACT_FLOAT_DUR) * ARTIFACT_FLOAT_PX * wpp;
    root.current.position.y = (compact ? -1.05 : 0) + float;
    root.current.rotation.y = a.spin + (a.reduced || a.inspect ? 0 : Math.sin(t * 0.25) * 0.12);
    root.current.scale.setScalar((compact ? 0.6 : 1) * Math.max(0.001, a.shrink));
  });

  return (
    <group ref={root}>
      {models.map((m, i) => {
        const M = MODELS[m];
        const f = FRAMING[m];
        return (
          <group key={m} ref={(el) => void (groups.current[i] = el)} visible={i === 0} scale={f.scale} rotation={f.rotation} position={[0, f.y ?? 0, 0]}>
            <M />
          </group>
        );
      })}
    </group>
  );
}

function CameraRig({ anim, pointer }: { anim: React.RefObject<HeroAnim>; pointer: React.RefObject<Pointer> }) {
  const cur = useRef({ x: 0, y: 0 });
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, dt) => {
    const a = anim.current;
    if (a.inspect) return;
    const p = pointer.current;
    const k = damp(LERP_POINTER, dt);
    cur.current.x += (p.x - cur.current.x) * k;
    cur.current.y += (p.y - cur.current.y) * k;
    const az = ((a.reduced ? 0 : cur.current.x * ORBIT_X_DEG) * Math.PI) / 180;
    const pol = ((90 + (a.reduced ? 0 : cur.current.y * ORBIT_Y_DEG)) * Math.PI) / 180;
    target.setFromSphericalCoords(CAM_DIST, pol, az);
    camera.position.lerp(target, damp(0.08, dt));
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({
  models,
  anim,
  active,
  inspect,
  compact,
}: {
  models: ModelKey[];
  anim: React.RefObject<HeroAnim>;
  active: boolean;
  inspect: boolean;
  compact: boolean;
}) {
  const pointer = usePointer();
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, dpr]}
      camera={{ position: [0, 0, CAM_DIST], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: inspect ? "none" : "pan-y" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <Studio />
      <CameraRig anim={anim} pointer={pointer} />
      <Artifacts models={models} anim={anim} compact={compact} />
      <Decorations anim={anim} pointer={pointer} compact={compact} />
      <GoldDust count={compact ? 110 : 240} reduced={anim.current.reduced} />
      {inspect && <OrbitControls makeDefault enablePan={false} minDistance={6} maxDistance={18} enableDamping />}
    </Canvas>
  );
}
