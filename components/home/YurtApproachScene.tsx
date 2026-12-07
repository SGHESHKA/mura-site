"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Yurt } from "@/components/three/models/dwelling";
import { Studio } from "@/components/three/Studio";

const from = new THREE.Vector3(6.5, 2.6, 10);
const mid = new THREE.Vector3(2.2, 0.6, 6.2);
const to = new THREE.Vector3(0, -0.05, 3.15);
const lookFrom = new THREE.Vector3(0, 0, 0);
const lookTo = new THREE.Vector3(0, -0.35, 1.6);

function Rig({ progress }: { progress: React.RefObject<number> }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([from, mid, to]), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const s = useRef(0);
  useFrame(({ camera }, dt) => {
    s.current += (progress.current - s.current) * (1 - Math.pow(0.001, dt));
    const p = THREE.MathUtils.clamp(s.current, 0, 1);
    curve.getPoint(p, pos);
    camera.position.copy(pos);
    look.lerpVectors(lookFrom, lookTo, p);
    camera.lookAt(look);
  });
  return null;
}

function Grass() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 900;
  const geo = useMemo(() => new THREE.ConeGeometry(0.02, 0.28, 3), []);
  useLayoutEffect(() => {
    {
      const m = ref.current;
      if (!m) return;
      const o = new THREE.Object3D();
      for (let i = 0; i < count; i++) {
        const r = 2.2 + Math.random() * 9;
        const a = Math.random() * Math.PI * 2;
        o.position.set(Math.sin(a) * r, -0.95, Math.cos(a) * r);
        o.rotation.set((Math.random() - 0.5) * 0.4, 0, (Math.random() - 0.5) * 0.4);
        o.scale.setScalar(0.6 + Math.random() * 0.9);
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    }
  }, []);
  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]}>
      <meshStandardMaterial color="#8a8a4a" roughness={1} />
    </instancedMesh>
  );
}

export default function YurtApproachScene({ progress, active }: { progress: React.RefObject<number>; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 38, position: [6.5, 2.6, 10] }} gl={{ antialias: true, alpha: true }} aria-hidden>
      <fog attach="fog" args={["#2a1c12", 9, 26]} />
      <Studio warmth="#ffc27a" intensity={1.1} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.96, 0]}>
        <circleGeometry args={[30, 64]} />
        <meshStandardMaterial color="#4f5a30" roughness={1} />
      </mesh>
      <Grass />
      <Yurt cutaway={false} />
      {/* warm light spilling from the doorway */}
      <pointLight position={[0, -0.4, 1.3]} intensity={3} distance={3} color="#ffb05a" />
      <Rig progress={progress} />
    </Canvas>
  );
}
