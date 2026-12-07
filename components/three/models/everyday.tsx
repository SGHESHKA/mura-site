"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { feltTexture, gold, motifCurves, woodTexture } from "../materials";
import { motifs } from "@/data/ornaments";

type P = { children?: React.ReactNode };

/** Kamshy: wooden handle with bone rings, three-strand braided lash, wrist loop and tassel. */
export function Kamshy({ children }: P) {
  const g = useMemo(() => {
    const center = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, 0.1, 0),
      new THREE.Vector3(0.1, 0.02, 0.05),
      new THREE.Vector3(0.9, -0.18, 0.02),
      new THREE.Vector3(1.6, -0.48, -0.05),
      new THREE.Vector3(2.0, -0.78, 0),
    ]);
    const n = 260;
    const frames = center.computeFrenetFrames(n, false);
    const strands: THREE.TubeGeometry[] = [];
    for (let k = 0; k < 3; k++) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const p = center.getPointAt(t);
        const r = 0.045 * (1 - t * 0.6);
        const a = t * 70 + (k * Math.PI * 2) / 3;
        p.addScaledVector(frames.normals[i], Math.cos(a) * r).addScaledVector(frames.binormals[i], Math.sin(a) * r);
        pts.push(p);
      }
      strands.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, 0.03 * 1, 6, false));
    }
    const loop = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(
        [new THREE.Vector3(-1.78, 0.1, 0), new THREE.Vector3(-2.05, 0.32, 0.05), new THREE.Vector3(-2.3, 0.05, 0), new THREE.Vector3(-2.05, -0.2, -0.05), new THREE.Vector3(-1.78, 0.1, 0)],
        true,
      ),
      60,
      0.018,
      6,
      true,
    );
    return { strands, loop };
  }, []);
  const mats = useMemo(
    () => ({
      wood: new THREE.MeshPhysicalMaterial({ map: woodTexture("dark"), roughness: 0.4, clearcoat: 0.6 }),
      leather: new THREE.MeshStandardMaterial({ color: "#6b3f22", roughness: 0.75 }),
      leather2: new THREE.MeshStandardMaterial({ color: "#4a2a16", roughness: 0.75 }),
      bone: new THREE.MeshStandardMaterial({ color: "#eadfc7", roughness: 0.5 }),
      gold: gold(),
    }),
    [],
  );
  return (
    <group rotation={[0, 0, 0.12]} position={[0.1, 0.1, 0]}>
      <mesh position={[-1.2, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.wood}>
        <cylinderGeometry args={[0.055, 0.075, 1.2, 16]} />
      </mesh>
      {[-1.72, -1.4, -1.0, -0.66].map((x) => (
        <mesh key={x} position={[x, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={x === -1.72 ? mats.gold : mats.bone}>
          <cylinderGeometry args={[0.085, 0.085, 0.06, 16]} />
        </mesh>
      ))}
      {g.strands.map((s, i) => (
        <mesh key={i} geometry={s} material={i % 2 ? mats.leather2 : mats.leather} />
      ))}
      <mesh geometry={g.loop} material={mats.leather2} />
      {/* tassel */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[2.02 + (i - 3) * 0.012, -0.95, (i % 2) * 0.02]} rotation={[0, 0, (i - 3) * 0.08]} material={mats.leather}>
          <cylinderGeometry args={[0.008, 0.004, 0.34, 4]} />
        </mesh>
      ))}
      {children}
    </group>
  );
}

