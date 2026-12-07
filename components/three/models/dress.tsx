"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gold, motifCurves, ornamentBand, silver } from "../materials";
import { motifs } from "@/data/ornaments";

type P = { children?: React.ReactNode };

const coneR = (y: number, yMin: number, h: number, rB: number, rT: number) => rB + ((y - yMin) / h) * (rT - rB);

/** Places instances on the surface of a cone, facing outward. */
function useConeInstances(ref: React.RefObject<THREE.InstancedMesh | null>, pts: { y: number; a: number; s?: number }[], cone: [number, number, number, number], lift = 0.01) {
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const [yMin, h, rB, rT] = cone;
    const o = new THREE.Object3D();
    const slope = Math.atan((rB - rT) / h);
    pts.forEach((p, i) => {
      const r = coneR(p.y, yMin, h, rB, rT) + lift;
      o.position.set(Math.sin(p.a) * r, p.y, Math.cos(p.a) * r);
      o.rotation.set(0, 0, 0);
      o.rotateY(p.a);
      o.rotateX(slope);
      o.scale.setScalar(p.s ?? 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [ref, pts, cone, lift]);
}

/** Bridal saukele: velvet cone, silver plaques, coral, owl-feather tuft and side pendants. */
export function Saukele({ children }: P) {
  const cone: [number, number, number, number] = [-1.3, 2.6, 0.55, 0.13];
  const plaques = useMemo(() => {
    const out: { y: number; a: number; s?: number }[] = [];
    for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) for (let y = -1.0; y < 1.1; y += 0.3) out.push({ y, a, s: 1 - (y + 1) * 0.2 });
    return out;
  }, []);
  const corals = useMemo(() => {
    const out: { y: number; a: number }[] = [];
    for (let k = 0; k < 4; k++) for (let y = -0.85; y < 1.0; y += 0.3) out.push({ y, a: (k * Math.PI) / 2 + Math.PI / 4 });
    return out;
  }, []);
  const plaqueRef = useRef<THREE.InstancedMesh>(null);
  const coralRef = useRef<THREE.InstancedMesh>(null);
  useConeInstances(plaqueRef, plaques, cone, 0.012);
  useConeInstances(coralRef, corals, cone, 0.03);

  const mats = useMemo(
    () => ({
      velvet: new THREE.MeshPhysicalMaterial({ color: "#8c1d1b", roughness: 0.9, sheen: 1, sheenColor: new THREE.Color("#ff8a70"), sheenRoughness: 0.5 }),
      silver: silver(),
      coral: new THREE.MeshStandardMaterial({ color: "#c2412d", roughness: 0.35 }),
      feather: new THREE.MeshStandardMaterial({ color: "#f3ede2", roughness: 1 }),
      band: new THREE.MeshStandardMaterial({ map: ornamentBand("#9a9a92", "#efeee8", "saukele"), metalness: 0.8, roughness: 0.35 }),
    }),
    [],
  );

  return (
    <group position={[0, 0.15, 0]}>
      <mesh material={mats.velvet}>
        <cylinderGeometry args={[0.13, 0.55, 2.6, 64]} />
      </mesh>
      <instancedMesh ref={plaqueRef} args={[undefined, undefined, plaques.length]} material={mats.silver}>
        <cylinderGeometry args={[0.085, 0.085, 0.025, 6]} />
      </instancedMesh>
      <instancedMesh ref={coralRef} args={[undefined, undefined, corals.length]} material={mats.coral}>
        <sphereGeometry args={[0.035, 10, 8]} />
      </instancedMesh>
      {/* brow band */}
      <mesh position={[0, -1.2, 0]} material={mats.band}>
        <cylinderGeometry args={[0.575, 0.585, 0.2, 64, 1, true]} />
      </mesh>
      {/* forehead fringe */}
      {Array.from({ length: 13 }, (_, i) => {
        const a = (i - 6) * 0.11;
        return (
          <group key={i} position={[Math.sin(a) * 0.6, -1.32, Math.cos(a) * 0.6]}>
            {[0, 1, 2].map((k) => (
              <mesh key={k} position={[0, -k * 0.06, 0]} material={k === 2 ? mats.coral : mats.silver}>
                <sphereGeometry args={[k === 2 ? 0.026 : 0.018, 8, 6]} />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* side pendants (salpynshaq) */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.6, -1.25, 0]}>
          {Array.from({ length: 12 }, (_, k) => (
            <mesh key={k} position={[side * k * 0.012, -k * 0.075, 0]} material={k % 3 === 2 ? mats.coral : mats.silver}>
              <sphereGeometry args={[k % 3 === 2 ? 0.035 : 0.025, 10, 8]} />
            </mesh>
          ))}
          <mesh position={[side * 0.14, -0.95, 0]} rotation={[0, 0, 0]} material={mats.silver}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 6]} />
          </mesh>
        </group>
      ))}
      {/* crown cap + üki feathers */}
      <mesh position={[0, 1.35, 0]} material={mats.silver}>
        <coneGeometry args={[0.14, 0.18, 24]} />
      </mesh>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const tilt = 0.35 + (i % 3) * 0.12;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.05, 1.55, Math.cos(a) * 0.05]} rotation={[Math.cos(a) * tilt, 0, -Math.sin(a) * tilt]} scale={[0.05, 0.22, 0.05]} material={mats.feather}>
            <sphereGeometry args={[1, 10, 8]} />
          </mesh>
        );
      })}
      {children}
    </group>
  );
}

