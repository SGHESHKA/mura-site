"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { feltTexture, latticeTexture, ornamentBand, woodTexture } from "../materials";

type P = { children?: React.ReactNode };

/** Builds the arched crossing bars (küldireuish) of a shanyrak with ring radius R. */
function kuldireuish(R: number, rise: number, tube: number) {
  const geos: THREE.TubeGeometry[] = [];
  for (const axis of [0, 1]) {
    for (const off of [-0.42, 0, 0.42]) {
      const o = off * R;
      const half = Math.sqrt(R * R - o * o);
      const a = axis ? new THREE.Vector3(o, 0, -half) : new THREE.Vector3(-half, 0, o);
      const b = axis ? new THREE.Vector3(o, 0, half) : new THREE.Vector3(half, 0, o);
      const c = axis ? new THREE.Vector3(o, rise * (half / R), 0) : new THREE.Vector3(0, rise * (half / R), o);
      geos.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, c, b), 32, tube, 8, false));
    }
  }
  return geos;
}

/**
 * Yurt exterior. The felt is cut away on the right-front so the kerege lattice
 * and uyk poles are visible — an educational cut-away, not a literal yurt.
 */
export function Yurt({ children, cutaway = true }: P & { cutaway?: boolean }) {
  const gapStart = 0.5;
  const gapLen = cutaway ? 1.4 : 0;
  const g = useMemo(() => {
    const poles: THREE.CylinderGeometry[] = [];
    const n = 36;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const a = new THREE.Vector3(Math.sin(t) * 1.56, -0.1, Math.cos(t) * 1.56);
      const b = new THREE.Vector3(Math.sin(t) * 0.4, 0.76, Math.cos(t) * 0.4);
      const len = a.distanceTo(b);
      const geo = new THREE.CylinderGeometry(0.014, 0.018, len, 5);
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
      const mid = a.add(b).multiplyScalar(0.5);
      geo.translate(mid.x, mid.y, mid.z);
      poles.push(geo);
    }
    return { poles, arches: kuldireuish(0.4, 0.22, 0.018) };
  }, []);

  const mats = useMemo(() => {
    const felt = feltTexture("#ece3cf", "ivory");
    return {
      felt: new THREE.MeshStandardMaterial({ map: felt, roughness: 1, side: THREE.DoubleSide }),
      roofFelt: new THREE.MeshStandardMaterial({ map: felt, color: "#e6dcc6", roughness: 1, side: THREE.DoubleSide }),
      lattice: new THREE.MeshStandardMaterial({ map: latticeTexture(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7 }),
      wood: new THREE.MeshStandardMaterial({ map: woodTexture("light"), roughness: 0.6 }),
      band: new THREE.MeshStandardMaterial({ map: ornamentBand("#7c241e", "#d9b26f", "yurt"), roughness: 0.8 }),
      door: new THREE.MeshStandardMaterial({ map: ornamentBand("#6a2a1a", "#e0b56c", "door"), roughness: 0.6 }),
      inner: new THREE.MeshStandardMaterial({ color: "#3a2516", roughness: 1, side: THREE.BackSide }),
    };
  }, []);

  return (
    <group position={[0, 0.05, 0]}>
      {/* lattice wall (full circle, visible through the cut-away) */}
      <mesh position={[0, -0.55, 0]} material={mats.lattice}>
        <cylinderGeometry args={[1.56, 1.56, 0.9, 64, 1, true]} />
      </mesh>
      {/* floor shadow disc inside */}
      <mesh position={[0, -0.99, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.55, 48]} />
        <meshStandardMaterial color="#5a2a1e" roughness={1} />
      </mesh>
      {/* wall felt (tuyrlyk) */}
      <mesh position={[0, -0.55, 0]} material={mats.felt}>
        <cylinderGeometry args={[1.6, 1.6, 0.9, 64, 1, true, gapStart + gapLen, Math.PI * 2 - gapLen]} />
      </mesh>
      {/* ornament band (basqur) */}
      <mesh position={[0, -0.16, 0]} material={mats.band}>
        <cylinderGeometry args={[1.615, 1.615, 0.1, 64, 1, true, gapStart + gapLen, Math.PI * 2 - gapLen]} />
      </mesh>
      {/* roof poles */}
      {g.poles.map((p, i) => (
        <mesh key={i} geometry={p} material={mats.wood} />
      ))}
      {/* roof felt (üzik) */}
      <mesh position={[0, 0.33, 0]} material={mats.roofFelt}>
        <cylinderGeometry args={[0.42, 1.66, 0.88, 64, 1, true, gapStart + gapLen, Math.PI * 2 - gapLen]} />
      </mesh>
      {/* shanyrak */}
      <group position={[0, 0.78, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.wood}>
          <torusGeometry args={[0.4, 0.04, 10, 48]} />
        </mesh>
        {g.arches.map((a, i) => (
          <mesh key={i} geometry={a} material={mats.wood} />
        ))}
      </group>
      {/* door (esik) */}
      <mesh position={[0, -0.56, 1.6]} material={mats.door}>
        <boxGeometry args={[0.48, 0.82, 0.05]} />
      </mesh>
      <mesh position={[0, -0.12, 1.6]} material={mats.wood}>
        <boxGeometry args={[0.58, 0.06, 0.08]} />
      </mesh>
      {children}
    </group>
  );
}

/** The shanyrak crown, tilted so the crossing arches read clearly. */
export function Shanyrak({ children }: P) {
  const g = useMemo(() => {
    const poles: THREE.CylinderGeometry[] = [];
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * Math.PI * 2 + 0.13;
      const a = new THREE.Vector3(Math.sin(t) * 1.15, -0.02, Math.cos(t) * 1.15);
      const b = new THREE.Vector3(Math.sin(t) * 2.0, -0.62, Math.cos(t) * 2.0);
      const geo = new THREE.CylinderGeometry(0.03, 0.04, a.distanceTo(b), 6);
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
      const mid = a.add(b).multiplyScalar(0.5);
      geo.translate(mid.x, mid.y, mid.z);
      poles.push(geo);
    }
    return { arches: kuldireuish(1.1, 0.62, 0.05), poles };
  }, []);
  const mats = useMemo(
    () => ({
      wood: new THREE.MeshPhysicalMaterial({ map: woodTexture("warm"), roughness: 0.5, clearcoat: 0.3 }),
      pole: new THREE.MeshStandardMaterial({ map: woodTexture("light"), roughness: 0.7, transparent: true, opacity: 0.55 }),
      socket: new THREE.MeshStandardMaterial({ color: "#1d120b", roughness: 1 }),
    }),
    [],
  );
  return (
    <group rotation={[0.42, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.wood}>
        <torusGeometry args={[1.1, 0.09, 16, 72]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.09, 0]} material={mats.wood}>
        <torusGeometry args={[1.12, 0.06, 12, 72]} />
      </mesh>
      {g.arches.map((a, i) => (
        <mesh key={i} geometry={a} material={mats.wood} />
      ))}
      {Array.from({ length: 36 }, (_, i) => {
        const t = (i / 36) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(t) * 1.19, -0.02, Math.cos(t) * 1.19]} rotation={[0, t, Math.PI / 2]} material={mats.socket}>
            <cylinderGeometry args={[0.022, 0.022, 0.02, 8]} />
          </mesh>
        );
      })}
      {g.poles.map((p, i) => (
        <mesh key={i} geometry={p} material={mats.pole} />
      ))}
      {children}
    </group>
  );
}
