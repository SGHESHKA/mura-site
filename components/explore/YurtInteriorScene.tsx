"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Anchor, MarkerTracker } from "@/components/three/Markers";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { feltTexture, latticeTexture, ornamentBand, woodTexture } from "@/components/three/materials";
import { Dombra } from "@/components/three/models/instruments";
import { yurtObjects } from "@/data/yurt";

const R = 4; // inner radius
const WALL = 1.8;
const TOP = 3.6;
const CROWN = 0.6;

function Shell() {
  const poles = useMemo(() => {
    const out: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 56; i++) {
      const t = (i / 56) * Math.PI * 2;
      const a = new THREE.Vector3(Math.sin(t) * R, WALL, Math.cos(t) * R);
      const b = new THREE.Vector3(Math.sin(t) * CROWN, TOP, Math.cos(t) * CROWN);
      const curve = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.25, 0)), b);
      out.push(new THREE.TubeGeometry(curve, 12, 0.025, 5, false));
    }
    return out;
  }, []);
  const mats = useMemo(() => {
    const lattice = latticeTexture().clone();
    lattice.repeat.set(16, 1);
    lattice.needsUpdate = true;
    const floor = feltTexture("#6a2a20", "floor").clone();
    floor.repeat.set(6, 6);
    floor.needsUpdate = true;
    return {
      lattice: new THREE.MeshStandardMaterial({ map: lattice, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }),
      wallFelt: new THREE.MeshStandardMaterial({ map: feltTexture("#d9cfba", "wall"), side: THREE.BackSide, roughness: 1 }),
      roofFelt: new THREE.MeshStandardMaterial({ map: feltTexture("#cfc3aa", "roof"), side: THREE.BackSide, roughness: 1 }),
      wood: new THREE.MeshStandardMaterial({ map: woodTexture("warm"), roughness: 0.6 }),
      floor: new THREE.MeshStandardMaterial({ map: floor, roughness: 1 }),
      band: new THREE.MeshStandardMaterial({ map: ornamentBand("#7c241e", "#e0b56c", "inner"), side: THREE.BackSide }),
    };
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats.floor}>
        <circleGeometry args={[R, 64]} />
      </mesh>
      <mesh position={[0, WALL / 2, 0]} material={mats.lattice}>
        <cylinderGeometry args={[R - 0.05, R - 0.05, WALL, 96, 1, true]} />
      </mesh>
      <mesh position={[0, WALL / 2, 0]} material={mats.wallFelt}>
        <cylinderGeometry args={[R, R, WALL, 96, 1, true]} />
      </mesh>
      <mesh position={[0, WALL + 0.12, 0]} material={mats.band}>
        <cylinderGeometry args={[R - 0.02, R - 0.02, 0.24, 96, 1, true]} />
      </mesh>
      {poles.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.wood} />
      ))}
      <mesh position={[0, (WALL + TOP) / 2 + 0.12, 0]} material={mats.roofFelt}>
        <cylinderGeometry args={[CROWN + 0.02, R + 0.02, TOP - WALL, 96, 1, true]} />
      </mesh>
      {/* shanyrak */}
      <group position={[0, TOP, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.wood}>
          <torusGeometry args={[CROWN, 0.07, 12, 48]} />
        </mesh>
        {[-0.25, 0, 0.25].flatMap((o) =>
          [0, 1].map((ax) => {
            const half = Math.sqrt(CROWN * CROWN - o * o);
            const a = ax ? new THREE.Vector3(o, 0, -half) : new THREE.Vector3(-half, 0, o);
            const b = ax ? new THREE.Vector3(o, 0, half) : new THREE.Vector3(half, 0, o);
            const c = ax ? new THREE.Vector3(o, 0.35, 0) : new THREE.Vector3(0, 0.35, o);
            return (
              <mesh key={`${o}${ax}`} material={mats.wood}>
                <tubeGeometry args={[new THREE.QuadraticBezierCurve3(a, c, b), 16, 0.03, 6, false]} />
              </mesh>
            );
          }),
        )}
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[CROWN, 32]} />
          <meshBasicMaterial color="#cfe6f2" side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* door */}
      <mesh position={[0, 0.85, R - 0.06]}>
        <planeGeometry args={[1.1, 1.7]} />
        <meshStandardMaterial map={ornamentBand("#6a2a1a", "#e0b56c", "door2")} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Furnishings() {
  const mats = useMemo(
    () => ({
      tekemet: new THREE.MeshStandardMaterial({ map: ornamentBand("#c9b48a", "#7c241e", "tekemet"), roughness: 1 }),
      syrmak: new THREE.MeshStandardMaterial({ map: ornamentBand("#1d3a2e", "#e9dcc0", "syrmak"), roughness: 1 }),
      chest: new THREE.MeshStandardMaterial({ map: ornamentBand("#5a2a18", "#d9b26f", "chest"), roughness: 0.6 }),
      wood: new THREE.MeshStandardMaterial({ map: woodTexture("light"), roughness: 0.6 }),
      felt: new THREE.MeshStandardMaterial({ color: "#a8322a", roughness: 1 }),
    }),
    [],
  );
  return (
    <group>
      {/* tekemet */}
      <mesh position={[0.6, 0.015, 1.1]} rotation={[-Math.PI / 2, 0, 0.3]} material={mats.tekemet}>
        <planeGeometry args={[2.2, 1.4]} />
      </mesh>
      {/* syrmak at the tör */}
      <mesh position={[0, 0.02, -2.7]} rotation={[-Math.PI / 2, 0, 0]} material={mats.syrmak}>
        <planeGeometry args={[2.8, 1.3]} />
      </mesh>
      {/* sandyk with stacked bedding (zhuk) */}
      <group position={[-2.05, 0, -3.05]} rotation={[0, 0.55, 0]}>
        <mesh position={[0, 0.38, 0]} material={mats.chest}>
          <boxGeometry args={[1.1, 0.6, 0.55]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.8 + i * 0.16, 0]} material={i % 2 ? mats.felt : mats.wood}>
            <boxGeometry args={[1.0 - i * 0.04, 0.14, 0.5]} />
          </mesh>
        ))}
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.04, 0]} material={mats.wood}>
            <boxGeometry args={[0.08, 0.08, 0.5]} />
          </mesh>
        ))}
      </group>
      {/* dombra hanging on the kerege */}
      <group position={[3.55, 1.25, -1.45]} rotation={[0, -Math.PI / 2 - 0.36, 0.08]} scale={0.38}>
        <Dombra />
      </group>
      {/* besik */}
      <group position={[-3.0, 0, 1.7]} rotation={[0, 1.0, 0]}>
        <mesh position={[0, 0.36, 0]} material={mats.wood}>
          <boxGeometry args={[0.95, 0.3, 0.5]} />
        </mesh>
        <mesh position={[0, 0.53, 0]} material={mats.felt}>
          <boxGeometry args={[0.85, 0.05, 0.42]} />
        </mesh>
        {[-0.48, 0.48].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.4, 0]} material={mats.wood}>
              <boxGeometry args={[0.05, 0.8, 0.5]} />
            </mesh>
            <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.wood}>
              <torusGeometry args={[0.3, 0.025, 6, 20, Math.PI]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.82, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.wood}>
          <cylinderGeometry args={[0.025, 0.025, 1.0, 8]} />
        </mesh>
      </group>
    </group>
  );
}