/** Stylised winged, horned horse plaque (simplified from the Issyk headdress). */
function tulparShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.22, -0.05);
  s.bezierCurveTo(-0.2, 0.06, 0.06, 0.08, 0.14, 0.04);
  s.lineTo(0.22, 0.12); // neck
  s.lineTo(0.28, 0.1);
  s.lineTo(0.2, 0.0);
  s.lineTo(0.16, -0.12);
  s.lineTo(0.12, -0.12);
  s.lineTo(0.1, -0.04);
  s.lineTo(-0.12, -0.06);
  s.lineTo(-0.16, -0.14);
  s.lineTo(-0.2, -0.14);
  s.closePath();
  const wing = new THREE.Shape();
  wing.moveTo(-0.05, 0.05);
  wing.bezierCurveTo(-0.1, 0.22, -0.02, 0.3, 0.06, 0.26);
  wing.bezierCurveTo(0.0, 0.2, 0.04, 0.12, 0.06, 0.05);
  wing.closePath();
  return [s, wing];
}

/** Headdress of the Golden Man: tall pointed cap with arrows, tulpars, ibex and gold plaques. */
export function GoldenHeaddress({ children }: P) {
  const cone: [number, number, number, number] = [-1.3, 2.7, 0.6, 0.06];
  const plates = useMemo(() => {
    const out: { y: number; a: number; s?: number }[] = [];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 34; i++) out.push({ y: -1.2 + row * 0.11, a: (i / 34) * Math.PI * 2 + row * 0.09, s: 1 });
    for (let row = 0; row < 10; row++) for (let i = 0; i < 6; i++) out.push({ y: -0.3 + row * 0.16, a: Math.PI + (i - 2.5) * 0.35, s: 0.9 - row * 0.05 });
    return out;
  }, []);
  const plateRef = useRef<THREE.InstancedMesh>(null);
  useConeInstances(plateRef, plates, cone, 0.012);

  const g = useMemo(() => {
    const [body, wing] = tulparShape();
    const ex = { depth: 0.025, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 };
    const horn = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.04, 0.08, 0), new THREE.Vector3(-0.12, 0.12, 0), new THREE.Vector3(-0.16, 0.06, 0)]),
      16,
      0.012,
      6,
    );
    return { body: new THREE.ExtrudeGeometry(body, ex), wing: new THREE.ExtrudeGeometry(wing, ex), horn };
  }, []);

  const mats = useMemo(
    () => ({
      gold: Object.assign(gold(), { side: THREE.DoubleSide }),
      leather: new THREE.MeshStandardMaterial({ color: "#3a2214", roughness: 0.8 }),
      goldSoft: new THREE.MeshStandardMaterial({ color: "#c7953f", metalness: 1, roughness: 0.42 }),
    }),
    [],
  );
  const slope = Math.atan((0.6 - 0.06) / 2.7);

  return (
    <group position={[0, 0.05, 0]}>
      <mesh material={mats.leather}>
        <cylinderGeometry args={[0.06, 0.6, 2.7, 64]} />
      </mesh>
      <instancedMesh ref={plateRef} args={[undefined, undefined, plates.length]} material={mats.goldSoft}>
        <boxGeometry args={[0.07, 0.09, 0.012]} />
      </instancedMesh>
      {/* front arrows */}
      {[-0.5, -0.17, 0.17, 0.5].map((a, i) => {
        const y = 0.35;
        const r = coneR(y, -1.3, 2.7, 0.6, 0.06) + 0.05;
        return (
          <group key={i} position={[Math.sin(a) * r, y, Math.cos(a) * r]} rotation={[0, a, 0]}>
            <group rotation={[-slope, 0, 0]}>
              <mesh material={mats.gold}>
                <cylinderGeometry args={[0.014, 0.014, 1.25, 6]} />
              </mesh>
              <mesh position={[0, 0.68, 0]} material={mats.gold}>
                <coneGeometry args={[0.045, 0.14, 4]} />
              </mesh>
              <mesh position={[0, -0.6, 0]} rotation={[0, 0, Math.PI / 4]} material={mats.gold}>
                <boxGeometry args={[0.09, 0.09, 0.01]} />
              </mesh>
            </group>
          </group>
        );
      })}
      {/* winged horses */}
      {[-1, 1].map((side) => {
        const a = side * 0.42;
        const y = -0.55;
        const r = coneR(y, -1.3, 2.7, 0.6, 0.06) + 0.03;
        return (
          <group key={side} position={[Math.sin(a) * r, y, Math.cos(a) * r]} rotation={[-slope, a, 0]} scale={[side * 1.05, 1.05, 1.05]}>
            <mesh geometry={g.body} material={mats.gold} />
            <mesh geometry={g.wing} material={mats.gold} position={[0, 0, 0.02]} />
            <mesh geometry={g.horn} material={mats.gold} position={[0.24, 0.12, 0.02]} scale={[-1, 1, 1]} />
          </group>
        );
      })}
      {/* ibex at the top */}
      <group position={[0, 1.42, 0]} scale={0.9}>
        <mesh material={mats.gold}>
          <boxGeometry args={[0.2, 0.08, 0.06]} />
        </mesh>
        {[-0.07, 0.07].map((x) =>
          [-0.02, 0.02].map((z) => (
            <mesh key={`${x}${z}`} position={[x, -0.08, z]} material={mats.gold}>
              <cylinderGeometry args={[0.01, 0.008, 0.1, 5]} />
            </mesh>
          )),
        )}
        <mesh position={[0.11, 0.07, 0]} material={mats.gold}>
          <boxGeometry args={[0.06, 0.08, 0.05]} />
        </mesh>
        <mesh geometry={g.horn} position={[0.11, 0.1, 0]} scale={[1.4, 1.6, 1]} material={mats.gold} />
      </group>
      {/* base band */}
      <mesh position={[0, -1.26, 0]} material={mats.gold}>
        <cylinderGeometry args={[0.615, 0.62, 0.08, 64, 1, true]} />
      </mesh>
      {children}
    </group>
  );
}