/** An approximation of a sheep astragalus: ellipsoid with a flattened alshy face and concave täiki side. */
function asykGeometry() {
  const geo = new THREE.IcosahedronGeometry(1, 5);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.x *= 1.0;
    v.y *= 0.62;
    v.z *= 0.72;
    if (v.z > 0.42) v.z = 0.42 + (v.z - 0.42) * 0.2; // alshy: flat
    if (v.z < 0) v.z += 0.18 * (1 - v.x * v.x) * Math.max(0, 1 - Math.abs(v.y) * 1.4); // täiki: concave
    v.y += 0.14 * v.x * v.x - 0.08; // saddle
    v.y += 0.05 * Math.sin(v.x * 5) * Math.cos(v.z * 4);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function Asyk({ children }: P) {
  const geo = useMemo(() => asykGeometry(), []);
  const mats = useMemo(
    () => ({
      bone: new THREE.MeshPhysicalMaterial({ color: "#eadcc0", roughness: 0.55, clearcoat: 0.2 }),
      saka: new THREE.MeshPhysicalMaterial({ color: "#a33a24", roughness: 0.4, clearcoat: 0.5 }),
      felt: new THREE.MeshStandardMaterial({ map: feltTexture("#3b2a20", "brown"), roughness: 1 }),
    }),
    [],
  );
  const row: [number, number, number, number][] = [
    [-1.05, -0.35, 0.3, 0.2],
    [-0.35, -0.38, -0.1, 1.4],
    [0.35, -0.36, 0.2, 3.0],
    [1.1, -0.36, 0.25, 2.2],
  ];
  return (
    <group>
      <mesh position={[0, -0.62, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.felt}>
        <circleGeometry args={[1.9, 64]} />
      </mesh>
      {row.map(([x, y, z, r], i) => (
        <mesh key={i} geometry={geo} material={mats.bone} position={[x, y, z]} rotation={[0, r, 0]} scale={0.32} />
      ))}
      <mesh geometry={geo} material={mats.saka} position={[0, 0.5, 0]} rotation={[0.4, 0.6, 0.2]} scale={0.48} />
      {children}
    </group>
  );
}

/** A red felt panel with gold ram-horn medallion, camel-foot corners and a broken-horn border. */
export function OrnamentPanel({ children }: P) {
  const g = useMemo(() => {
    const tube = (id: string, r: number) => motifCurves(motifs.find((m) => m.id === id)!.paths, 48).map((c) => new THREE.TubeGeometry(c, 48, r, 6, false));
    return { horn: tube("koshkar", 0.018), foot: tube("tuietaban", 0.03), broken: tube("synyk", 0.035) };
  }, []);
  const mats = useMemo(
    () => ({
      felt: new THREE.MeshStandardMaterial({ map: feltTexture("#7a2620", "red"), roughness: 1 }),
      border: new THREE.MeshStandardMaterial({ map: feltTexture("#1d3a2e", "green"), roughness: 1 }),
      gold: gold(),
      ivory: new THREE.MeshStandardMaterial({ color: "#efe7d6", roughness: 0.9 }),
    }),
    [],
  );
  const W = 2.9;
  const H = 2.3;
  return (
    <group>
      <mesh position={[0, 0, -0.06]} material={mats.border}>
        <boxGeometry args={[W + 0.4, H + 0.4, 0.08]} />
      </mesh>
      <mesh material={mats.felt}>
        <boxGeometry args={[W, H, 0.08]} />
      </mesh>
      {/* centre medallion: 4 ram horns radiating */}
      {[0, 90, 180, 270].map((r) => (
        <group key={r} position={[0, 0, 0.05]} rotation={[0, 0, (r * Math.PI) / 180]}>
          {g.horn.map((h, i) => (
            <mesh key={i} geometry={h} material={mats.gold} position={[0, 0.42, 0]} scale={0.85} />
          ))}
        </group>
      ))}
      <mesh position={[0, 0, 0.05]} material={mats.gold}>
        <torusGeometry args={[0.12, 0.02, 8, 32]} />
      </mesh>
      {/* corners: camel foot */}
      {[
        [-1, 1],
        [1, 1],
        [-1, -1],
        [1, -1],
      ].map(([x, y]) => (
        <group key={`${x}${y}`} position={[x * 0.98, y * 0.75, 0.05]} scale={0.5}>
          {g.foot.map((h, i) => (
            <mesh key={i} geometry={h} material={mats.ivory} />
          ))}
        </group>
      ))}
      {/* border of broken horns along the bottom and top */}
      {[-1, 1].map((side) =>
        Array.from({ length: 7 }, (_, i) => (
          <group key={`${side}${i}`} position={[-1.35 + i * 0.45, side * (H / 2 + 0.1), 0.02]} rotation={[0, 0, side > 0 ? Math.PI : 0]} scale={0.3}>
            {g.broken.map((h, k) => (
              <mesh key={k} geometry={h} material={mats.gold} />
            ))}
          </group>
        )),
      )}
      {children}
    </group>
  );
}
