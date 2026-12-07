"use client";

import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import type { MotifPath } from "@/data/ornaments";

/* Procedural textures are generated once per session and shared. */
const cache = new Map<string, THREE.Texture>();

function canvasTexture(key: string, size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat?: [number, number]) {
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  cache.set(key, tex);
  return tex;
}

// deterministic pseudo random
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function woodTexture(tone: "warm" | "light" | "dark" = "warm") {
  const base = { warm: [126, 76, 40], light: [176, 124, 74], dark: [74, 44, 26] }[tone];
  return canvasTexture(`wood-${tone}`, 512, (ctx, s) => {
    const r = rng(7);
    ctx.fillStyle = `rgb(${base.join(",")})`;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 140; i++) {
      const x = r() * s;
      const w = 0.5 + r() * 2.5;
      const k = r() < 0.5 ? -1 : 1;
      const shade = 18 * r() * k;
      ctx.strokeStyle = `rgba(${base[0] + shade},${base[1] + shade * 0.7},${base[2] + shade * 0.5},${0.35 + r() * 0.4})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      for (let y = 0; y <= s; y += 16) ctx.lineTo(x + Math.sin(y * 0.02 + i) * 6 + Math.sin(y * 0.003 + i * 2) * 14, y);
      ctx.stroke();
    }
  });
}

export function feltTexture(color: string, key = color) {
  return canvasTexture(`felt-${key}`, 256, (ctx, s) => {
    const r = rng(11);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 5000; i++) {
      const v = r() < 0.5 ? 0 : 255;
      ctx.fillStyle = `rgba(${v},${v},${v},${0.025 + r() * 0.04})`;
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2);
    }
  }, [3, 3]);
}

/** A band of ram-horn ornament, used on yurt bands, doors and metal. */
export function ornamentBand(bg: string, fg: string, key: string) {
  return canvasTexture(`band-${key}`, 512, (ctx, s) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = fg;
    ctx.lineWidth = s * 0.03;
    ctx.lineCap = "round";
    const n = 4;
    const w = s / n;
    for (let i = 0; i < n; i++) {
      ctx.save();
      ctx.translate(i * w, 0);
      ctx.scale(w / 100, s / 100);
      ctx.lineWidth = 6;
      const p = new Path2D("M50 92 L50 60 C50 40 40 28 27 30 C14 32 12 50 23 55 C32 58 38 48 31 42 M50 60 C50 40 60 28 73 30 C86 32 88 50 77 55 C68 58 62 48 69 42");
      ctx.stroke(p);
      ctx.restore();
    }
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, s, s * 0.04);
    ctx.fillRect(0, s * 0.96, s, s * 0.04);
  });
}

export function latticeTexture() {
  return canvasTexture("lattice", 512, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.strokeStyle = "#b98a55";
    ctx.lineWidth = 9;
    const step = s / 6;
    for (let i = -6; i <= 12; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step + s, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i * step, s);
      ctx.lineTo(i * step + s, 0);
      ctx.stroke();
    }
    ctx.fillStyle = "#3a2516";
    for (let i = -6; i <= 12; i++)
      for (let j = 0; j <= 12; j++) {
        const x = i * step + (j % 2) * (step / 2);
        const y = (j * step) / 2;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
  }, [8, 1]);
}

/** Convert ornament motif SVG paths (100×100 box) into 3D curves centred at the origin, 1 unit wide. */
export function motifCurves(paths: MotifPath[], segments = 48): THREE.CatmullRomCurve3[] {
  const curves: THREE.CatmullRomCurve3[] = [];
  for (const p of paths) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${p.d}"/></svg>`;
    const data = new SVGLoader().parse(svg);
    for (const sp of data.paths) {
      for (const sub of sp.subPaths) {
        const pts = sub.getSpacedPoints(segments);
        const v = pts.map((q) => {
          const c = new THREE.Vector2(q.x - 50, q.y - 50);
          if (p.r) c.rotateAround(new THREE.Vector2(0, 0), (p.r * Math.PI) / 180);
          return new THREE.Vector3(c.x / 100, -c.y / 100, 0);
        });
        if (v.length > 1) curves.push(new THREE.CatmullRomCurve3(v));
      }
    }
  }
  return curves;
}

export const gold = () =>
  new THREE.MeshStandardMaterial({ color: "#d9a74e", metalness: 1, roughness: 0.28 });
export const silver = () =>
  new THREE.MeshStandardMaterial({ color: "#d8d8d2", metalness: 1, roughness: 0.32 });
export const bronze = () =>
  new THREE.MeshStandardMaterial({ color: "#9a6a45", metalness: 0.9, roughness: 0.4 });