/** Silver cuff bracelet with carnelian cabochons and a matching ring. */
export function Jewelry({ children }: P) {
  const horn = useMemo(() => motifCurves(motifs[0].paths, 40).map((c) => new THREE.TubeGeometry(c, 40, 0.012, 6, false)), []);
  const mats = useMemo(
    () => ({
      silver: new THREE.MeshStandardMaterial({ map: ornamentBand("#b9bab4", "#f4f4ef", "cuff"), metalness: 1, roughness: 0.3, side: THREE.DoubleSide }),
      plain: silver(),
      carnelian: new THREE.MeshPhysicalMaterial({ color: "#b0301f", roughness: 0.15, clearcoat: 1, transmission: 0.15, thickness: 0.2 }),
      dark: new THREE.MeshStandardMaterial({ color: "#2a2a28", metalness: 0.8, roughness: 0.5 }),
    }),
    [],
  );
  return (
    <group rotation={[0.25, -0.35, 0]}>
      <mesh material={mats.silver}>
        <cylinderGeometry args={[0.85, 0.85, 0.9, 72, 1, true, Math.PI * 0.12 + Math.PI, Math.PI * 1.76]} />
      </mesh>
      {/* front plate */}
      <mesh position={[0, 0, 0.88]} material={mats.plain}>
        <boxGeometry args={[0.62, 0.62, 0.04]} />
      </mesh>
      <group position={[0, 0, 0.905]} scale={0.5}>
        {horn.map((h, i) => (
          <mesh key={i} geometry={h} material={mats.plain} position={[0, 0.25, 0]} scale={0.6} />
        ))}
      </group>
      {[
        [0, 0.05, 0.16],
        [-0.2, -0.18, 0.09],
        [0.2, -0.18, 0.09],
      ].map(([x, y, r], i) => (
        <group key={i} position={[x, y, 0.905]}>
          <mesh material={mats.dark} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[r + 0.02, r + 0.02, 0.03, 24]} />
          </mesh>
          <mesh material={mats.carnelian} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
            <sphereGeometry args={[r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        </group>
      ))}
      {/* granulation rows */}
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[-0.3 + i * 0.04, 0.33, 0.9]} material={mats.plain}>
          <sphereGeometry args={[0.014, 8, 6]} />
        </mesh>
      ))}
      {/* ring */}
      <group position={[-1.25, -0.65, 0.2]} rotation={[1.1, 0.3, 0]}>
        <mesh material={mats.plain}>
          <torusGeometry args={[0.26, 0.04, 12, 40]} />
        </mesh>
        <mesh position={[0, 0.28, 0]} material={mats.carnelian} scale={[1, 0.6, 1]}>
          <sphereGeometry args={[0.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      </group>
      {children}
    </group>
  );
}