function Rig({ selected, controls }: { selected: string | null; controls: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera } = useThree();
  const goal = useRef<{ target: THREE.Vector3; pos: THREE.Vector3 } | null>(null);
  useEffect(() => {
    const o = yurtObjects.find((x) => x.id === selected);
    if (!o) return;
    goal.current = { target: new THREE.Vector3(...o.position), pos: new THREE.Vector3(...o.view) };
  }, [selected]);
  useFrame((_, dt) => {
    const g = goal.current;
    const c = controls.current;
    if (!g || !c) return;
    const k = 1 - Math.pow(0.02, dt);
    c.target.lerp(g.target, k);
    camera.position.lerp(g.pos, k);
    c.update();
    if (camera.position.distanceTo(g.pos) < 0.02 && c.target.distanceTo(g.target) < 0.02) goal.current = null;
  });
  // stop flying when the user takes over
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const stop = () => (goal.current = null);
    c.addEventListener("start", stop);
    return () => c.removeEventListener("start", stop);
  }, [controls]);
  return null;
}

export default function YurtInteriorScene({
  selected,
  active,
  anchors,
  overlay,
}: {
  selected: string | null;
  active: boolean;
  anchors: React.RefObject<Map<string, THREE.Object3D>>;
  overlay: React.RefObject<HTMLDivElement | null>;
}) {
  const controls = useRef<OrbitControlsImpl>(null);
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0.2, 1.5, 3.0], fov: 62, near: 0.05, far: 30 }} gl={{ antialias: true }}>
      <color attach="background" args={["#1a120c"]} />
      <hemisphereLight args={["#fff1d6", "#4a2a1a", 0.55]} />
      <spotLight position={[0, 6, 0]} angle={0.42} penumbra={0.7} intensity={60} color="#fff0d0" />
      <pointLight position={[0, 1.2, 0]} intensity={6} distance={7} color="#ffb877" />
      <pointLight position={[0, 1.4, 3.4]} intensity={2} distance={4} color="#ffd9a8" />
      <Shell />
      <Furnishings />
      {yurtObjects.map((o) => (
        <Anchor key={o.id} id={o.id} position={o.position} anchors={anchors} />
      ))}
      <MarkerTracker anchors={anchors} overlay={overlay} />
      <OrbitControls ref={controls} makeDefault target={[0, 1.3, 0]} enablePan={false} minDistance={0.4} maxDistance={3.2} maxPolarAngle={Math.PI * 0.78} rotateSpeed={-0.45} enableDamping />
      <Rig selected={selected} controls={controls} />
    </Canvas>
  );
}
